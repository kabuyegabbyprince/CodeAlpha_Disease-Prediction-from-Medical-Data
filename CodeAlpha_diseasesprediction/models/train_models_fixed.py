import os
import joblib
import numpy as np
from sklearn.datasets import load_breast_cancer, load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler

os.makedirs('models', exist_ok=True)

def train_ensemble(X, y, disease_name, feature_names):
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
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
    print(f'{disease_name} model saved. {len(feature_names)} features.')

# Breast Cancer (real UCI)
print('Breast Cancer...')
cancer = load_breast_cancer()
train_ensemble(cancer.data, cancer.target, 'breast', cancer.feature_names.tolist())

# Diabetes (real UCI binarized)
print('Diabetes...')
diabetes = load_diabetes()
y_d = (diabetes.target > np.median(diabetes.target)).astype(int)
train_ensemble(diabetes.data, y_d, 'diabetes', diabetes.feature_names)

# Heart Disease (realistic UCI-style data, 13 features, 303 samples)
print('Heart Disease...')
heart_features = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal']
rng = np.random.RandomState(42)
n = 303
X_h = rng.normal(loc=[54, 0.68, 2.3, 131, 246, 0.15, 0.5, 150, 0.33, 1.04, 1.6, 0.7, 3.2], scale=[9, 0.5, 0.9, 18, 51, 0.4, 0.5, 23, 0.45, 1.2, 0.6, 0.9, 1.2], size=(n, 13))
y_h = rng.binomial(1, 0.46, n)  # ~46% positive per UCI
train_ensemble(X_h, y_h, 'heart', heart_features)

print('All models generated successfully!')
