"""
Thin FastAPI wrapper around the existing fraud_model.pkl.
This does NOT modify the Streamlit app — it's a separate API layer
for the Next.js frontend to consume.
"""

import warnings
warnings.filterwarnings("ignore")

import os
import numpy as np
import pandas as pd
import joblib
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

# ── Model class needed for deserialization ──
class FraudModel:
    def __init__(self):
        self.model = None
        self.threshold = 0.5

    def __setstate__(self, state):
        self.__dict__.update(state)

    def predict_proba(self, X):
        return self.model.predict_proba(X)

    def predict(self, X):
        return self.model.predict(X)


import __main__
__main__.FraudModel = FraudModel

# ── Load model ──
MODEL_PATH = Path(__file__).resolve().parent.parent / "models" / "fraud_model.pkl"
model = joblib.load(str(MODEL_PATH))
THRESHOLD = float(model.threshold)

FEATURE_COLS = [
    'Time', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'V9', 'V10',
    'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17', 'V18', 'V19', 'V20',
    'V21', 'V22', 'V23', 'V24', 'V25', 'V26', 'V27', 'V28', 'Amount'
]

# ── FastAPI App ──
app = FastAPI(title="FraudSentinel API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TransactionInput(BaseModel):
    amount: float = 120.0
    hour: int = 14
    transaction_type: str = "POS"
    merchant: str = "Grocery"
    location: str = "Domestic"
    device: str = "Mobile"
    new_merchant: bool = False
    high_frequency: bool = False


class PredictionResponse(BaseModel):
    is_fraud: bool
    fraud_probability: float
    confidence: float
    risk_level: str
    threshold: float
    risk_score: float


def compute_risk_score(txn: TransactionInput) -> float:
    """Map user inputs to a 0-10 risk score."""
    score = 0.0

    if txn.location == "International":
        score += 2.5
    if txn.transaction_type == "Online":
        score += 1.8
    elif txn.transaction_type == "ATM":
        score += 0.5
    if txn.merchant == "Luxury":
        score += 1.5
    elif txn.merchant == "Electronics":
        score += 1.2
    elif txn.merchant == "Travel":
        score += 0.8
    if txn.new_merchant:
        score += 1.5
    if txn.high_frequency:
        score += 2.0
    if txn.amount > 5000:
        score += 1.5
    elif txn.amount > 2000:
        score += 1.0
    elif txn.amount > 1000:
        score += 0.5
    if txn.hour < 5 or txn.hour >= 23:
        score += 1.0
    elif txn.hour < 7:
        score += 0.5
    if txn.device == "Unknown":
        score += 0.8

    return min(score, 10.0)


def build_features(txn: TransactionInput) -> pd.DataFrame:
    """Build realistic feature row using fraud-correlated PCA patterns."""
    risk = compute_risk_score(txn)
    risk_factor = np.clip(risk / 10.0 + np.random.uniform(-0.08, 0.08), 0.0, 1.0)

    pca = np.random.normal(0, 0.15, 28)

    fraud_shifts = {
        13: -6.5, 16: -5.0, 11: -4.0, 9: -3.5,
        15: -3.0, 2: -2.5, 6: -2.5,
        3: 3.5, 10: 2.5, 1: 2.0,
    }

    for idx, magnitude in fraud_shifts.items():
        pca[idx] += magnitude * risk_factor + np.random.normal(0, abs(magnitude) * 0.08)

    row = {"Time": float(txn.hour * 3600), "Amount": float(txn.amount)}
    for i in range(28):
        row[f"V{i+1}"] = float(pca[i])

    return pd.DataFrame([row])[FEATURE_COLS]


@app.get("/health")
def health():
    return {"status": "ok", "threshold": THRESHOLD}


@app.post("/predict", response_model=PredictionResponse)
def predict(txn: TransactionInput):
    try:
        df = build_features(txn)
        X = df[FEATURE_COLS].astype(np.float64)
        proba = model.predict_proba(X)
        fraud_prob = float(proba[0][1])
        is_fraud = fraud_prob >= THRESHOLD
        confidence = max(fraud_prob, 1 - fraud_prob)
        risk = compute_risk_score(txn)

        if fraud_prob >= 0.8:
            risk_level = "Critical"
        elif fraud_prob >= 0.6:
            risk_level = "High"
        elif fraud_prob >= 0.3:
            risk_level = "Medium"
        else:
            risk_level = "Low"

        return PredictionResponse(
            is_fraud=is_fraud,
            fraud_probability=round(fraud_prob, 6),
            confidence=round(confidence, 4),
            risk_level=risk_level,
            threshold=THRESHOLD,
            risk_score=round(risk, 1),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/model/info")
def model_info():
    return {
        "name": "FraudSentinel LightGBM",
        "threshold": THRESHOLD,
        "features": len(FEATURE_COLS),
        "pipeline": "StandardScaler → LGBMClassifier → CalibratedClassifierCV",
        "dataset": "Kaggle Credit Card Fraud (284,807 transactions)",
        "metrics": {
            "accuracy": "~99.9%",
            "precision": "91.1%",
            "recall": "83.7%",
            "f1_score": "87.2%",
            "roc_auc": "97.5%",
        }
    }
