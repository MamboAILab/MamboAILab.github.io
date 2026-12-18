/* MamboLab 站点渲染逻辑 */
(function () {
  var D = window.ML_DATA || {};

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function q(s, r) { return (r || document).querySelector(s); }

  /* ---------- 主题 ---------- */
  function prefersDark() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) { return false; }
  }
  function curTheme() {
    return document.documentElement.getAttribute('data-theme') || (prefersDark() ? 'dark' : 'light');
  }
  function themeIcon() {
    return curTheme() === 'dark'
      ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>'
      : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>';
  }
  function bindTheme() {
    var btn = q('#theme-toggle');
    if (!btn) return;
    btn.innerHTML = themeIcon();
    btn.addEventListener('click', function () {
      var next = curTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ml-theme', next); } catch (e) {}
      btn.innerHTML = themeIcon();
    });
  }

  /* ---------- 导航 ---------- */
  /* SPECIAL DAYS 是普通链接（页面内已有学年/学期下拉）；
     CONFERENCE 是下拉：正文链接直接进当前活动，右侧小箭头 / 悬停展开系列活动列表。
     以后新增活动，只需在 .dd-conf 的 .dd-menu 里再加一条 .dd-item。 */
  function initNav() {
    var path = location.pathname.split('/').pop() || 'index.html';
    Array.prototype.forEach.call(document.querySelectorAll('.nav-links > a[href], .nav-links > .dd > a[href]'), function (a) {
      a.classList.toggle('active', a.getAttribute('href') === path);
    });
    initNavDropdowns();
  }

  function initNavDropdowns() {
    Array.prototype.forEach.call(document.querySelectorAll('.nav .dd'), function (dd) {
      if (dd.dataset.bound) return;
      dd.dataset.bound = '1';
      var btn = dd.querySelector('.dd-caret') || dd.querySelector('button');
      if (!btn) return;
      function setOpen(v) {
        dd.classList.toggle('open', v);
        btn.setAttribute('aria-expanded', v ? 'true' : 'false');
      }
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        setOpen(!dd.classList.contains('open'));
      });
      dd.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') { setOpen(false); btn.focus(); }
      });
      dd.addEventListener('focusout', function () {
        /* 焦点移出整个下拉才收起，避免菜单内 Tab 被关掉 */
        setTimeout(function () { if (!dd.contains(document.activeElement)) setOpen(false); }, 0);
      });
      document.addEventListener('click', function (ev) {
        if (!dd.contains(ev.target)) setOpen(false);
      });
    });
  }

  /* ---------- 新闻 ----------
     一条动态不再是「整句包进 <a> 的蓝字」，而是：分类图标 + 类别徽章 + 日期 +
     常规深色正文（论文标题 / 期刊 / 活动名局部加粗）+ 尾部小链接。
     分类由链接与内容自动判定，后台新增动态时仍只需填 日期 / 内容 / 链接。 */
  function fmtDate(s) {
    if (!s) return '';
    return String(s).replace(/-/g, '.');
  }

  var NEWS_KINDS = {
    paper:      { icon: '📄', badge: '论文录用' },
    event:      { icon: '🍽️', badge: '特色活动' },
    conference: { icon: '🎄', badge: '学术会议' },
    site:       { icon: '✨', badge: '站点动态' }
  };

  /* 英文正文与中文原文一一对应；英文模式下由 i18n.js 的 data-i18n-en 覆盖，
     这样富文本被拆成多个节点时仍能给出完整、准确的英文句子。 */
  var NEWS_EN = {
    '课题组论文 "Privileged Guidance for Learning Fitness Landscape Representations from Limited Observations" 被 International Conference on Learning Representations（ICLR 2027）接收。': 'Our paper "Privileged Guidance for Learning Fitness Landscape Representations from Limited Observations" has been accepted by the International Conference on Learning Representations (ICLR 2027).',
    '课题组论文 "Improving Knowledge Tracing Robustness: A Noise-Agnostic Hierarchical Fusion Modeling Approach" 被 IEEE Transactions on Computational Social Systems（TCSS）接收。': 'Our paper "Improving Knowledge Tracing Robustness: A Noise-Agnostic Hierarchical Fusion Modeling Approach" has been accepted by IEEE Transactions on Computational Social Systems (TCSS).',
    '课题组论文 "Evolutionary Multitasking-based Neural Architecture Search for Generalized Cognitive Diagnosis in Intelligent Education" 被 IEEE Transactions on Artificial Intelligence（TAI）接收。': 'Our paper "Evolutionary Multitasking-based Neural Architecture Search for Generalized Cognitive Diagnosis in Intelligent Education" has been accepted by IEEE Transactions on Artificial Intelligence (TAI).',
    '下一次 Special Day「肉食日」定档 12 月 30 日（周三）10:00–12:00，材料科学大楼A，主题：卤味 + 炸货 + 饮料。': 'The next Special Day, Meat Day, is scheduled for Wednesday, December 30, 10:00–12:00 at the Materials Science Building A. Theme: braised dishes, fried food and drinks.',
    '第四届国际计算智能团队圣诞会议（ICIG 2026）定档 2026 年 12 月 24 日，场地申报与组委会增选同步开放。': 'The 4th International Christmas Conference for Computational Intelligence Group (ICIG 2026) is set for December 24, 2026; venue applications and organizing-committee nominations are now open.',
    '本学期第二次 Special Day「甜品日」举办，主题詹记，10:00–12:00 于材料科学大楼A。': 'Our second Special Day of the semester, Dessert Day (Zhan Ji), was held 10:00–12:00 at the Materials Science Building A.',
    'MamboLab 课题组主页上线，欢迎关注我们的研究与动态。': 'The MamboLab group website is now live — follow our research and news.',
    '本学期第一次 Special Day「奶茶日」举办，主题卡旺卡，10:00–12:00 于 xxx科学大楼 A601。': 'Our first Special Day of the semester, Milk Tea Day (Chagee), was held 10:00–12:00 at xxx Science Building A601.'
  };

  function newsKind(n) {
    var t = n.text || '', l = n.link || '';
    if (l === 'publications.html' || /接收|录用|发表/.test(t)) return 'paper';
    if (l === 'conference.html' || /ICIG|圣诞会议|学术会议/.test(t)) return 'conference';
    if (l === 'special-days.html' || /Special Day/.test(t)) return 'event';
    return 'site';
  }

  /* 局部强调：引号内论文标题、「」内活动名、期刊 / 会议名、站点名。
     其余文字保持常规字色，不再整条变蓝。 */
  function newsRich(text) {
    var s = esc(text);
    /* 引号 / 书名号要跟着标题一起加粗，不能吃掉 */
    s = s.replace(/(&quot;[^&]+?&quot;)/g, '<strong class="n-em">$1</strong>');
    s = s.replace(/(「[^」]+」)/g, '<strong class="n-em">$1</strong>');
    s = s.replace(/((?:IEEE|ACM) [A-Za-z][A-Za-z ]*?(?:（[^）]+）|\([^)]+\)))/g, '<strong class="n-kw">$1</strong>');
    s = s.replace(/(（ICIG \d{4}）|\(ICIG \d{4}\))/g, '<strong class="n-kw">$1</strong>');
    s = s.replace(/(国际计算智能团队圣诞会议|International Christmas Conference for Computational Intelligence Group)/g, '<strong class="n-em">$1</strong>');
    s = s.replace(/(Milk Tea Day|Dessert Day|Coffee Day|Meat Day|Nut Day|Snack Day)/g, '<strong class="n-em">$1</strong>');
    s = s.replace(/(MamboLab 课题组主页|The MamboLab group website)/g, '<strong class="n-em">$1</strong>');
    return s;
  }

  function renderNews(el, limit) {
    if (!el || !D.news) return;
    var items = (D.news.items || []).slice().sort(function (a, b) {
      return (b.date || '').localeCompare(a.date || '');
    });
    if (limit) items = items.slice(0, limit);
    if (!items.length) { el.innerHTML = '<li class="news-empty">暂无动态</li>'; return; }
    el.innerHTML = items.map(function (n) {
      var kind = newsKind(n), k = NEWS_KINDS[kind];
      var zh = newsRich(n.text || '');
      var en = NEWS_EN[n.text] ? newsRich(NEWS_EN[n.text]) : '';
      var ov = en ? ' data-i18n-en="' + esc(en) + '"' : '';
      var go = n.link
        ? '<a class="n-go" href="' + esc(n.link) + '" aria-label="查看详情">' +
            '<span class="n-go-t">查看</span>' +
            '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h11M11 6l4 4-4 4"/></svg>' +
          '</a>'
        : '';
      return '<li class="news-card n-' + kind + '">' +
        '<span class="n-icon" aria-hidden="true">' + k.icon + '</span>' +
        '<div class="n-main">' +
          '<div class="n-meta"><span class="n-badge">' + k.badge + '</span>' +
          '<time class="n-date">' + fmtDate(n.date) + '</time></div>' +
          '<p class="n-text"' + ov + '>' + zh + '</p>' +
        '</div>' + go +
      '</li>';
    }).join('');
  }

  /* ---------- 成员 ---------- */
  function initials(m) {
    if (m.name_zh) return m.name_zh.slice(-2);
    var p = String(m.name || '').trim().split(/\s+/);
    return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
  }
  function renderMembers(el) {
    if (!el || !D.members) return;
    var groups = (D.site && D.site.member_groups) || [];
    var all = D.members.items || [];
    var html = '';
    groups.forEach(function (g) {
      var list = all.filter(function (m) { return m.group === g.id; });
      if (!list.length) return;
      html += '<h2 class="group-title">' + esc(g.name) + '</h2><div class="people">';
      html += list.map(function (m) {
        var av = m.avatar
          ? '<div class="avatar"><img src="' + esc(m.avatar) + '" alt="' + esc(m.name) + '"></div>'
          : '<div class="avatar">' + esc(initials(m)) + '</div>';
        var links = '';
        if (m.homepage) links += '<a href="' + esc(m.homepage) + '" target="_blank" rel="noopener">主页</a>';
        if (m.email) links += '<a href="mailto:' + esc(m.email) + '">邮箱</a>';
        return '<div class="person">' + av +
          '<div><h3>' + esc(m.name_zh || m.name) +
          (m.name_zh && m.name ? ' <span style="font-weight:400;color:var(--muted)">' + esc(m.name) + '</span>' : '') +
          '</h3>' +
          '<p class="role">' + esc(m.role || '') + '</p>' +
          '<p class="meta">' + esc(m.research || '') + '</p>' +
          (links ? '<div class="links">' + links + '</div>' : '') +
          '</div></div>';
      }).join('');
      html += '</div>';
    });
    el.innerHTML = html || '<p class="empty">成员信息整理中。</p>';
  }

  /* ---------- 论文 ---------- */
  var MINE = /Shangshang Yang/;

  function pubLinks(p) {
    var L = p.links || {}, out = '';
    if (L.html) out += '<a href="' + esc(L.html) + '" target="_blank" rel="noopener">论文</a>';
    if (L.pdf) out += '<a href="' + esc(L.pdf) + '" target="_blank" rel="noopener">PDF</a>';
    if (L.arxiv) out += '<a href="' + esc(L.arxiv) + '" target="_blank" rel="noopener">arXiv</a>';
    if (L.code) out += '<a href="' + esc(L.code) + '" target="_blank" rel="noopener">代码</a>';
    return out ? '<div class="pub-links">' + out + '</div>' : '';
  }

  function pubHTML(p) {
    var authors = esc(p.authors).replace(MINE, '<b>Shangshang Yang</b>');
    return '<div class="pub"><div class="pub-abbr">' + esc(p.abbr || '') + '</div><div>' +
      '<p class="pub-title">' + esc(p.title) +
      (p.award ? '<span class="award">' + esc(p.award) + '</span>' : '') + '</p>' +
      '<p class="pub-authors">' + authors + '</p>' +
      '<p class="pub-venue">' + esc(p.venue || '') + '</p>' +
      pubLinks(p) + '</div></div>';
  }

  /* ---------- 研究方向 ---------- */
  function renderResearch(host, compact) {
    var cfg = D.site && D.site.research;
    if (!host || !cfg || !cfg.items) return;
    var lead = q('#research-lead'), note = q('#research-note');
    if (lead) lead.textContent = cfg.lead || '';
    if (note) {
      note.textContent = cfg.note || '';
      note.hidden = !cfg.note;
    }
    host.className = 'research-grid' + (compact ? ' compact' : '');
    host.innerHTML = cfg.items.map(function (it, i) {
      return '<article class="rc">' +
        '<div class="rc-fig"><span class="rc-num">' + ('0' + (i + 1)).slice(-2) + '</span>' +
          (it.figure ? '<img src="' + esc(it.figure) + '" alt="" loading="lazy">' : '') +
        '</div>' +
        '<div class="rc-body">' +
          '<h3>' + esc(it.name) + '</h3>' +
          '<p class="rc-en">' + esc(it.en || '') + '</p>' +
          '<p class="rc-desc">' + esc(it.desc || '') + '</p>' +
          (compact || !it.tags ? '' : '<ul class="rc-tags">' + it.tags.map(function (t) {
            return '<li>' + esc(t) + '</li>';
          }).join('') + '</ul>') +
        '</div></article>';
    }).join('');
  }

  function renderSelected(el, limit) {
    if (!el || !D.publications) return;
    var all = D.publications.items || [];
    var sel = all.filter(function (p) { return p.selected; });
    if (!sel.length) sel = all;
    el.innerHTML = sel.slice(0, limit || 4).map(pubHTML).join('') ||
      '<p class="empty">成果整理中。</p>';
  }

  function renderPubs(el, chipsEl) {
    if (!el || !D.publications) return;
    var all = D.publications.items || [];
    var filter = 'all';

    function draw() {
      var list = all.filter(function (p) {
        return filter === 'all' || p.type === filter;
      });
      var byYear = {};
      list.forEach(function (p) { (byYear[p.year] = byYear[p.year] || []).push(p); });
      var years = Object.keys(byYear).sort(function (a, b) { return b - a; });
      if (!years.length) { el.innerHTML = '<p class="empty">暂无成果记录。</p>'; return; }
      el.innerHTML = years.map(function (y) {
        return '<div class="year-label">' + y + '</div>' + byYear[y].map(pubHTML).join('');
      }).join('');
    }

    if (chipsEl) {
      var types = [['all', '全部'], ['journal', '期刊'], ['conference', '会议']];
      chipsEl.innerHTML = types.map(function (t) {
        return '<button class="chip' + (t[0] === 'all' ? ' on' : '') + '" data-f="' + t[0] + '">' + t[1] + '</button>';
      }).join('');
      chipsEl.addEventListener('click', function (e) {
        var b = e.target.closest('.chip');
        if (!b) return;
        filter = b.getAttribute('data-f');
        Array.prototype.forEach.call(chipsEl.querySelectorAll('.chip'), function (c) {
          c.classList.toggle('on', c === b);
        });
        draw();
      });
    }
    draw();
  }

  /* ---------- Special Day ---------- */
  var SD = D.special_days || {};
  var TYPE_MAP = {};
  (SD.types || []).forEach(function (t) { TYPE_MAP[t.id] = t; });

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  /* "2026-10-31" + "10:00–12:00" → { start, end }，按北京时间
     - start：时间段里第一个时间；没写时间按当天 00:00
     - end：时间段里最后一个时间；只写了一个时间或没写，按当天 23:59（当天结束才算办完）
     - 结束早于开始视为跨夜（22:00–01:00 → 次日 01:00） */
  function spdWindow(it) {
    if (!it || !it.date) return null;
    var ds = String(it.date).trim().replace(/[\/.]/g, '-');
    var m = ds.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (!m) return null;
    var ymd = m[1] + '-' + pad2(+m[2]) + '-' + pad2(+m[3]);
    function at(hm) {
      var d = new Date(ymd + 'T' + hm + ':00+08:00');
      return isNaN(d.getTime()) ? null : d;
    }
    var hms = [];
    String(it.time || '').replace(/(\d{1,2})\s*[:：]\s*(\d{2})/g, function (all, h, mi) {
      hms.push(pad2(+h) + ':' + mi);
      return all;
    });
    var start = at(hms[0] || '00:00');
    if (!start) return null;
    var end = hms.length > 1 ? at(hms[hms.length - 1]) : at('23:59');
    if (!end) end = at('23:59');
    while (end.getTime() <= start.getTime()) end = new Date(end.getTime() + 86400000);
    return { start: start, end: end };
  }
  function toDate(it) { var w = spdWindow(it); return w ? w.start : null; }

  function cdParts(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function fmtCd(ms) {
    var p = cdParts(ms);
    return (p.d > 0 ? p.d + ' 天 ' : '') + pad2(p.h) + ':' + pad2(p.m) + ':' + pad2(p.s);
  }

  /* 下一次活动的结束时刻：到了就自动重排（倒计时归零不算结束，办完才算） */
  var SPD_NEXT_END = 0;

  /* 每秒刷新所有倒计时；顺便盯住「The Next」有没有办完，办完立刻归档 */
  function tickCountdowns() {
    var now = Date.now();
    Array.prototype.forEach.call(document.querySelectorAll('[data-cd]'), function (el) {
      var target = Number(el.getAttribute('data-cd'));
      if (!target) return;
      var endAt = Number(el.getAttribute('data-cd-end')) || 0;
      var live = !!endAt && now >= target && now < endAt;
      var host = el.parentNode;
      var liveEl = host && host.querySelector ? host.querySelector('.nh-live') : null;
      if (liveEl) {
        el.hidden = live;
        liveEl.hidden = !live;
      }
      if (live) return;
      var p = cdParts(target - now);
      var u = el.querySelectorAll('b');
      if (u.length === 4) {
        u[0].textContent = p.d;
        u[1].textContent = pad2(p.h);
        u[2].textContent = pad2(p.m);
        u[3].textContent = pad2(p.s);
      }
      el.classList.toggle('is-over', target - now <= 0);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-cd-text]'), function (el) {
      var target = Number(el.getAttribute('data-cd-text'));
      if (!target) return;
      var left = target - now;
      el.textContent = left > 0 ? '还有 ' + fmtCd(left) : '正在进行';
    });
    if (SPD_NEXT_END && now >= SPD_NEXT_END) {
      SPD_NEXT_END = 0;
      var host0 = q('#spd-root');
      if (host0) renderSpecialDays(host0);
    }
  }

  function spdName(it) {
    var tp = TYPE_MAP[it.type];
    return (tp && tp.name) || it.name || '';
  }
  function spdEn(it) {
    var tp = TYPE_MAP[it.type];
    return (tp && tp.en) || '';
  }
  function spdMeta(it) {
    var parts = [];
    if (it.date) parts.push(String(it.date).replace(/-/g, '.'));
    if (it.time) parts.push(it.time);
    if (it.place) parts.push(it.place);
    return parts.join(' · ');
  }

  function upCard(e) {
    var it = e.it;
    var tp = TYPE_MAP[it.type] || {};
    var photos = (it.photos || []).filter(Boolean);
    var bg = tp.image || photos[0] || '';
    var shots = photos.length ? photos.slice(0, 3) : (tp.image ? [tp.image] : []);
    var d = e.start || e.d;
    var endD = e.end || d;
    var live = Date.now() >= d.getTime() && Date.now() < endD.getTime();
    var hv = String(it.time || '').match(/\d{1,2}\s*[:：]\s*\d{2}/g) || [];
    var endLabel = hv.length > 1 ? hv[hv.length - 1].replace(/[：\s]/g, function (c) { return c === '：' ? ':' : ''; }) : '';
    var wk = '日一二三四五六'.charAt(d.getDay());
    var ico = {
      date: '<svg class="nh-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5.2" width="17" height="15.3" rx="2.6"/><path d="M3.5 9.6h17M8 3.2v4M16 3.2v4"/></svg>',
      time: '<svg class="nh-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.2 2"/></svg>',
      place: '<svg class="nh-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c4.3-4.1 6.6-7.4 6.6-10.1a6.6 6.6 0 1 0-13.2 0C5.4 13.6 7.7 16.9 12 21z"/><circle cx="12" cy="10.7" r="2.4"/></svg>'
    };
    var meta = '<li>' + ico.date + '<span>' + esc(String(it.date).replace(/-/g, '.')) + '　周' + wk + '</span></li>' +
      '<li>' + ico.time + '<span>' + (it.time ? esc(it.time) : '时间待定') + '</span></li>' +
      '<li>' + ico.place + '<span>' + (it.place ? esc(it.place) : '地点待定') + '</span></li>';

    return '<article class="next-hero">' +
      (bg ? '<div class="nh-bg" aria-hidden="true"><img src="' + esc(bg) + '" alt=""></div>' : '') +
      '<div class="nh-inner">' +
        '<div class="nh-main">' +
          '<p class="nh-kicker">The Next Special Day<span class="nh-dot">·</span>' + esc(e.year + ' ' + e.termName) + '</p>' +
          '<div class="nh-title"><h3>' + esc(spdName(it)) + '</h3>' +
            (spdEn(it) ? '<span class="nh-en">' + esc(spdEn(it)) + '</span>' : '') + '</div>' +
          '<p class="nh-theme">主题 · ' + (it.theme ? esc(it.theme) : '待定') + '</p>' +
          '<div class="cd" data-cd="' + d.getTime() + '" data-cd-end="' + endD.getTime() + '"' + (live ? ' hidden' : '') + '>' +
            '<div class="cd-u"><b>0</b><span>天</span></div>' +
            '<div class="cd-u"><b>00</b><span>时</span></div>' +
            '<div class="cd-u"><b>00</b><span>分</span></div>' +
            '<div class="cd-u"><b>00</b><span>秒</span></div>' +
          '</div>' +
          '<p class="nh-live"' + (live ? '' : ' hidden') + '><i aria-hidden="true"></i>正在进行' +
            (endLabel ? ' · ' + esc(endLabel) + ' 结束' : '') + '</p>' +
          '<ul class="nh-meta">' + meta + '</ul>' +
          (it.note ? '<p class="nh-note">准备 · ' + esc(it.note) + '</p>' : '') +
        '</div>' +
        (shots.length
          ? '<div class="nh-shots" data-c="' + shots.length + '">' + shots.map(function (p, i) {
              return '<a class="nh-shot" href="' + esc(p) + '" target="_blank" rel="noopener" aria-label="' + esc(spdName(it)) + ' 图片 ' + (i + 1) + '">' +
                '<img src="' + esc(p) + '" alt="' + esc(spdName(it)) + '" loading="lazy"></a>';
            }).join('') + '</div>'
          : '') +
      '</div></article>';
  }

  function nextRow(e) {
    var it = e.it;
    return '<div class="next-row">' +
      '<span class="nm">' + esc(spdName(it)) + (it.theme ? ' · ' + esc(it.theme) : '') + '</span>' +
      '<span class="tm" data-cd-text="' + e.d.getTime() + '">' + esc(String(it.date).replace(/-/g, '.')) + '</span>' +
      '</div>';
  }

  function pastCard(e) {
    var it = e.it;
    /* 多张照片 => 封面区自动轮播；单张 => 静态封面。不再渲染下方缩略图 */
    var photos = (it.photos || []).filter(Boolean).slice(0, 6);
    var n = photos.length;
    var cover;
    if (!n) {
      cover = '<div class="spd-cover is-empty"><span>现场照片待补充</span></div>';
    } else {
      cover = '<div class="spd-cover' + (n > 1 ? ' is-slide' : '') + '">' + photos.map(function (p) {
        return '<img src="' + esc(p) + '" alt="' + esc(spdName(it)) + '" loading="lazy">';
      }).join('') + '</div>';
    }
    return '<article class="spd">' + cover + '<div class="spd-body">' +
      '<div class="spd-top"><h3>' + esc(spdName(it)) + '</h3><span class="badge badge-done">已举办</span></div>' +
      (spdEn(it) ? '<p class="spd-en">' + esc(spdEn(it)) + '</p>' : '') +
      (it.theme ? '<p class="spd-theme">主题 · ' + esc(it.theme) + '</p>' : '') +
      '<p class="when">' + esc(String(it.date).replace(/-/g, '.') + (it.time ? '　' + it.time : '')) + '</p>' +
      (it.place ? '<p class="spd-place">' + esc(it.place) + '</p>' : '') +
      (it.note ? '<p class="note">' + esc(it.note) + '</p>' : '') +
      '</div></article>';
  }

  /* ---------- 已举办卡片的多图轮播 ---------- */
  var SPD_SLIDES = [];
  function initSlides(scope) {
    SPD_SLIDES.forEach(clearInterval);
    SPD_SLIDES = [];
    Array.prototype.forEach.call((scope || document).querySelectorAll('.spd-cover.is-slide'), function (cv) {
      var imgs = cv.querySelectorAll('img');
      if (imgs.length < 2) return;
      var i = 0;
      imgs[0].classList.add('is-on');
      SPD_SLIDES.push(setInterval(function () {
        imgs[i].classList.remove('is-on');
        i = (i + 1) % imgs.length;
        imgs[i].classList.add('is-on');
      }, 5000));
    });
  }

  function renderSpecialDays(root) {
    if (!root || !D.special_days) return;
    var data = D.special_days;
    /* 自动重排前先记住下拉的当前选择 */
    var syPrev = q('#spd-year'), stPrev = q('#spd-term');

    var introEl = q('#spd-intro');
    if (introEl && data.intro) introEl.textContent = data.intro;

    /* 01 六种类型 */
    var grid = q('#spd-types');
    if (grid) {
      grid.innerHTML = (data.types || []).map(function (t) {
        return '<article class="type-card">' +
          (t.image ? '<div class="type-media"><img src="' + esc(t.image) + '" alt="' + esc(t.name) + '" loading="lazy"></div>' : '') +
          '<div class="type-body">' +
            '<div class="type-head"><h3>' + esc(t.name) + '</h3><span class="type-en">' + esc(t.en || '') + '</span></div>' +
            '<p class="type-desc">' + esc(t.desc || '') + '</p>' +
            (t.note ? '<p class="type-note">' + esc(t.note) + '</p>' : '') +
          '</div></article>';
      }).join('');
    }
    var aboutEl = q('#spd-about');
    if (aboutEl && data.about) aboutEl.textContent = data.about;

    /* 只保留「有日期」的：已举办 + 即将举办，未定的不展示 */
    var evts = [];
    (data.years || []).forEach(function (y) {
      (y.terms || []).forEach(function (t) {
        (t.items || []).forEach(function (it) {
          var w = spdWindow(it);
          if (!w) return;
          evts.push({
            it: it, d: w.start, start: w.start, end: w.end, year: y.year, termName: t.name,
            key: y.year + '-' + t.id, total: (t.items || []).length
          });
        });
      });
    });
    var now = Date.now();
    /* 分区看「结束时刻」：正在进行中的仍算即将举办，办完才掉进已举办 */
    var up = evts.filter(function (e) { return e.end.getTime() > now; })
                 .sort(function (a, b) { return a.start - b.start; });
    var past = evts.filter(function (e) { return e.end.getTime() <= now; })
                   .sort(function (a, b) { return b.end - a.end; });

    /* 02 The Next Special Day */
    var nextEl = q('#spd-next');
    if (nextEl) {
      if (!up.length) {
        nextEl.innerHTML = '<div class="next-empty">' +
          '<p class="ne-tag">TBD</p>' +
          '<h3>下一次的日期还在商量</h3>' +
          '<p>日期定下来之后，这里会出现按秒走的倒计时、地点和准备清单。</p></div>';
      } else {
        nextEl.innerHTML = upCard(up[0]) +
          (up.length > 1 ? '<div class="next-list">' + up.slice(1).map(nextRow).join('') + '</div>' : '');
      }
    }
    /* 记住下一次什么时候办完，到点自动重排（页面一直开着也会归档） */
    SPD_NEXT_END = up.length ? up[0].end.getTime() : 0;

    /* 03 已举办：按学年 / 学期下拉查看 */
    var pastEl = q('#spd-past');
    var selYear = q('#spd-year');
    var selTerm = q('#spd-term');
    var picker = q('#spd-picker');
    if (!pastEl) return;

    if (!past.length) {
      if (picker) picker.hidden = true;
      pastEl.innerHTML = '<p class="empty">还没有举办记录。</p>';
    } else {
      var groups = [], seen = {};
      past.forEach(function (e) {
        if (!seen[e.key]) {
          seen[e.key] = { key: e.key, year: e.year, term: e.termName, items: [], total: e.total, last: e.end };
          groups.push(seen[e.key]);
        }
        seen[e.key].items.push(e);
      });
      groups.sort(function (a, b) { return b.last - a.last; });

      /* 下拉：学年 → 学期 */
      var years = [];
      groups.forEach(function (g) { if (years.indexOf(g.year) < 0) years.push(g.year); });
      years.sort(function (a, b) { return b - a; });

      function termsOf(y) {
        return groups.filter(function (g) { return String(g.year) === String(y); })
          .map(function (g) { return { id: g.key.split('-').slice(1).join('-'), name: g.term, key: g.key }; });
      }

      function drawPast() {
        var key = selYear.value + '-' + selTerm.value;
        var g = groups.filter(function (x) { return x.key === key; })[0] || groups[0];
        pastEl.innerHTML = '<div class="term-block" id="term-' + esc(g.key) + '">' +
          '<div class="term-head"><h3>' + esc(g.year + ' · ' + g.term) + '</h3>' +
          '<span>已举办 ' + g.items.length + ' / ' + g.total + ' 次</span></div>' +
          '<div class="spd-grid">' + g.items.map(pastCard).join('') + '</div></div>';
        initSlides(pastEl);
      }

      function fillTerms(y, want) {
        var list = termsOf(y);
        selTerm.innerHTML = list.map(function (t) {
          return '<option value="' + esc(t.id) + '">' + esc(t.name) + '</option>';
        }).join('');
        if (want && list.some(function (t) { return t.id === want; })) selTerm.value = want;
      }

      if (picker) picker.hidden = false;
      if (selYear && selTerm) {
        var hash = (location.hash || '').replace('#term-', '');
        var hYear = hash ? hash.split('-')[0] : '';
        var hTerm = hash ? hash.split('-').slice(1).join('-') : '';

        selYear.innerHTML = years.map(function (y) {
          return '<option value="' + y + '">' + y + ' 学年</option>';
        }).join('');

        /* 要是这次是「办完自动重排」，把用户正在看的学年 / 学期留着 */
        var keepYear = '', keepTerm = '';
        if (syPrev && syPrev.value) { keepYear = syPrev.value; keepTerm = stPrev ? stPrev.value : ''; }

        var startYear = keepYear && years.some(function (y) { return String(y) === keepYear; })
          ? keepYear
          : (years.indexOf(Number(hYear)) >= 0 ? hYear : String(years[0]));
        var startTerm = keepYear ? keepTerm : (hTerm || null);
        selYear.value = startYear;
        fillTerms(startYear, startTerm);
        if (startTerm && selTerm.value !== startTerm) {
          /* 该学期没有已举办记录：退回最近一个有记录的学期 */
          fillTerms(startYear, null);
        }

        selYear.addEventListener('change', function () { fillTerms(selYear.value, null); drawPast(); });
        selTerm.addEventListener('change', drawPast);
        drawPast();

        if (hash) {
          var sec = q('#past-sec');
          if (sec) setTimeout(function () { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
        }
      } else {
        pastEl.innerHTML = groups.map(function (g) {
          return '<div class="term-block">' +
            '<div class="term-head"><h3>' + esc(g.year + ' · ' + g.term) + '</h3>' +
            '<span>已举办 ' + g.items.length + ' / ' + g.total + ' 次</span></div>' +
            '<div class="spd-grid">' + g.items.map(pastCard).join('') + '</div></div>';
        }).join('');
        initSlides(pastEl);
      }
    }

    tickCountdowns();
    if (window.__spdTimer) clearInterval(window.__spdTimer);
    window.__spdTimer = setInterval(tickCountdowns, 1000);
  }

  /* ---------- 首屏导航（深色大图时透明融入） ---------- */
  function initHeroNav() {
    var nav = document.querySelector('.nav');
    var hero = document.querySelector('.hero');
    if (!nav || !hero) return;
    if (!hero.classList.contains('on-dark')) return;
    document.body.classList.add('has-hero');
    var root = document.documentElement;
    function measure() { root.style.setProperty('--nav-h', nav.offsetHeight + 'px'); }
    function update() { nav.classList.toggle('is-top', window.scrollY < 8); }
    measure(); update();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
  }

  /* ---------- 首屏背景 ---------- */
  function applyHero() {
    var host = document.querySelector('.hero');
    var cfg = D.site && D.site.hero;
    if (!host || !cfg) return;
    var cls = 'hero-bg ' + (cfg.scrim || 'scrim-dark');
    var bg = host.querySelector('.hero-bg');
    if (!bg) {
      bg = document.createElement('div');
      bg.className = cls;
      host.insertBefore(bg, host.firstChild);
    } else {
      bg.className = cls;
    }
    var img = bg.querySelector('img');
    if (!cfg.image) {
      if (img) img.parentNode.removeChild(img);
    } else if (!img || img.getAttribute('src') !== cfg.image) {
      if (img) img.parentNode.removeChild(img);
      img = document.createElement('img');
      img.src = cfg.image;
      img.alt = '';
      img.setAttribute('fetchpriority', 'high');
      img.setAttribute('decoding', 'async');
      bg.appendChild(img);
    }
    host.classList.toggle('on-dark', cfg.ink === 'light');
  }

  /* ---------- 站点信息注入 ---------- */
  function hydrate() {
    if (!D.site) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-site]'), function (el) {
      var k = el.getAttribute('data-site');
      if (D.site[k] != null) {
        /* 保留行内图标等子元素，只替换文本节点 */
        var tn = null;
        for (var i = 0; i < el.childNodes.length; i++) {
          var nd = el.childNodes[i];
          if (nd.nodeType === 3 && nd.nodeValue.trim()) { tn = nd; break; }
        }
        if (tn) tn.nodeValue = D.site[k];
        else el.textContent = D.site[k];
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-site-href]'), function (el) {
      var k = el.getAttribute('data-site-href');
      if (D.site[k]) el.setAttribute('href', (k === 'email' ? 'mailto:' : '') + D.site[k]);
    });
    var y = q('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
  }

  function renderAll() {
    renderNews(q('#news-list'), 6);
    renderResearch(q('#research-home'), true);
    renderResearch(q('#research-about'), false);
    renderSelected(q('#selected-pubs'), 4);
    renderMembers(q('#members-root'));
    renderPubs(q('#pubs-root'), q('#pub-filters'));
    renderSpecialDays(q('#spd-root'));
    if (typeof window.ML_page === 'function') window.ML_page();
  }

  document.addEventListener('DOMContentLoaded', function () {
    D = window.ML_DATA || {};
    bindTheme();
    initNav();
    applyHero();
    initHeroNav();
    hydrate();
    renderAll();

    /* 数据文件再取一次最新版本（data-loader.js），拿到后重绘一次，
       避开 GitHub Pages 的 10 分钟缓存 —— 后台改完刷新即可看到 */
    var fresh = window.ML_REFRESH || Promise.resolve(false);
    fresh.then(function (ok) {
      if (!ok) return;
      D = window.ML_DATA || D;
      initNav();
      applyHero();
      hydrate();
      renderAll();
    });
  });
})();
