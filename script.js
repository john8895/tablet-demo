function generateText() {
  const 堂號 = document.getElementById('ancestor-name').value;
  const 姓氏 = document.getElementById('surname').value;
  const 安座月份 = document.getElementById('register_month').value;

  // if (!堂號 || !姓氏 || !安座月份) {
  //   const 結果 = document.getElementById('result');
  //   結果.innerHTML = '刻印圖顯示區  請先填寫欄位';
  //   return;
  // }

  const 左右對調堂號 = 堂號.split('').reverse().join('');

  const 結果 = document.getElementById('result');
  結果.innerHTML = `
    <div class="result-box">
      <div class="ancestor-name">${左右對調堂號}</div>
      <div class="d-flex rtl-text bottom-part">
        <div class="vertical-text line-1 register-month">${安座月份}立</div>
        <div class="vertical-text line-2 tablet-title">堂上${姓氏}姓歷代祖先之牌位</div>
        <div class="vertical-text line-3 child-name">陽上子孫奉祀</div>
      </div>
    </div>
  `;
}

// 初始載入時呼叫一次以顯示預設結果
generateText();


// 檢測手機是否開啟了暗色主題
function detectDarkMode() {
  const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  if (darkModeMediaQuery.matches) {
    // 手機啟用了暗色主題
    console.log("手機啟用了暗色主題");
    // 執行相關操作或顯示對應元素
  } else {
    // 手機未啟用暗色主題
    console.log("手機未啟用暗色主題");
    // 執行相關操作或顯示對應元素
  }
}

// 呼叫函式以進行暗色主題檢測
detectDarkMode();