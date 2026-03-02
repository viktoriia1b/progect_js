// Завдання 1: Генератор рандомного пароля

function generatePassword() {
    const length = parseInt(document.getElementById('passwordLength').value);
    const result = document.getElementById('result1');
    
    // Перевірка введення
    if (!length || length < 8 || length > 128) {
        result.innerHTML = '<p style="color: red;">❌ Довжина пароля має бути від 8 до 128 символів!</p>';
        result.classList.add('show');
        return;
    }
    
    // Символи для генерування пароля
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    // Объєднуємо всі символи
    const allChars = lowercase + uppercase + numbers + special;
    
    // Генеруємо пароль
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }
    
    // Виводимо результат з кнопкою копіювання
    result.innerHTML = `
        <h3>✅ Результат</h3>
        <p><strong>Довжина пароля:</strong> ${length}</p>
        <p><strong>Пароль:</strong> <code style="background: #f0f0f0; padding: 5px; border-radius: 3px;">${password}</code></p>
        <button class="copy-btn" onclick="copyPassword('${password}')">📋 Копіювати пароль</button>
    `;
    result.classList.add('show');
}

function copyPassword(password) {
    // Копіюємо пароль в буфер обміну
    navigator.clipboard.writeText(password).then(() => {
        alert('✅ Пароль скопійовано!');
    }).catch(() => {
        alert('❌ Помилка копіювання');
    });
}


