document.getElementById('calculate-btn').addEventListener('click', function() {
    // 取得輸入的身高與體重數值
    const heightCm = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    
    // 抓取要顯示結果的 DOM 元素
    const resultBox = document.getElementById('result-box');
    const bmiNumSpan = document.getElementById('bmi-num');
    const bmiStatusSpan = document.getElementById('bmi-status-text');
    const bmiAdviceP = document.getElementById('bmi-advice');

    // 驗證輸入內容是否正確
    if (!heightCm || !weight || heightCm <= 0 || weight <= 0) {
        alert('請輸入正確的身高與體重數值喔！');
        return;
    }

    // 將身高從公分轉換成公尺
    const heightM = heightCm / 100;
    
    // 計算 BMI (體重 / 身高的平方)，並四捨五入到小數點後第一位
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    // 顯示結果區塊
    resultBox.classList.remove('hidden');
    bmiNumSpan.textContent = bmi;

    // 根據衛福部標準判定體態與給予即時回饋建議
    let status = '';
    let color = '';
    let advice = '';

    if (bmi < 18.5) {
        status = '體重過輕';
        color = '#3182ce'; // 藍色
        advice = '提示：你的體重稍微偏輕了。建議均衡飲食，多攝取蛋白質與進行適當的重量訓練來增肌喔！';
    } else if (bmi >= 18.5 && bmi < 24) {
        status = '健康體位';
        color = '#38a169'; // 綠色
        advice = '提示：太棒了！你的體態非常標準，請繼續保持均衡飲食與規律運動的好習慣！';
    } else if (bmi >= 24 && bmi < 27) {
        status = '體重過重';
        color = '#dd6b20'; // 橘色
        advice = '提示：稍微有點超重囉。可以適度減少含糖飲料與高熱量食物，並增加每週的有氧運動時間。';
    } else {
        status = '肥胖 (需要注意)';
        color = '#e53e3e'; // 紅色
        advice = '提示：目前的體位屬於肥胖範圍，可能對健康造成負擔。建議諮詢營養師或醫師，進行科學的飲食與運動管理。';
    }

    // 套用狀態文字、背景顏色與健康建議
    bmiStatusSpan.textContent = status;
    bmiStatusSpan.style.backgroundColor = color;
    bmiAdviceP.textContent = advice;
});