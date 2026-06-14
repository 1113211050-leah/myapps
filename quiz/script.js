// 定義英文單字題目庫（共有 5 題核心單字）
const quizData = [
    {
        question: "1. 請問單字「Analyze」的意思是什麼？",
        options: ["創造", "分析", "隱藏", "延遲"],
        correct: 1 // 索引值 1 代表第二個選項「分析」
    },
    {
        question: "2. 下列哪一個單字代表「方便的、便利的」？",
        options: ["Dangerous", "Expensive", "Convenient", "Difficult"],
        correct: 2
    },
    {
        question: "3. 請問單字「Interactive」最常被翻譯為什麼？",
        options: ["互動的", "獨立的", "昂貴的", "傳統的"],
        correct: 0
    },
    {
        question: "4. 老師常說要優化網頁的「Interface」，請問這是指什麼？",
        options: ["資料庫", "演算法", "程式碼", "介面"],
        correct: 3
    },
    {
        question: "5. 請問單字「Application」在資訊領域中常簡稱為 App，其意思為？",
        options: ["硬體設備", "應用程式", "網頁瀏覽器", "作業系統"],
        correct: 1
    }
];

// 宣告遊戲狀態變數
let currentQuestionIndex = 0;
let score = 0;

// 抓取網頁 DOM 元素
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const currentQuestionIdxSpan = document.getElementById('current-question-idx');
const totalQuestionsIdxSpan = document.getElementById('total-questions-idx');
const questionTextDiv = document.getElementById('question-text');
const optionButtons = document.querySelectorAll('.option-btn');
const feedbackBox = document.getElementById('feedback-box');
const feedbackTextP = document.getElementById('feedback-text');
const nextBtn = document.getElementById('next-btn');
const finalScoreSpan = document.getElementById('final-score');
const resultEvaluationP = document.getElementById('result-evaluation');
const restartBtn = document.getElementById('restart-btn');

// 初始化或重置測驗
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    totalQuestionsIdxSpan.textContent = quizData.length;
    
    quizBox.classList.remove('hidden');
    resultBox.classList.add('hidden');
    
    loadQuestion();
}

// 載入當前題目與選項
function loadQuestion() {
    // 隱藏反饋視窗
    feedbackBox.classList.add('hidden');
    
    // 更新題號進度
    currentQuestionIdxSpan.textContent = currentQuestionIndex + 1;
    
    // 取得當前題目資料
    const currentQuiz = quizData[currentQuestionIndex];
    questionTextDiv.textContent = currentQuiz.question;
    
    // 渲染四個選項文字，並還原按鈕樣式
    optionButtons.forEach((btn, idx) => {
        btn.textContent = currentQuiz.options[idx];
        btn.className = "option-btn"; // 還原成乾淨的樣式
        btn.disabled = false; // 恢復可點擊狀態
    });
}

// 處理玩家點擊選項的事件
optionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const selectedIdx = parseInt(this.getAttribute('data-idx'));
        const currentQuiz = quizData[currentQuestionIndex];
        const correctAnswerIdx = currentQuiz.correct;

        // 點擊後，立刻鎖定所有按鈕，不允許重複點擊
        optionButtons.forEach(btn => btn.disabled = true);

        // 判斷對錯
        if (selectedIdx === correctAnswerIdx) {
            this.classList.add('correct');
            feedbackTextP.textContent = "⭕ 答對了！太厲害了！";
            feedbackTextP.style.color = "#28a745";
            score += 20; // 答對一題得 20 分 (總共 5 題共 100 分)
        } else {
            this.classList.add('wrong');
            // 同時把正確答案亮起來給使用者看（符合即時反饋需求）
            optionButtons[correctAnswerIdx].classList.add('correct');
            feedbackTextP.textContent = `❌ 答錯囉！正確答案是：${currentQuiz.options[correctAnswerIdx]}`;
            feedbackTextP.style.color = "#dc3545";
        }

        // 顯示下一題的按鈕區塊
        feedbackBox.classList.remove('hidden');
    });
});

// 點擊下一題或結算
nextBtn.addEventListener('click', function() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// 顯示最終測驗結果畫面
function showResults() {
    quizBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
    
    finalScoreSpan.textContent = score;

    // 根據分數給予綜合評語
    let evaluation = "";
    if (score === 100) {
        evaluation = "堪稱完美！你對這些核心網頁與科技英文單字瞭若指掌，期末專題必拿高分！";
    } else if (score >= 60) {
        evaluation = "表現得不錯喔！已經掌握了大部分的核心概念，再稍微複習一下沒熟的單字就更棒了！";
    } else {
        evaluation = "別灰心！多練習幾次，把這些常用的專業單字記下來，對未來的網頁開發非常有幫助喔！";
    }
    resultEvaluationP.textContent = evaluation;
}

// 綁定重新挑戰按鈕
restartBtn.addEventListener('click', startQuiz);

// 網頁載入完成後自動啟動
startQuiz();