const copyBtn = document.getElementById('copy-btn');
const symbolText = '𓂓';

// Массивы с переводами для кнопки
const buttonTexts = ["Скопировать", "Copiar", "Copy"];
const successTexts = ["Скопировано!", "Copiado!", "Copied!"];

let currentIndex = 0;
let isCopied = false;

// Функция для цикличного переключения языков каждые 2 секунды
setInterval(() => {
    if (!isCopied) {
        currentIndex = (currentIndex + 1) % buttonTexts.length;
        copyBtn.innerText = buttonTexts[currentIndex];
    }
}, 2000);

// Функция копирования при клике
copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(symbolText);
        
        // Показываем сообщение об успехе на текущем языке
        isCopied = true;
        copyBtn.innerText = successTexts[currentIndex];
        copyBtn.style.backgroundColor = "#2d5a27"; // Зеленоватый оттенок для успеха
        copyBtn.style.borderColor = "#4a8a43";

        // Возвращаем кнопку в нормальное состояние через 2 секунды
        setTimeout(() => {
            isCopied = false;
            copyBtn.innerText = buttonTexts[currentIndex];
            copyBtn.style.backgroundColor = "";
            copyBtn.style.borderColor = "";
        }, 2000);
        
    } catch (err) {
        console.error('Ошибка копирования: ', err);
        copyBtn.innerText = "Error";
    }
});
