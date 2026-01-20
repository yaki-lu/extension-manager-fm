// ========== 1. 深浅色模式切换（核心） ==========
const themeBtn = document.querySelector('.nav .right-pic'); // 匹配你的right-pic类名
const themeIcon = themeBtn.querySelector('img');

// 页面加载时恢复上次的主题设置
window.addEventListener('load', () => {
  // 从本地存储读取主题
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.src = './assets/images/icon-sun.svg'; // 深色模式显示月亮图标
  } else {
    document.body.classList.remove('dark-mode');
    themeIcon.src = './assets/images/icon-moon.svg'; // 浅色模式显示太阳图标
  }
});

// 点击切换主题
themeBtn.addEventListener('click', () => {
  // 切换body的dark-mode类
  document.body.classList.toggle('dark-mode');
  
  // 更新图标和本地存储
  if (document.body.classList.contains('dark-mode')) {
    themeIcon.src = './assets/images/icon-sun.svg';
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon.src = './assets/images/icon-moon.svg';
    localStorage.setItem('theme', 'light');
  }
});

// ========== 2. 筛选按钮交互（All/Active/Inactive） ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const allCards = document.querySelectorAll('.extension-card');

// 默认选中第一个筛选按钮（All）
if (filterBtns.length > 0) {
  filterBtns[0].classList.add('active-filter');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // 移除所有按钮的激活状态
      filterBtns.forEach(b => b.classList.remove('active-filter'));
      // 给当前按钮加激活状态
      this.classList.add('active-filter');
      
      // 获取筛选类型
      const filterType = this.textContent.trim();
      
      // 筛选卡片
      allCards.forEach(card => {
        if (filterType === 'All') {
          card.style.display = 'flex';
        } else if (filterType === 'Active') {
          // 显示有active类的卡片
          card.style.display = card.classList.contains('active') ? 'flex' : 'none';
        } else if (filterType === 'Inactive') {
          // 显示没有active类的卡片
          card.style.display = !card.classList.contains('active') ? 'flex' : 'none';
        }
      });
    });
  });
}

// ========== 3. 开关切换交互（Active/Inactive） ==========
const toggleSwitches = document.querySelectorAll('.toggle-input');
toggleSwitches.forEach(switchEl => {
  switchEl.addEventListener('change', function() {
    // 找到当前开关所在的卡片
    const card = this.closest('.extension-card');
    // 根据开关状态切换卡片的active类
    card.classList.toggle('active', this.checked);
  });
});

// ========== 4. 搜索框筛选（如果加了搜索框就保留，没加可以删掉） ==========
const searchInput = document.querySelector('.search-input');
if (searchInput) {
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.trim().toLowerCase();
    
    allCards.forEach(card => {
      const cardName = card.querySelector('.extension-name').textContent.toLowerCase();
      const cardDesc = card.querySelector('.extension-desc').textContent.toLowerCase();
      
      if (searchTerm === '') {
        card.style.display = 'flex';
      } else if (cardName.includes(searchTerm) || cardDesc.includes(searchTerm)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
}