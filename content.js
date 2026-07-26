/* ================================================================
   FB Focus Pro — v15 Clean (no comments/description toggle)
================================================================ */

(function() {
  var s = document.createElement('style');
  s.id = 'ff-veil';
  s.textContent = 'body>*:not(#ff-block){visibility:hidden!important}';
  (document.head || document.documentElement).appendChild(s);
})();

(function() {
  var KEY = 'ff_v15';
  var curUrl = location.href;
  var saved  = sessionStorage.getItem(KEY);

  if (saved !== curUrl) {
    sessionStorage.setItem(KEY, curUrl);
    location.reload();
    return;
  }
  sessionStorage.removeItem(KEY);

  var oP = history.pushState.bind(history);
  var oR = history.replaceState.bind(history);
  function nav(u) {
    var url = u ? u.toString() : location.href;
    if (url.indexOf('http') !== 0) url = location.origin + url;
    sessionStorage.setItem(KEY, url);
    setTimeout(function(){ location.reload(); }, 20);
  }
  history.pushState    = function(s,t,u){ oP(s,t,u); nav(u); };
  history.replaceState = function(s,t,u){ oR(s,t,u); nav(u); };
  window.addEventListener('popstate', function(){ nav(location.href); });
  var lastUrl = location.href;
  setInterval(function(){
    if (location.href !== lastUrl){ lastUrl = location.href; nav(location.href); }
  }, 200);

  var RESERVED = [
    'pages','groups','reel','reels','watch','feed','friends','marketplace',
    'notifications','messages','gaming','fundraisers','events','memories',
    'saved','settings','privacy','help','login','logout','search','explore',
    'stories','live','ads','business','professional_dashboard','bookmarks'
  ];

  function classify(p, q) {
    var path = p.replace(/\/$/, '') || '/';
    var seg  = path.split('/').filter(Boolean);
    var s0 = seg[0] || '', s1 = seg[1] || '';
    if (s0 === 'pages' && seg.length === 1) {
      return (q.indexOf('category=liked') !== -1 || q.indexOf('category=followed') !== -1) ? 'allow' : 'block';
    }
    if (s0 === 'pages' && seg.length >= 2) {
      return ['create','discover','feeds','search','feed'].indexOf(s1) !== -1 ? 'block' : 'allow';
    }
    if (s0 === 'groups' && s1 === 'joins') return 'allow';
    if (s0 === 'groups' && seg.length >= 2) {
      return ['discover','feed','feeds','create','search'].indexOf(s1) !== -1 ? 'block' : 'allow';
    }
    if (seg.length >= 1 && RESERVED.indexOf(s0) === -1) return 'allow';
    return 'block';
  }

  function unveil() { var s=document.getElementById('ff-veil'); if(s) s.remove(); }

  function showBlock() {
    var old=document.getElementById('ff-block'); if(old) old.remove();
    var d=document.createElement('div'); d.id='ff-block';
    d.innerHTML=
      '<div class="ff-inner">'+
        '<div class="ff-emoji">🚫</div>'+
        '<div class="ff-title">Blocked</div>'+
        '<div class="ff-desc">This section is not allowed.<br>Use the buttons below.</div>'+
        '<div class="ff-btns">'+
          '<a class="ff-btn" href="https://www.facebook.com/pages/?category=liked&ref=bookmarks">📄 Pages I Follow</a>'+
          '<a class="ff-btn ff-btn2" href="https://www.facebook.com/groups/joins/?nav_source=tab&ordering=viewer_added">👥 My Groups</a>'+
        '</div>'+
      '</div>';
    document.body.appendChild(d);
  }

  function run() {
    var v = classify(location.pathname, location.search);
    if (v === 'allow') { unveil(); return; }
    unveil();
    showBlock();
  }

  if (document.body) { run(); }
  else { document.addEventListener('DOMContentLoaded', run); }
})();
