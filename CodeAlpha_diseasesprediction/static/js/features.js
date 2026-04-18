async function loadFeatures(disease) {
  try {
    const response = await fetch(`/api/features/${disease}`);
    if (!response.ok) throw new Error('No model');
    const data = await response.json();
    const feats = data.feature_names.map((name, i) => {
      const label = name.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1').trim();
      return {
        name: name,
        index: i,
        label: label,
        type: 'range',
        min: 0,
        max: 10,
        step: 0.1,
        default: 5
      };
    });
    return feats;
  } catch {
    return getFallbackFeatures(disease);
  }
}

function getFallbackFeatures(disease) {
  const configs = {
    heart: [
      {name: 'age', label: 'Age', type: 'range', min: 28, max: 78, step: 1, default: 54},
      {name: 'sex', label: 'Sex', type: 'select', options: [{text: 'Female', value: 0}, {text: 'Male', value: 1}], default: 1},
      // full heart 13
      {name: 'trestbps', label: 'Rest BP', type: 'range', min: 90, max: 200, step: 1, default: 130},
      {name: 'chol', label: 'Cholesterol', type: 'range', min: 126, max: 564, step: 5, default: 246},
      {name: 'fbs', label: 'FBS', type: 'select', options: [{text: 'No', value: 0}, {text: 'Yes', value: 1}], default: 0},
      {name: 'restecg', label: 'ECG', type: 'range', min: 0, max: 2, step: 1, default: 0},
      {name: 'thalach', label: 'Max HR', type: 'range', min: 71, max: 202, step: 1, default: 150},
      {name: 'exang', label: 'Ex Angina', type: 'select', options: [{text: 'No', value: 0}, {text: 'Yes', value: 1}], default: 0},
      {name: 'oldpeak', label: 'Old Peak', type: 'range', min: 0, max: 6.2, step: 0.1, default: 1.0},
      {name: 'slope', label: 'Slope', type: 'range', min: 1, max: 3, step: 1, default: 2},
      {name: 'ca', label: 'CA', type: 'range', min: 0, max: 4, step: 1, default: 0},
      {name: 'thal', label: 'Thal', type: 'range', min: 3, max: 7, step: 1, default: 3}
    ],
    diabetes: [
      {name: 'age', label: 'Age', type: 'range', min: 21, max: 81, step: 1, default: 33},
      {name: 'bmi', label: 'BMI', type: 'range', min: 18, max: 67, step: 0.1, default: 30.5},
      {name: 'bp', label: 'BP', type: 'range', min: 25, max: 122, step: 1, default: 72},
      {name: 's1', label: 'Serum1', type: 'range', min: 74, max: 278, step: 1, default: 147},
      {name: 's2', label: 'Serum2', type: 'range', min: 70, max: 245, step: 1, default: 126},
      {name: 's3', label: 'Serum3', type: 'range', min: 21, max: 131, step: 1, default: 72},
      {name: 's4', label: 'Serum4', type: 'range', min: 11, max: 125, step: 1, default: 47},
      {name: 's5', label: 'Serum5', type: 'range', min: 57, max: 456, step: 1, default: 207},
      {name: 's6', label: 'Serum6', type: 'range', min: 21, max: 125, step: 1, default: 63}
    ],
    breast: load_breast_cancer().feature_names.map((name, i) => ({
      name,
      label: name.replace(/_/g, ' ').toUpperCase(),
      type: 'range',
      min: 0,
      max: 50,
      step: 0.1,
      default: 10
    }))
  };
  return configs[disease] || [];
}


