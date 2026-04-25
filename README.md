# 🛡️ CardGuard: AI-Powered Fraud Detection System

A high-performance, production-ready credit card fraud detection system featuring an end-to-end Machine Learning pipeline, a FastAPI backend, and a modern Next.js 15 dashboard.

---

## 🏗️ Project Architecture

```
CardGuard/
├── api/                # FastAPI Backend (Inference Engine)
├── frontend/           # Next.js 15 Web Application (Modern Dashboard)
├── models/             # Serialized ML Model Artifacts (LightGBM)
├── Notebooks/          # ML Research: EDA, Pipeline, & Hyperparameter Tuning
├── app/                # Original Streamlit App (Alternative UI)
├── data/               # Dataset directory
├── requirements.txt    # Python dependencies
└── README.md           # Project documentation
```

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/Piyush-13090/CardGuard.git
cd CardGuard
```

### 2. Setup Backend & ML Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Run the API Server
```bash
uvicorn api.server:app --port 8000
```

### 4. Setup & Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

---

## 📊 Machine Learning Pipeline

- **Algorithm**: LightGBM Classifier (calibrated)
- **Features**: Time, V1-V28 (PCA), Amount
- **Class Handling**: Balanced weighting for extreme imbalance (0.17% fraud)
- **Performance**:
    - **ROC-AUC**: 97.5%
    - **Precision**: 91.1%
    - **Recall**: 83.7%
    - **F1 Score**: 87.2%

---

## 🛠️ Tech Stack

- **ML/AI**: Python, Scikit-learn, LightGBM, Pandas, NumPy
- **Backend**: FastAPI, Uvicorn, Pydantic
- **Frontend**: Next.js 15 (App Router), Tailwind CSS, Framer Motion, Lucide Icons

---

⭐ *Built with a focus on precision, performance, and modern user experience.*
