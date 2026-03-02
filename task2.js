// Завдання 2: Пошук найдовшого слова

function findLongestWord() {
    const text = document.getElementById('textInput').value;
    const result = document.getElementById('result2');
    
    // Перевірка введення
    if (!text.trim()) {
        result.innerHTML = '<p style="color: red;">❌ Введіть текст!</p>';
        result.classList.add('show');
        return;
    }
    
    // Розбиваємо текст на слова
    const words = text.trim().split(/\s+/); // Розділяємо по пробільним символам
    
    if (words.length === 0) {
        result.innerHTML = '<p style="color: red;">❌ Текст не містить слів!</p>';
        result.classList.add('show');
        return;
    }
    
    // Видаляємо пунктуацію та шукаємо найдовше слово
    let longestWord = '';
    let maxLength = 0;
    
    for (let word of words) {
        // Видаляємо пунктуацію
        const cleanWord = word.replace(/[.,!?;:\-()]/g, '');
        
        if (cleanWord.length > maxLength) {
            maxLength = cleanWord.length;
            longestWord = cleanWord;
        }
    }
    
    // Виводимо результат
    result.innerHTML = `
        <h3>✅ Результат</h3>
        <p><strong>Текст:</strong> "${text}"</p>
        <p><strong>Найдовше слово:</strong> "${longestWord}"</p>
        <p><strong>Довжина:</strong> ${maxLength} символів</p>
    `;
    result.classList.add('show');
}

