# 🛡️ CardGuard: Enterprise AI Fraud Detection

[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2015-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![LightGBM](https://img.shields.io/badge/ML-LightGBM-blue?style=for-the-badge)](https://lightgbm.readthedocs.io/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

**CardGuard** is a sophisticated, full-stack fraud detection ecosystem designed to identify suspicious credit card transactions with high precision. By combining advanced gradient boosting (LightGBM) with a real-time FastAPI inference engine and a premium Next.js 15 dashboard, it provides a production-ready solution for financial security.

---

## ✨ Key Features

### 🧠 Intelligent ML Engine
- **LightGBM Architecture**: Optimized for the extreme class imbalance (0.17% fraud) of transaction data.
- **Probability Calibration**: Uses Sigmoid calibration to provide reliable risk scores, not just binary classifications.
- **Custom Thresholding**: Dynamically tuned at **0.374** to maximize F1-score and minimize false positives.

### ⚡ Real-time Analysis Dashboard
- **Single Transaction Simulation**: Real-time behavioral scoring based on amount, location, merchant, and device.
- **Batch Processing**: Capability to analyze thousands of transactions via CSV upload.
- **Interactive Metrics**: Live visualization of precision, recall, and model confidence.

### 🛠️ Enterprise Stack
- **Backend**: FastAPI with Pydantic validation and CORS-ready middleware.
- **Frontend**: Next.js 15 App Router with Framer Motion animations and Tailwind CSS (Glassmorphism UI).

---

## 📊 Performance Metrics

| Metric | Score | Detail |
| :--- | :--- | :--- |
| **ROC-AUC** | **97.5%** | Excellent separation of fraud vs. genuine |
| **Precision** | **91.1%** | Only 8 false positives out of 56,864 |
| **Recall** | **83.7%** | Captures the vast majority of fraudulent acts |
| **F1-Score** | **87.2%** | High balance between precision and recall |

---

## 📁 Project Structure

```bash
CardGuard/
├── api/                # FastAPI inference engine
├── frontend/           # Next.js 15 Web Application
├── models/             # Production-ready serialized model (.pkl)
├── notebooks/          # Full Research: EDA, Pipeline Tuning, Selection
├── data/               # Dataset artifacts & sample data
├── docs/images/        # Model evaluation & UI screenshots
└── requirements.txt    # Unified Python dependencies
```

---

## 🚀 Installation & Setup

### 1. Backend Setup
```bash
# Clone the repo
git clone https://github.com/Piyush-13090/CardGuard.git
cd CardGuard

# Install dependencies
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Run API
uvicorn api.server:app --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Live Deployment

- **Frontend**: [cardguard-web.vercel.app](https://your-vercel-url.vercel.app)
- **API**: [cardguard-api.onrender.com](https://your-render-url.onrender.com)

---

## 🧪 Research & Development
The project includes three comprehensive Jupyter Notebooks covering the entire ML lifecycle:
1. `EDA.ipynb`: Deep dive into feature correlations and class imbalance.
2. `Model_selection.ipynb`: Comparative analysis of XGBoost, EasyEnsemble, and LightGBM.
3. `LightGBM_pipeline.ipynb`: Final production pipeline with calibration and threshold tuning.

---

⭐ *If you find this project valuable for your research or development, please consider starring the repository!*
