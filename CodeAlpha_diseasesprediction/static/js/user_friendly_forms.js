window.userFriendlyFeatures = {
  heart: [
    {name: 'age', label: 'Age', type: 'range', min: 28, max: 78, step: 1, default: 54, unit: ' years'},
    {name: 'sex', label: 'Gender', type: 'select', options: [{text: 'Female', value: 0}, {text: 'Male', value: 1}], default: 1},
    {name: 'cp', label: 'Chest Pain Type', type: 'select', options: [
      {text: 'Typical Angina (1)', value: 1},
      {text: 'Atypical Angina (2)', value: 2},
      {text: 'Non-anginal Pain (3)', value: 3},
      {text: 'Asymptomatic (4)', value: 4}
    ], default: 2},
    {name: 'trestbps', label: 'Resting Blood Pressure', type: 'range', min: 90, max: 200, step: 1, default: 130, unit: ' mmHg'},
    {name: 'chol', label: 'Serum Cholestoral', type: 'range', min: 126, max: 564, step: 5, default: 246, unit: ' mg/dl'},
    {name: 'fbs', label: 'Fasting Blood Sugar >120 mg/dl', type: 'select', options: [{text: 'No', value: 0}, {text: 'Yes', value: 1}], default: 0},
    {name: 'restecg', label: 'Resting ECG', type: 'select', options: [
      {text: 'Normal (0)', value: 0},
      {text: 'ST-T Abnormality (1)', value: 1},
      {text: 'LVH (2)', value: 2}
    ], default: 0},
    {name: 'thalach', label: 'Max Heart Rate', type: 'range', min: 71, max: 202, step: 1, default: 150, unit: ' bpm'},
    {name: 'exang', label: 'Exercise Angina', type: 'select', options: [{text: 'No', value: 0}, {text: 'Yes', value: 1}], default: 0},
    {name: 'oldpeak', label: 'ST Depression', type: 'range', min: 0, max: 6.2, step: 0.1, default: 1.0, unit: ''},
    {name: 'slope', label: 'ST Slope', type: 'select', options: [
      {text: 'Upsloping (1)', value: 1},
      {text: 'Flat (2)', value: 2},
      {text: 'Downsloping (3)', value: 3}
    ], default: 2},
    {name: 'ca', label: 'Major Vessels', type: 'select', options: [
      {text: '0', value: 0},
      {text: '1', value: 1},
      {text: '2', value: 2},
      {text: '3', value: 3}
    ], default: 0},
    {name: 'thal', label: 'Thalassemia', type: 'select', options: [
      {text: 'Normal (3)', value: 3},
      {text: 'Fixed Defect (6)', value: 6},
      {text: 'Reversable Defect (7)', value: 7}
    ], default: 3}
  ],
  diabetes: [
    {name: 'age', label: 'Age', type: 'range', min: 21, max: 81, step: 1, default: 33, unit: ' years'},
    {name: 'bmi', label: 'BMI', type: 'range', min: 18, max: 67, step: 0.1, default: 30.5, unit: ''},
    {name: 'bp', label: 'Blood Pressure', type: 'range', min: 60, max: 150, step: 1, default: 80, unit: ''},
    {name: 's1', label: 'Serum 1', type: 'range', min: 100, max: 300, step: 1, default: 200, unit: ''},
    {name: 's2', label: 'Serum 2', type: 'range', min: 50, max: 300, step: 1, default: 150, unit: ''},
    {name: 's3', label: 'Serum 3', type: 'range', min: 50, max: 200, step: 1, default: 100, unit: ''},
    {name: 's4', label: 'Serum 4', type: 'range', min: 0, max: 100, step: 1, default: 50, unit: ''},
    {name: 's5', label: 'Serum 5', type: 'range', min: 100, max: 400, step: 1, default: 250, unit: ''},
    {name: 's6', label: 'Serum 6', type: 'range', min: 20, max: 150, step: 1, default: 80, unit: ''}
  ],
  breast: [
    {name: 'mean_radius', label: 'Mean Radius', type: 'range', min: 6, max: 29, step: 0.1, default: 14, unit: ' mm'},
    {name: 'mean_texture', label: 'Mean Texture', type: 'range', min: 9, max: 40, step: 0.1, default: 19, unit: ''},
    {name: 'mean_perimeter', label: 'Mean Perimeter', type: 'range', min: 43, max: 189, step: 1, default: 116, unit: ' mm'},
    {name: 'mean_area', label: 'Mean Area', type: 'range', min: 143, max: 2501, step: 1, default: 1000, unit: ''},
{name: 'mean_smoothness', label: 'Mean Smoothness', type: 'range', min: 0.05, max: 0.16, step: 0.001, default: 0.1, unit: ''},
    {name: 'mean_symmetry', label: 'Mean Symmetry', type: 'range', min: 0.1, max: 0.3, step: 0.001, default: 0.18, unit: ''},
    {name: 'mean_fractal_dimension', label: 'Mean Fractal Dimension', type: 'range', min: 0.05, max: 0.1, step: 0.001, default: 0.06, unit: ''},
    {name: 'radius_error', label: 'Radius Error', type: 'range', min: 0.1, max: 2.9, step: 0.01, default: 0.66, unit: ''},
    {name: 'texture_error', label: 'Texture Error', type: 'range', min: 0.3, max: 4.9, step: 0.01, default: 1.2, unit: ''},
    {name: 'perimeter_error', label: 'Perimeter Error', type: 'range', min: 0.8, max: 23, step: 0.1, default: 8.5, unit: ''},
    {name: 'area_error', label: 'Area Error', type: 'range', min: 3, max: 540, step: 1, default: 98, unit: ''},
    {name: 'smoothness_error', label: 'Smoothness Error', type: 'range', min: 0.001, max: 0.031, step: 0.001, default: 0.007, unit: ''},
    {name: 'compactness_error', label: 'Compactness Error', type: 'range', min: 0, max: 0.1, step: 0.001, default: 0.025, unit: ''},
    {name: 'concavity_error', label: 'Concavity Error', type: 'range', min: 0, max: 0.4, step: 0.001, default: 0.03, unit: ''},
    {name: 'concave_points_error', label: 'Concave Points Error', type: 'range', min: 0, max: 0.1, step: 0.001, default: 0.01, unit: ''},
    {name: 'symmetry_error', label: 'Symmetry Error', type: 'range', min: 0, max: 0.2, step: 0.001, default: 0.02, unit: ''},
    {name: 'fractal_dimension_error', label: 'Fractal Dimension Error', type: 'range', min: 0, max: 0.01, step: 0.001, default: 0.004, unit: ''},
    {name: 'worst_radius', label: 'Worst Radius', type: 'range', min: 7.9, max: 36, step: 0.1, default: 16, unit: ''},
    {name: 'worst_texture', label: 'Worst Texture', type: 'range', min: 12, max: 49, step: 0.1, default: 23, unit: ''},
    {name: 'worst_perimeter', label: 'Worst Perimeter', type: 'range', min: 50, max: 250, step: 1, default: 130, unit: ''},
    {name: 'worst_area', label: 'Worst Area', type: 'range', min: 185, max: 4254, step: 10, default: 1100, unit: ''},
    {name: 'worst_smoothness', label: 'Worst Smoothness', type: 'range', min: 0.05, max: 0.16, step: 0.001, default: 0.11, unit: ''},
    {name: 'worst_compactness', label: 'Worst Compactness', type: 'range', min: 0.02, max: 1.0, step: 0.01, default: 0.25, unit: ''},
    {name: 'worst_concavity', label: 'Worst Concavity', type: 'range', min: 0, max: 1.0, step: 0.01, default: 0.3, unit: ''},
    {name: 'worst_concave_points', label: 'Worst Concave Points', type: 'range', min: 0, max: 0.2, step: 0.001, default: 0.09, unit: ''},
    {name: 'worst_symmetry', label: 'Worst Symmetry', type: 'range', min: 0.1, max: 0.7, step: 0.01, default: 0.3, unit: ''},
    {name: 'worst_fractal_dimension', label: 'Worst Fractal Dimension', type: 'range', min: 0.05, max: 0.2, step: 0.001, default: 0.08, unit: ''},
    {name: 'pad1', label: 'Padding 1', type: 'range', min: 0, max: 10, step: 0.1, default: 5, unit: ''},
    {name: 'pad2', label: 'Padding 2', type: 'range', min: 0, max: 10, step: 0.1, default: 5, unit: ''},
    {name: 'pad3', label: 'Padding 3', type: 'range', min: 0, max: 10, step: 0.1, default: 5, unit: ''},
    {name: 'pad4', label: 'Padding 4', type: 'range', min: 0, max: 10, step: 0.1, default: 5, unit: ''},
    {name: 'pad5', label: 'Padding 5', type: 'range', min: 0, max: 10, step: 0.1, default: 5, unit: ''}
  ]
};


