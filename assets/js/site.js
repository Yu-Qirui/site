
(function(){
  var dict = {
    zh: {
      "nav.home":"首页","nav.projects":"项目","nav.blog":"博客","nav.tools":"工具","nav.about":"关于",
      "hero.title":"做点小工具，记录点技术。","hero.sub":"喜欢把复杂的东西做简单：离线记账、反向工程、把家里的服务放到外面。这里放我的项目、文章和下载。",
      "hero.btn1":"看看项目","hero.btn2":"读读文章",
      "sec.projects":"项目","sec.posts":"最新文章","sec.about":"关于",
      "proj.ledger":"简账 Ledger：完全离线的记账应用","proj.ledger.desc":"Android 原生 + 桌面端，SQLite 本地存储，双饼图/柱状图，CSV 导入导出，无网络权限。",
      "proj.craft":"Craft Anything 中文版部署","proj.craft.desc":"研究并复刻任何软件的桌面工具，中文界面，已本地部署。",
      "proj.ghidra":"Ghidra 12.2 本地部署","proj.ghidra.desc":"NSA 开源逆向工程工具，JDK 25 + 便携版部署踩坑记录。",
      "view":"查看","view.all":"查看全部",
      "blog.back":"← 返回博客","about.title":"关于我",
      "about.p1":"独立开发者，喜欢折腾小工具：Android、桌面应用、逆向工程、静态网站。",
      "about.p2":"所有项目都尽量离线优先、数据属于用户自己。",
      "donate.title":"赞赏","donate.desc":"如果这里的东西帮到了你，可以扫码支持一下。",
      "tools.title":"工具与下载","tools.dl":"下载",
      "copy":"© 2026 缘渗 · Yu Qirui"
    },
    en: {
      "nav.home":"Home","nav.projects":"Projects","nav.blog":"Blog","nav.tools":"Tools","nav.about":"About",
      "hero.title":"Small tools, clear notes.","hero.sub":"I like making complex things simple: offline bookkeeping, reverse engineering, exposing home services. Projects, posts and downloads live here.",
      "hero.btn1":"See projects","hero.btn2":"Read posts",
      "sec.projects":"Projects","sec.posts":"Latest posts","sec.about":"About",
      "proj.ledger":"Ledger: a fully offline expense tracker","proj.ledger.desc":"Native Android + desktop, local SQLite, dual pie / bar charts, CSV import & export, no network permission.",
      "proj.craft":"Craft Anything (Chinese build)","proj.craft.desc":"Desktop app that studies and recreates any software; Chinese UI, deployed locally.",
      "proj.ghidra":"Ghidra 12.2 local setup","proj.ghidra.desc":"NSA's open-source reverse-engineering suite, portable install with JDK 25.",
      "view":"Open","view.all":"View all",
      "blog.back":"← Back to blog","about.title":"About",
      "about.p1":"Indie developer. I build small tools: Android, desktop apps, reverse engineering, static sites.",
      "about.p2":"Offline-first where possible, and the data always belongs to the user.",
      "donate.title":"Donate","donate.desc":"If something here helped you, a tip is appreciated.",
      "tools.title":"Tools & downloads","tools.dl":"Download",
      "copy":"© 2026 Yu Qirui"
    }
  };
  var saved = localStorage.getItem('lang');
  var query = new URLSearchParams(location.search).get('lang');
  var lang = query || saved || 'zh';
  function apply(l){
    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      var text = dict[l][key];
      if(text) el.textContent = text;
    });
    var btn = document.querySelector('.lang');
    if(btn) btn.textContent = l === 'zh' ? 'EN' : '中文';
    localStorage.setItem('lang', l);
  }
  document.addEventListener('DOMContentLoaded', function(){
    apply(lang);
    var btn = document.querySelector('.lang');
    if(btn) btn.addEventListener('click', function(){
      lang = lang === 'zh' ? 'en' : 'zh';
      apply(lang);
    });
  });
})();
