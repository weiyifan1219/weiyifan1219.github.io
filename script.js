const toggle = document.getElementById('languageToggle');
const cvLink = document.getElementById('cvLink');
let language = localStorage.getItem('site-language') || 'en';

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-zh][data-en]').forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  cvLink.href = language === 'zh' ? 'assets/Yifan_Wei_CV_zh.pdf' : 'assets/Yifan_Wei_CV_en.pdf';
  toggle.textContent = language === 'zh' ? 'EN' : '中 / EN';
  toggle.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换至中文');
  localStorage.setItem('site-language', language);
}

toggle.addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
document.getElementById('year').textContent = new Date().getFullYear();
setLanguage(language);
