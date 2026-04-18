from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi import Request
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
import joblib
import numpy as np
import os
from typing import Dict, Any, List

app = FastAPI(title="Disease Prediction App", description="Professional ML-based disease risk predictor using UCI datasets")

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

MODEL_DIR = "models"
DISEASES = ["breast", "diabetes", "heart"]


class PredictionRequest(BaseModel):
    features: List[float]

@app.get("/api/features/{disease}")
async def get_features(disease: str):
    if disease not in DISEASES:
        raise HTTPException(status_code=400, detail="Disease not supported")
    model_path = os.path.join(MODEL_DIR, f"{disease}_model.pkl")
    if not os.path.exists(model_path):
        raise HTTPException(status_code=500, detail="Model not found")
    model = joblib.load(model_path)
    return {"feature_names": model['feature_names']}

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.post("/predict/{disease}")
async def predict(disease: str, req: PredictionRequest):
    if disease not in DISEASES:
        raise HTTPException(status_code=400, detail="Disease not supported")
    
    model_path = os.path.join(MODEL_DIR, f"{disease}_model.pkl")
    if not os.path.exists(model_path):
        raise HTTPException(status_code=500, detail="Model not found. Run train_models.py first.")
    
    model = joblib.load(model_path)
    scaler = model['scaler']
    feature_names = model['feature_names']
    
    expected_len = len(feature_names)
    if len(req.features) > expected_len:
        req.features = req.features[:expected_len]
    elif len(req.features) < expected_len:
        req.features += [0.0] * (expected_len - len(req.features))

    
    X = np.array(req.features).reshape(1, -1)
    X_scaled = scaler.transform(X)
    
    # Ensemble prediction
    models = model['models']
    probs = []
    for m in models.values():
        p = m.predict_proba(X_scaled)[0][1]
        probs.append(p)
    preds = np.mean(probs)
    
    return {"disease": disease, "risk_probability": float(preds), "risk_level": "High" if preds > 0.5 else "Low"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

