// Завдання 3: Площа фігур

function showFigure() {
    const type = document.getElementById('figureType').value;
    
    // Сховати всі поля
    document.getElementById('circleInputs').classList.add('hidden');
    document.getElementById('rectangleInputs').classList.add('hidden');
    document.getElementById('triangleInputs').classList.add('hidden');
    
    // Показати вибрані поля
    if (type === 'circle') {
        document.getElementById('circleInputs').classList.remove('hidden');
    } else if (type === 'rectangle') {
        document.getElementById('rectangleInputs').classList.remove('hidden');
    } else if (type === 'triangle') {
        document.getElementById('triangleInputs').classList.remove('hidden');
    }
}

function calcCircle() {
    const radius = parseFloat(document.getElementById('radius').value);
    const result = document.getElementById('result3');
    
    if (!radius || radius <= 0) {
        result.innerHTML = '<p style="color: red;">❌ Введіть коректне значення!</p>';
        result.classList.add('show');
        return;
    }
    
    const area = Math.PI * radius * radius; // S = π * r²
    
    result.innerHTML = `
        <h3>✅ Площа кола</h3>
        <p><strong>Радіус:</strong> ${radius}</p>
        <p><strong>Площа:</strong> ${area.toFixed(2)} одиниці²</p>
    `;
    result.classList.add('show');
}

function calcRectangle() {
    const width = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);
    const result = document.getElementById('result3');
    
    if (!width || !height || width <= 0 || height <= 0) {
        result.innerHTML = '<p style="color: red;">❌ Введіть коректні значення!</p>';
        result.classList.add('show');
        return;
    }
    
    const area = width * height; // S = a * b
    
    result.innerHTML = `
        <h3>✅ Площа прямокутника</h3>
        <p><strong>Ширина:</strong> ${width}</p>
        <p><strong>Висота:</strong> ${height}</p>
        <p><strong>Площа:</strong> ${area.toFixed(2)} одиниці²</p>
    `;
    result.classList.add('show');
}

function calcTriangle() {
    const base = parseFloat(document.getElementById('base').value);
    const height = parseFloat(document.getElementById('heightTriangle').value);
    const result = document.getElementById('result3');
    
    if (!base || !height || base <= 0 || height <= 0) {
        result.innerHTML = '<p style="color: red;">❌ Введіть коректні значення!</p>';
        result.classList.add('show');
        return;
    }
    
    const area = (base * height) / 2; // S = (a * h) / 2
    
    result.innerHTML = `
        <h3>✅ Площа трикутника</h3>
        <p><strong>Основа:</strong> ${base}</p>
        <p><strong>Висота:</strong> ${height}</p>
        <p><strong>Площа:</strong> ${area.toFixed(2)} одиниці²</p>
    `;
    result.classList.add('show');
}

