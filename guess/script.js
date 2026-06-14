// 宣告遊戲需要的狀態變數
let answer;
let minRange;
let maxRange;
let count;

// 抓取 DOM 元素
const minRangeSpan = document.getElementById('min-range');
const maxRangeSpan = document.getElementById('max-range');
const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const messageP = document.getElementById('message');
const countNumSpan = document.getElementById('count-num');
const restartBtn = document.getElementById('restart-btn');

// 初始化遊戲函數
function initGame() {
    answer = Math.floor(Math.random() * 100) + 1; // 隨機產生 1-100
    minRange = 1;
    maxRange = 100;
    count = 0;

    // 更新網頁上的文字呈現
    minRangeSpan.textContent = minRange;
    maxRangeSpan.textContent = maxRange;
    countNumSpan.textContent = count;
    messageP.textContent = '新遊戲開始！請輸入數字。';
    messageP.style.color = '#4a5568';
    
    guessInput.value = '';
    guessInput.disabled = false;
    guessBtn.disabled = false;
    restartBtn.classList.add('hidden');
}

// 監聽「猜！」按鈕點擊事件
guessBtn.addEventListener('click', function() {
    const userGuess = parseInt(guessInput.value);

    // 檢查輸入是否合法
    if (isNaN(userGuess) || userGuess < minRange || userGuess > maxRange) {
        alert(`請輸入位於 ${minRange} 到 ${maxRange} 之間的有效整數喔！`);
        return;
    }

    count++; // 猜測次數加 1
    countNumSpan.textContent = count;

    // 判斷輸贏邏輯
    if (userGuess === answer) {
        messageP.textContent = `🎉 恭喜答對了！答案就是 ${answer}！`;
        messageP.style.color = '#38a169';
        endGame();
    } else if (userGuess < answer) {
        minRange = userGuess + 1; // 縮小下限
        minRangeSpan.textContent = minRange;
        messageP.textContent = '太小了！再大一點點。';
        messageP.style.color = '#dd6b20';
    } else {
        maxRange = userGuess - 1; // 縮小上限
        maxRangeSpan.textContent = maxRange;
        messageP.textContent = '太大了！再小一點點。';
        messageP.style.color = '#dd6b20';
    }

    guessInput.value = ''; // 猜完清空輸入框
});

// 遊戲結束後的處理
function endGame() {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    restartBtn.classList.remove('hidden'); // 顯示再玩一次的按鈕
}

// 監聽「再玩一次」點擊事件
restartBtn.addEventListener('click', initGame);

// 網頁載入時自動執行初始化
initGame();