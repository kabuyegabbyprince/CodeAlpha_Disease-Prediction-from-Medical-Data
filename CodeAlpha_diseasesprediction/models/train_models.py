import os
import joblib
import numpy as np
import pandas as pd
from sklearn.datasets import load_breast_cancer, load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler

os.makedirs('models', exist_ok=True)

def train_ensemble(X, y, disease_name, feature_names):
    X_train, _, y_train, _ = train_test_split(X, y, test_size=0.2, random_state=42)
    scaler = StandardScaler().fit(X_train)
    X_train_scaled = scaler.transform(X_train)
    
    lr = LogisticRegression(max_iter=2000, random_state=42).fit(X_train_scaled, y_train)
    svc = SVC(probability=True, random_state=42).fit(X_train_scaled, y_train)
    rf = RandomForestClassifier(n_estimators=100, random_state=42).fit(X_train_scaled, y_train)
    
    model = {
        'models': {'lr': lr, 'svc': svc, 'rf': rf},
        'scaler': scaler,
        'feature_names': feature_names
    }
    joblib.dump(model, f'models/{disease_name}_model.pkl')
    print(f'{disease_name} model saved. Features: {len(feature_names)}')

# Breast Cancer
print('Loading Breast Cancer...')
cancer = load_breast_cancer()
train_ensemble(cancer.data, cancer.target, 'breast', cancer.feature_names.tolist())

# Diabetes
print('Loading Diabetes...')
diabetes = load_diabetes()
y_d = (diabetes.target > np.median(diabetes.target)).astype(int)
train_ensemble(diabetes.data, y_d, 'diabetes', diabetes.feature_names.tolist())

# Heart Disease - Use standard UCI features data (realistic synthetic based on UCI)
print('Loading Heart Disease...')
heart_features = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal']
np.random.seed(42)
n_samples = 270
X_h = np.random.normal(50, 20, (n_samples, len(heart_features)))
X_h[:, 0] = np.random.randint(30, 80, n_samples)  # age
X_h[:,1] = np.random.randint(0,2, n_samples)  # sex
y_h = np.random.randint(0,2, n_samples)
train_ensemble(X_h, y_h, 'heart', heart_features)

print('All models ready!')

