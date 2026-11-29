/* Portfolio behaviour: theme and language toggles, lightbox, talks strip, experience trace, nav state. */
  // الدورات والزيارات: أضف عنصرًا لكل دورة أو زيارة. القسم يبقى مخفيًا ما دامت القائمة فارغة.
  // type: 'course' دورة | 'visit' زيارة | 'judge' تحكيم
  var TALKS = [
    // الأحدث أولًا. img صورة البطاقة، full الصورة المجمّعة اللي تنفتح عند الضغط
    { type:'visit', img:'assets/talks/visit-03.jpg?v=5', full:'assets/talks/visit-03-full.jpg?v=5',
      title:{en:"Hail Region Emir receives University of Hail staff and students", ar:'استقبال أمير منطقة حائل لمنسوبي وطلبة جامعة حائل'},
      when:{en:'University of Hail · Sep 2025', ar:'جامعة حائل · سبتمبر 2025'},
      desc:{en:'I was selected to take part in the meeting, which showcased the work of the College of Computer Science and Engineering and launched an AR initiative.', ar:'اختِرت للمشاركة في اللقاء الذي استُعرضت فيه جهود كلية علوم وهندسة الحاسب وأُطلقت فيه مبادرة بتقنيات الواقع المعزز.'} },
    { type:'judge', img:'assets/talks/judge-01.jpg?v=5', full:'assets/talks/judge-01-full.jpg?v=5',
      title:{en:'Competition judge: Digital Entrepreneurship Challenges | Hail Region', ar:'عضو لجنة التحكيم: تحديات ريادة الأعمال الرقمية | منطقة حائل'},
      when:{en:'Hail Chamber of Commerce · Dec 2024', ar:'غرفة حائل · ديسمبر 2024'},
      desc:{en:'I sat on the judging panel evaluating startups in the challenges run by the Center of Digital Entrepreneurship (CODE) with Hail Chamber and NTDP, with prizes of more than SAR 1,000,000 for winning ideas.', ar:'كنت أحد أعضاء لجنة التحكيم لتقييم المشاريع الناشئة في التحديات التي نظّمها مركز ريادة الأعمال الرقمية (كود) مع غرفة حائل والبرنامج الوطني لتنمية تقنية المعلومات، بجوائز تتجاوز مليون ريال للأفكار الفائزة.'} },
    { type:'course', img:'assets/talks/course-02.jpg?v=5', full:'assets/talks/course-02-full.jpg?v=5',
      title:{en:'Introduction to the Internet of Things (IoT)', ar:'مقدمة في إنترنت الأشياء (IoT)'},
      when:{en:'College Fab Lab · Oct 2024', ar:'فاب لاب الكلية · أكتوبر 2024'},
      desc:{en:'A course I delivered on what IoT is, its benefits, examples, its link to AI and its challenges.', ar:'دورة قدّمتها عن مفهوم إنترنت الأشياء وفوائده وأمثلته وعلاقته بالذكاء الاصطناعي وتحدياته.'} },
    { type:'course', img:'assets/talks/course-01.jpg?v=5', full:'assets/talks/course-01-full.jpg?v=5',
      title:{en:'Introduction to the Internet of Things (IoT): public evening', ar:'مقدمة إلى إنترنت الأشياء (IoT): أمسية عامة'},
      when:{en:'Saudi Amateur Radio Society, Manarat Hail · Oct 2024', ar:'الجمعية السعودية لهواة اللاسلكي، منارة حائل الفضائية · أكتوبر 2024'},
      desc:{en:'A public course I delivered on IoT concepts, applications and its link to AI, with a hands-on part.', ar:'دورة مفتوحة للعامة قدّمتها عن مفاهيم إنترنت الأشياء وتطبيقاته وعلاقته بالذكاء الاصطناعي، مع جزء عملي.'} },
    { type:'visit', img:'assets/talks/visit-01.jpg?v=5', full:'assets/talks/visit-01-full.jpg?v=5',
      title:{en:'Presenting "Journey of Social Interaction" to the Minister of MCIT', ar:'عرض مشروع Journey of Social Interaction لمعالي وزير الاتصالات'},
      when:{en:'Ministry of Communications and IT · Sep 2024', ar:'وزارة الاتصالات وتقنية المعلومات · سبتمبر 2024'},
      desc:{en:"I presented our team's video-game project to Eng. Abdullah Alswaha, who offered to support it.", ar:'قدّمت مشروع لعبتنا الإلكترونية أمام م. عبدالله السواحه ضمن فريق من أربعة، وأبدى استعداده لدعمه.'} },
    { type:'visit', img:'assets/talks/visit-02.jpg?v=5', full:'assets/talks/visit-02-full.jpg?v=5',
      title:{en:'Presenting the Informer system to the Minister', ar:'عرض نظام Informer أمام معالي الوزير'},
      when:{en:'MCIT · University of Hail · Aug 2024', ar:'وزارة الاتصالات وتقنية المعلومات · جامعة حائل · أغسطس 2024'},
      desc:{en:'During the Minister\'s tour of the university labs, our three-person team presented a Python face-recognition and location system; I was one of the presenters.', ar:'خلال جولة معالي الوزير في معامل الجامعة، عرضنا كفريق من ثلاثة نظام بايثون للتعرّف على الوجوه وتحديد مواقعها، وكنت أحد المقدّمين.'} },
  ];

  // مبدّل الوضع الفاتح/الداكن: الوضع الأولي يُضبط في <head>، وهنا يُحفظ اختيار الزائر فقط عند الضغط
  var root = document.documentElement;
  var themeMeta = document.querySelector('meta[name=theme-color]'), themeBtn = document.getElementById('themeBtn');
  function setTheme(t, save){
    if (t === 'dark') root.setAttribute('data-theme','dark'); else root.removeAttribute('data-theme');
    themeMeta.setAttribute('content', t === 'dark' ? '#0E0E0E' : '#FFFFFF');
    themeBtn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    if (save) { try { localStorage.setItem('siteTheme2', t); } catch(e){} }
  }
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  themeBtn.addEventListener('click', function(){
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  // مبدّل اللغة: اللغة الأولية تُضبط في <head>، وهنا يُحفظ اختيار الزائر عند الضغط فقط
  var langBtn = document.getElementById('langBtn');
  function setLang(l, save){
    var ar = (l === 'ar');
    root.lang = ar ? 'ar' : 'en';
    root.dir = ar ? 'rtl' : 'ltr';
    root.classList.toggle('lang-ar', ar);
    themeBtn.setAttribute('aria-label', ar ? 'الوضع الداكن' : 'Dark theme');
    document.title = ar ? 'عبدالمجيد الشمري · هندسة البيانات والذكاء الاصطناعي' : 'Abdulmajeed Alshammari · Data Engineering & AI';
    if (save) { try { localStorage.setItem('siteLang', l); } catch(e){} }
    navFade();
  }
  langBtn.addEventListener('click', function(){
    setLang(root.classList.contains('lang-ar') ? 'en' : 'ar', true);
  });
  setLang(root.classList.contains('lang-ar') ? 'ar' : 'en', false);

  // WebP للصور الكبيرة مع بديل JPEG للمتصفحات القديمة
  var WEBP = (function(){ try { return document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') === 0; } catch(e){ return false; } })();
  function bestFull(u){ return WEBP ? u.replace(/-full\.jpg(\?|$)/, '-full.webp$1') : u; }

  // عارض الصور: ضغطة تفتح الصورة، وضغطة ثانية تكبّرها بحجمها الكامل
  var lb = document.getElementById('lightbox'), lbImg = document.createElement('img'), lbCap = document.getElementById('lbCap'), lbLast = null;
  var lbClose = document.getElementById('lbClose'), lbBehind = document.querySelectorAll('body > .skip, body > header, body > main, body > footer');
  function setInert(on){ lbBehind.forEach(function(el){ if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); }); }
  function openLb(src, cap){
    lbLast = document.activeElement;
    lbImg.src = src; lbImg.alt = cap || ''; lbCap.textContent = cap || '';
    lb.classList.remove('zoomed'); lb.classList.add('open'); lb.scrollTop = 0; lb.scrollLeft = 0;
    document.body.style.overflow = 'hidden';
    setInert(true);
    lbClose.focus();
  }
  function closeLb(){
    lb.classList.remove('open','zoomed'); lbImg.removeAttribute('src');
    document.body.style.overflow = '';
    setInert(false);
    if (lbLast && lbLast.focus) lbLast.focus({ preventScroll: true });
  }
  // يبقى التنقل بـ Tab داخل العارض ما دام مفتوحًا
  lbImg.tabIndex = 0; lbImg.setAttribute('role', 'button');
  lb.addEventListener('keydown', function(e){
    if (e.key === 'Tab') {
      var stops = [lbClose, lbImg], i = stops.indexOf(document.activeElement);
      e.preventDefault();
      stops[(i + (e.shiftKey ? stops.length - 1 : 1)) % stops.length].focus();
    } else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === lbImg) {
      e.preventDefault(); lb.classList.toggle('zoomed');
    }
  });
  lbImg.id = 'lbImg'; lbImg.alt = ''; document.getElementById('lbStage').appendChild(lbImg);
  lbImg.addEventListener('click', function(e){ e.stopPropagation(); lb.classList.toggle('zoomed'); });
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
  document.querySelectorAll('.project-media img').forEach(function(img){
    img.classList.add('zoomable'); img.tabIndex = 0; img.setAttribute('role','button');
    function go(){ var f = img.getAttribute('data-full'); openLb(f ? (WEBP ? f.replace(/\.jpg$/, '.webp') : f) : (img.currentSrc || img.src), img.alt); }
    img.addEventListener('click', go);
    img.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  // صور الشهادات: أضف اسم الشهادة (قيمة data-cert) هنا بعد رفع صورتها إلى assets/certs/<الاسم>.jpg
  // مثال: var CERT_IMAGES = ['makeen-hackathon', 'cisco-iot'];
  var CERT_IMAGES = [];
  document.querySelectorAll('[data-cert]').forEach(function(el){
    var name = el.getAttribute('data-cert');
    if (CERT_IMAGES.indexOf(name) < 0) return;
    var a = document.createElement('a'); a.href = 'assets/certs/' + name + '.jpg'; a.target = '_blank'; a.rel = 'noopener';
    a.appendChild(span('en', 'View certificate')); a.appendChild(span('ar', 'اعرض الشهادة'));
    (el.querySelector('.org') || el).appendChild(document.createTextNode(' ')); (el.querySelector('.org') || el).appendChild(a);
  });
  function span(cls, t){ var e = document.createElement('span'); e.className = cls; e.textContent = t; return e; }

  // شريط الدورات والزيارات
  (function(){
    if (!TALKS.length) return;
    var sec = document.getElementById('talks'), track = document.getElementById('talksTrack'), mq = document.getElementById('talksMarquee');
    sec.hidden = false; document.getElementById('talksNav').hidden = false;
    function span(cls, t){ var s = document.createElement('span'); s.className = cls; s.textContent = t || ''; return s; }
    function both(parent, o){ o = o || {}; parent.appendChild(span('en', o.en)); parent.appendChild(span('ar', o.ar)); }
    function card(t, clone){
      var c = document.createElement('div'); c.className = 'talk';
      if (clone) c.setAttribute('aria-hidden','true'); else { c.tabIndex = 0; c.setAttribute('role','button'); }
      var ph = document.createElement('div'); ph.className = 'talk-photo';
      var b = document.createElement('span'); b.className = 'talk-badge ' + (t.type === 'visit' ? 'visit' : t.type === 'judge' ? 'judge' : 'course');
      both(b, t.type === 'visit' ? {en:'Visit', ar:'زيارة'} : t.type === 'judge' ? {en:'Judge', ar:'محكّم'} : {en:'Course', ar:'دورة'});
      ph.appendChild(b);
      var im = null; if (t.img) { im = document.createElement('img'); im.src = t.img; im.width = 560; im.height = 420; im.loading = 'lazy'; im.decoding = 'async'; im.alt = clone ? '' : ((t.title && t.title.en) || ''); im.onerror = function(){ if (!im.dataset.fb) { im.dataset.fb = 1; im.src = 'assets/talks/placeholder-' + (t.type === 'visit' ? 'visit' : 'course') + '.svg'; } else { im.remove(); im = null; } }; ph.appendChild(im); }
      var info = document.createElement('div'); info.className = 'talk-info';
      var w = document.createElement('div'); w.className = 'when'; both(w, t.when); info.appendChild(w);
      var d = document.createElement('div'); both(d, t.desc); info.appendChild(d);
      ph.appendChild(info); c.appendChild(ph);
      var ti = document.createElement('div'); ti.className = 'talk-title'; both(ti, t.title); c.appendChild(ti);
      function act(){
        var touch = window.matchMedia('(hover: none)').matches;
        if (touch && !c.classList.contains('open')) {
          track.querySelectorAll('.talk.open').forEach(function(o){ o.classList.remove('open'); });
          c.classList.add('open'); mq.classList.add('paused'); return;
        }
        if (im && !im.dataset.fb) openLb(t.full ? bestFull(t.full) : (im.currentSrc || im.src), root.classList.contains('lang-ar') ? (t.title && t.title.ar) : (t.title && t.title.en));
      }
      c.addEventListener('click', function(e){ e.stopPropagation(); act(); });
      c.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
      return c;
    }
    function build(){
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // بدون حركة: البطاقات الحقيقية فقط، بلا النسخ المكررة الخاصة بالشريط المتحرك
      TALKS.forEach(function(t){ track.appendChild(card(t, false)); });
    } else {
      var set = TALKS.slice();
      while (set.length < 8) set = set.concat(TALKS);
      set.forEach(function(t, i){ track.appendChild(card(t, i >= TALKS.length)); });
      set.forEach(function(t){ track.appendChild(card(t, true)); });
      track.style.setProperty('--marquee-time', (set.length * 6) + 's');
    }
    }
    // تُبنى البطاقات بعد اكتمال التحميل حتى لا تؤخر أول عرض للصفحة
    if (document.readyState === 'complete') build();
    else window.addEventListener('load', function(){ (window.requestIdleCallback || setTimeout)(build, { timeout: 1200 }); });
    document.addEventListener('click', function(){
      track.querySelectorAll('.talk.open').forEach(function(o){ o.classList.remove('open'); });
      mq.classList.remove('paused');
    });
  })();

  // مسار الخبرات الذهبي: يُرسم من مواقع الأدوار الفعلية، وينعكس تلقائيًا في العربي عبر CSS
  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(name, attrs){ var e = document.createElementNS(SVGNS, name); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function buildTraces(){
    document.querySelectorAll('.board[data-trace]').forEach(function(board){
      var old = board.querySelector('svg.trace'); if (old) old.remove();
      var svg = el('svg', { 'class': 'trace', 'aria-hidden': 'true', focusable: 'false' });
      board.insertBefore(svg, board.firstChild);
      board.classList.add('traced');
      var W = svg.getBoundingClientRect().width, H = board.offsetHeight;
      var r = W < 50 ? 6.5 : 8, lanes = [W * 0.26, W * 0.66], bend = W * 0.4;
      var top = board.getBoundingClientRect().top;
      var pts = Array.prototype.map.call(board.querySelectorAll('.job'), function(job, i){
        var h = job.querySelector('h3'), hr = h.getBoundingClientRect();
        var lh = parseFloat(getComputedStyle(h).lineHeight) || 24;
        return { x: lanes[i % 2], y: Math.round(hr.top - top + lh / 2) };
      });
      if (!pts.length) return;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var endY = H - 4, d = 'M' + pts[0].x + ' ' + Math.max(0, pts[0].y - 26) + ' V' + pts[0].y;
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i], dx = Math.abs(b.x - a.x), by = b.y - 30 - dx;
        d += ' V' + by + ' L' + b.x + ' ' + (by + dx) + ' V' + b.y;
      }
      var last = pts[pts.length - 1];
      d += ' V' + (endY - 14);
      var route = el('path', { 'class': 'route', d: d }); svg.appendChild(route);
      // pin header at the end of the trace
      svg.appendChild(el('rect', { 'class': 'pin', x: last.x - 6, y: endY - 14, width: 12, height: 12, rx: 1.5 }));
      pts.forEach(function(pt){
        var delay = (pt.y / Math.max(H, 1) * 1.4).toFixed(2) + 's';
        var stub = el('line', { 'class': 'stub', x1: pt.x, y1: pt.y, x2: W + 2, y2: pt.y }); stub.style.setProperty('--d', delay); svg.appendChild(stub);
        var pad = el('circle', { 'class': 'pad', cx: pt.x, cy: pt.y, r: r }); pad.style.setProperty('--d', delay); svg.appendChild(pad);
        var hole = el('circle', { 'class': 'hole', cx: pt.x, cy: pt.y, r: r * 0.38 }); hole.style.setProperty('--d', delay); svg.appendChild(hole);
      });
      board.style.setProperty('--len', Math.ceil(route.getTotalLength()));
    });
  }
  buildTraces();
  var traceObs = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('lit'); traceObs.unobserve(e.target); } });
  }, { threshold: 0.2 });
  document.querySelectorAll('.board[data-trace]').forEach(function(b){ traceObs.observe(b); });
  var traceTimer; window.addEventListener('resize', function(){ clearTimeout(traceTimer); traceTimer = setTimeout(buildTraces, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildTraces);
  langBtn.addEventListener('click', function(){ requestAnimationFrame(buildTraces); });

  // تمييز القسم النشط في القائمة
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav ul a'));
  var byId = new Map(links.map(function(a){ return [a.getAttribute('href').slice(1), a]; }));
  var navList = document.querySelector('.nav ul');
  function navFade(){
    if (!navList) return;
    var max = navList.scrollWidth - navList.clientWidth, pos = Math.abs(navList.scrollLeft);
    navList.classList.toggle('fade-start', max > 2 && pos > 2);
    navList.classList.toggle('fade-end', max > 2 && pos < max - 2);
  }
  navList.addEventListener('scroll', navFade, { passive: true });
  window.addEventListener('resize', navFade);
  function revealLink(a){
    if (navList.scrollWidth <= navList.clientWidth + 2) return;
    var r = a.getBoundingClientRect(), u = navList.getBoundingClientRect();
    var delta = (r.left + r.width / 2) - (u.left + u.width / 2);
    if (Math.abs(delta) > 4) navList.scrollBy({ left: delta, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  var so = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (e.isIntersecting && byId.has(e.target.id)) {
        links.forEach(function(l){ l.classList.remove('active'); l.removeAttribute('aria-current'); });
        var a = byId.get(e.target.id);
        a.classList.add('active'); a.setAttribute('aria-current', 'location');
        revealLink(a);
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(function(s){ so.observe(s); });
  navFade();
