// Feature configs for datasets (from UCI)
const diseaseFeatures = {
    heart: [
        {name: 'age', min: 28, max: 78, step: 1, default: 50},
        {name: 'sex', min: 0, max: 1, step: 1, default: 1},
        {name: 'cp', min: 1, max: 4, step: 1, default: 2},
        {name: 'trestbps', min: 90, max: 200, step: 1, default: 120},
        {name: 'chol', min: 150, max: 400, step: 1, default: 240},
        {name: 'fbs', min: 0, max: 1, step: 1, default: 0},
        {name: 'restecg', min: 0, max: 2, step: 1, default: 0},
        {name: 'thalach', min: 70, max: 202, step: 1, default: 160},
        {name: 'exang', min: 0, max: 1, step: 1, default: 0},
        {name: 'oldpeak', min: 0, max: 6.2, step: 0.1, default: 1.0},
        {name: 'slope', min: 1, max: 3, step: 1, default: 2},
        {name: 'ca', min: 0, max: 4, step: 1, default: 0},
        {name: 'thal', min: 3, max: 7, step: 1, default: 3}
    ],
    diabetes: [
        {name: 'age', min: 20, max: 80, step: 1, default: 40},
        {name: 'bmi', min: 18, max: 50, step: 0.1, default: 30},
        {name: 'bp', min: 60, max: 150, step: 1, default: 80},
        {name: 's1', min: 100, max: 300, step: 1, default: 200},
        {name: 's2', min: 50, max: 300, step: 1, default: 150},
        {name: 's3', min: 50, max: 200, step: 1, default: 100},
        {name: 's4', min: 0, max: 100, step: 1, default: 50},
        {name: 's5', min: 100, max: 400, step: 1, default: 250},
        {name: 's6', min: 20, max: 150, step: 1, default: 80}
    ],
    breast: Array.from({length: 30}, (_, i) => ({
        name: `feature_${i+1}`,
        min: 0, max: 50, step: 0.1, default: 10 + i * 0.5
    }))
};

let charts = {};

function showTab(disease) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`${disease}-form`).classList.add('active');
    document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    initForm(disease);
}

async function initForm(disease) {
const configs = window.userFriendlyFeatures || diseaseFeatures;

    const feats = configs[disease] || [];
    const form = document.getElementById(`${disease}-inputs`);
    form.innerHTML = '';
    feats.forEach((feat, i) => {
        const id = `${disease}-feat-${i}`;
        const div = document.createElement('div');
        if (feat.type === 'select') {
            let options = feat.options.map(opt => `<option value="${opt.value}" ${opt.value == feat.default ? 'selected' : ''}>${opt.text}</option>`).join('');
            div.innerHTML = `
                <label>${feat.label}: <span id="${id}-val">${feat.default}</span></label>
                <select id="${id}" onchange="updateVal('${id}')">
                    ${options}
                </select>
            `;
        } else {
            div.innerHTML = `
                <label>${feat.label}: <span id="${id}-val">${feat.default}</span> ${feat.unit || ''}</label>
                <input type="range" id="${id}" min="${feat.min}" max="${feat.max}" step="${feat.step}" value="${feat.default}" oninput="updateVal('${id}')" list="${id}-list">
                <datalist id="${id}-list"></datalist>
                <input type="number" id="${id}-num" min="${feat.min}" max="${feat.max}" step="${feat.step}" value="${feat.default}" onchange="updateRange('${id}')" style="margin-top: 0.5rem;">
            `;
        }
        form.appendChild(div);
    });
}


function updateVal(id) {
    document.getElementById(id + '-val').textContent = document.getElementById(id).value;
}
function updateRange(id) {
    const num = document.getElementById(id + '-num');
    document.getElementById(id).value = num.value;
    updateVal(id);
}

async function predict(disease) {
    const form = document.getElementById(`${disease}-inputs`);
    const inputs = form.querySelectorAll('input[type="range"], input[type="number"]');
    const features = Array.from(inputs).slice(0, Math.min(inputs.length, 30)).map(input => parseFloat(input.value));  // Limit to expected #, first pass range then num
    
    try {
        const response = await fetch(`/predict/${disease}`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({features})
        });
        const data = await response.json();
        
        const resultDiv = document.getElementById(`${disease}-result`);
        const levelClass = data.risk_level ? data.risk_level.toLowerCase() + '-risk' : 'error-risk';
        resultDiv.innerHTML = `<div class="${levelClass}">Risk of ${data.disease || 'Unknown'}: ${Math.round((data.risk_probability || 0) * 100)}% (${data.risk_level || 'Error'})</div>`;
        
        showChart(`${disease}-chart`, data.risk_probability || 0);
    } catch (error) {
        alert('Prediction error: ' + error.message);
    }
}


function showChart(canvasId, probability) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    if (charts[canvasId]) charts[canvasId].destroy();
    
    charts[canvasId] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Risk', 'No Risk'],
            datasets: [{
                data: [probability * 100, 100 - probability * 100],
                backgroundColor: ['#ff4757', '#2ed573']
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

// Init
showTab('heart');

