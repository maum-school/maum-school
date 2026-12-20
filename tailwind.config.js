// 화면 스타일(CSS) 생성 설정 — 사용법은 tools/build-css.ps1 참고
module.exports = {
  content: ['./index.html', './site-config.js', './posts.js'],
  theme: {
    extend: {
      colors: {
        blue: { 50:'#EEF3FB',100:'#D9E5F6',200:'#B5CBEC',300:'#88A9DC',400:'#5A86C9',500:'#3A6BB8',600:'#2058A8',700:'#194A8F',800:'#163F7C',900:'#112F5C' }
      }
    }
  }
};
