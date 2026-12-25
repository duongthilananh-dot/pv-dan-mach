/* Trang học viên: luyện tập, phỏng vấn thử, kiểm tra theo mã đề */
(function () {
  const { esc, mmss, checkPin } = COMMON;
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const KEY = 'dk_interview_v1';

  /* ---------- Lưu tiến độ ---------- */
  function load() {
    try { return Object.assign({ profile: {}, done: {}, fav: {}, ans: {}, vLearn: {}, vFav: {}, sessions: 0, mocks: [], tests: [], hw: {}, b68: {}, sets: {}, cur: 1 }, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { return { profile: {}, done: {}, fav: {}, ans: {}, vLearn: {}, vFav: {}, sessions: 0, mocks: [], tests: [], hw: {}, b68: {}, sets: {}, cur: 1 }; }
  }
  let S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }


  /* ---------- Báo hoạt động cho cô (Google Sheet) ---------- */
  function stats() {
    return { done: Object.keys(S.done).length, b68: Object.keys(S.b68 || {}).length, vocab: Object.keys(S.vLearn).length, mocks: S.mocks.length, hw: Object.keys(S.hw || {}).filter(k => k.startsWith('s-')).length };
  }
  function track(ev, detail) {
    if (!CONFIG.SHEET_URL) return;
    try {
      const st = stats();
      fetch(CONFIG.SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({ type: 'activity', name: S.profile.fullName || '(chưa điền tên)', group: S.profile.group || '', ev, detail: detail || '' }, st)) });
    } catch (e) { }
  }
  let doneBuf = 0, doneTimer = null;
  function trackDone() { doneBuf++; clearTimeout(doneTimer); doneTimer = setTimeout(() => { track('Luyện câu hỏi', 'Thêm ' + doneBuf + ' câu'); doneBuf = 0; }, 60000); }
  addEventListener('pagehide', () => { if (doneBuf) { track('Luyện câu hỏi', 'Thêm ' + doneBuf + ' câu'); doneBuf = 0; } });

  /* ---------- Hồ sơ cá nhân → điền vào câu trả lời mẫu ---------- */
  const FIELDS = [
    ['fullName', 'Họ tên (như hộ chiếu)', 'Nguyen Van An'], ['surname', 'Họ (surname)', 'Nguyen'], ['surnameSpell', 'Đánh vần họ', 'N-G-U-Y-E-N'],
    ['dob', 'Ngày sinh (tiếng Anh)', 'the 5th of May, 2003'], ['age', 'Tuổi', '23'], ['hometown', 'Quê quán', 'Thai Nguyen Province'],
    ['address', 'Nơi ở hiện tại', 'Phan Dinh Phung Ward, Thai Nguyen'], ['familySize', 'Số người trong gia đình', 'four'],
    ['familyAnimals', 'Gia đình nuôi con gì (tiếng Anh)', 'pigs and chickens'], ['familyAnimalsVi', 'Gia đình nuôi con gì (tiếng Việt)', 'lợn và gà'],
    ['school', 'Tên trường (đúng giấy xác nhận tiếng Anh)', 'Thai Nguyen College of Economics and Technology'],
    ['schoolType', 'Hệ đào tạo', '', ['college|Cao đẳng (college)', 'intermediate vocational school|Trung cấp (intermediate vocational school)']],
    ['schoolProvince', 'Tỉnh của trường', 'Thai Nguyen Province'], ['schoolAddress', 'Địa chỉ trường', ''], ['principal', 'Hiệu trưởng', ''],
    ['startDate', 'Ngày nhập học', 'September 2025'], ['endDate', 'Thời hạn hoàn thành', 'August 2028'],
    ['subjectsTotal', 'Tổng số môn', '19'], ['credits', 'Tổng tín chỉ', '43'], ['subjectsDone', 'Số môn đã học xong', '9'],
    ['studentId', 'Mã sinh viên', ''], ['classSize', 'Sĩ số lớp', '40'], ['teachers', 'Tên vài giáo viên', ''], ['classmates', 'Tên vài bạn cùng lớp', ''],
    ['studyHours', 'Giờ học mỗi tuần', '30'], ['exampleSubject', 'Một môn đã thi', 'Veterinary Law'], ['bestSubject', 'Môn điểm cao nhất', ''], ['bestScore', 'Điểm môn đó', ''],
    ['lastSubject', 'Môn gần nhất', ''], ['lastSubjectDate', 'Tháng kết thúc môn gần nhất', ''],
    ['degree', 'Bằng cấp đã có', '', ['hs|Chỉ có bằng THPT', 'vb2|Đã có bằng khác (bảng điểm có môn chuyển điểm/miễn)']], ['firstDegree', 'Ngành của bằng đã có', ''],
    ['englishCert', 'Chứng chỉ tiếng Anh đã nộp', 'A2'],
    ['farmType', 'Loại trang trại', '', ['pig|Trại lợn', 'dairy|Trại bò sữa', 'poultry|Trại gia cầm']],
    ['farmName', 'Tên trang trại', ''], ['farmAddress', 'Địa chỉ trang trại', ''], ['owner', 'Chủ trang trại (employer)', ''],
    ['hoursWeek', 'Giờ làm mỗi tuần (theo hợp đồng)', ''], ['daysWeek', 'Số ngày làm mỗi tuần', ''], ['daysOff', 'Số ngày nghỉ mỗi tuần', ''],
    ['salary1', 'Lương 6 tháng đầu (DKK/tháng)', ''], ['salary2', 'Lương sau 6 tháng (DKK/tháng)', ''], ['duration', 'Số tháng thực tập', '18'],
    ['pay', 'Ai trả phí hồ sơ, vé', '', ['self|Em tự trả', 'family|Gia đình em trả']]
  ];
  const LABEL = Object.fromEntries(FIELDS.map(f => [f[0], f[1]]));
  function derived(p) {
    const d = Object.assign({}, p);
    d.schoolType = p.schoolType || 'college';
    d.schoolTypeVi = d.schoolType === 'college' ? 'cao đẳng' : 'trung cấp';
    const ft = { pig: ['pig', 'trại lợn', 'pigs', 'lợn'], dairy: ['dairy', 'bò sữa', 'cows', 'bò'], poultry: ['poultry', 'gia cầm', 'chickens', 'gà'] }[p.farmType || ''];
    if (ft) { d.farmType = ft[0]; d.farmTypeVi = ft[1]; d.animals = ft[2]; d.animalsVi = ft[3]; } else { d.farmType = ''; }
    if (p.degree === 'vb2') {
      d.degreeAnswer = 'Yes. I have a degree in ' + (p.firstDegree || '{firstDegree}') + '. Now I am studying Veterinary Medicine.';
      d.degreeAnswerVi = 'Có ạ. Em đã có bằng ngành ' + (p.firstDegree || '…') + '. Hiện em đang học ngành Thú y.';
    } else if (p.degree === 'hs') {
      d.degreeAnswer = 'No. I only have a high school diploma. This is my first program.';
      d.degreeAnswerVi = 'Chưa ạ. Em mới có bằng tốt nghiệp THPT. Đây là chương trình đầu tiên của em.';
    }
    if (p.pay === 'self') { d.payAnswer = 'I paid for my application and travel myself. CAP-EDU helped me with the documents.'; d.payAnswerVi = 'Em tự trả phí hồ sơ và vé. CAP-EDU hỗ trợ em làm giấy tờ.'; }
    if (p.pay === 'family') { d.payAnswer = 'My family paid for my application and travel. CAP-EDU helped me with the documents.'; d.payAnswerVi = 'Gia đình trả phí hồ sơ và vé cho em. CAP-EDU hỗ trợ em làm giấy tờ.'; }
    return d;
  }
  const EXTRA = { schoolTypeVi: 'hệ đào tạo', farmTypeVi: 'loại trại', animals: 'vật nuôi', animalsVi: 'vật nuôi', degreeAnswer: 'chọn "Bằng cấp đã có" trong Hồ sơ', degreeAnswerVi: 'chọn "Bằng cấp đã có" trong Hồ sơ', payAnswer: 'chọn "Ai trả phí" trong Hồ sơ', payAnswerVi: 'chọn "Ai trả phí" trong Hồ sơ' };
  function fill(t, html) {
    const d = derived(S.profile);
    let out = String(t), n = 0;
    for (let k = 0; k < 2; k++) out = out.replace(/\{(\w+)\}/g, (m, key) => {
      const v = d[key];
      if (v) return html ? '\u0001' + v + '\u0002' : v;
      n++;
      return '\u0003' + (LABEL[key] || EXTRA[key] || key) + '\u0004';
    });
    if (!html) return out.replace(/[\u0001\u0002]/g, '').replace(/\u0003/g, '[').replace(/\u0004/g, ']');
    return esc(out).replace(/\u0001/g, '<b>').replace(/\u0002/g, '</b>').replace(/\u0003/g, '<span class="ph">[').replace(/\u0004/g, ']</span>');
  }

  /* ---------- Dữ liệu ---------- */
  const Q = window.QUESTIONS, MODS = window.MODULES;
  const byId = Object.fromEntries(Q.map(q => [q.id, q]));
  const modQ = m => Q.filter(q => q.m === m);
  const doneCount = arr => arr.filter(q => S.done[q.id]).length;
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

  /* ---------- Điều hướng ---------- */
  let cleanup = null;
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    AUDIO.stopSpeak();
    if (window.dkAuthGuard && !window.dkAuthGuard()) return;
    const h = (location.hash || '#home').slice(1);
    const [page, arg] = h.split('-');
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + page || (page === 'm' && a.getAttribute('href') === '#modules') || (page === 'q' && a.getAttribute('href') === '#modules') || (page === 'test' && a.getAttribute('href') === '#mock') || (page === 'practice' && a.getAttribute('href') === '#mock')));
    const P = { home, course, bank: () => bank(arg), set: () => arg ? setView(arg) : setsHome(), modules, m: () => moduleView(+arg), q: () => qView(+arg), mock, practice, test, vocab, grammar, profile, report }[page] || home;
    P();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
  addEventListener('hashchange', route);

  /* ---------- Trang chủ ---------- */
  function home() {
    const d = Object.keys(S.done).length, p = pct(d, Q.length);
    const next = Q.find(q => !S.done[q.id]);
    app.innerHTML = `
    ${sessionBanner()}
    <section class="hero">
      <img class="hlogo" src="logo.png" alt="">
      <div>
        <span class="badge"><img src="logo.png" alt="">CAP-EDU · Giáo viên: Ms. Lan Anh</span>
        <h1>Luyện phỏng vấn thực tập Đan Mạch</h1>
        <p class="lead">Ngân hàng ${Q.length} câu hỏi + 68 câu về trường – học online – thi cử cho sinh viên thú y, trình độ A2. Lộ trình 4 buổi có bài ôn và BTVN từng buổi, câu trả lời mẫu theo hồ sơ của em, nghe đọc câu hỏi, ghi âm câu trả lời, phỏng vấn thử có đồng hồ.</p>
        <div class="row"><a class="btn n" href="#course">Bài học & BTVN của em</a><a class="btn" href="#mock" style="background:#fff">Phỏng vấn thử / Kiểm tra</a></div>
      </div>
      <div class="ring" style="--p:${p}%"><div><span><b>${p}%</b><small>${d}/${Q.length} câu đã luyện</small></span></div></div>
    </section>
    <section class="teacher">
      <div class="tav"><span>LA</span><img src="teacher.jpg" alt="Ms. Lan Anh" onerror="this.remove()"></div>
      <div class="tinfo">
        <span class="tkick">Giáo viên phụ trách khóa học</span>
        <h2 class="tname">Ms. Lan Anh</h2>
        <p class="tfull">Dương Thị Lan Anh</p>
        <p class="trole">Giáo viên ôn phỏng vấn Đại sứ quán Đan Mạch · Chuyên sâu KET/PET Cambridge</p>
        <div class="tchips"><span>Khóa luyện phỏng vấn 4 buổi</span><span>Chữa từng câu, từng từ</span><span>Đề thi thử sát thực tế</span><span>Đồng hành đến ngày phỏng vấn</span></div>
        <p class="tquote">“Trả lời ngắn, đúng sự thật, khớp hồ sơ – tự tin nhìn camera. Cô đồng hành cùng các em đến ngày phỏng vấn.”</p>
      </div>
    </section>
    ${S.profile.fullName ? '' : `<div class="warn"><b>Bước 1:</b> vào <a href="#profile">Hồ sơ của em</a> điền tên trường, hợp đồng, bảng điểm. Câu trả lời mẫu sẽ tự điền đúng thông tin của em.</div>`}
    <div class="stats">
      <div class="stat"><b>${Q.length}</b>câu hỏi</div>
      <div class="stat"><b>${d}</b>câu đã luyện</div>
      <div class="stat"><b>${Object.keys(S.vLearn).length}</b>từ vựng đã thuộc</div>
      <div class="stat"><b>${S.mocks.length + S.tests.length}</b>lần phỏng vấn thử</div>
    </div>
    <div class="note"><b>Gợi ý hôm nay:</b> luyện 10 câu ${next ? `bắt đầu từ <a href="#q-${next.id}">câu ${next.id}: ${esc(next.en)}</a>` : 'bất kỳ'} · học 10 từ vựng · làm 1 lượt phỏng vấn thử 12 câu.</div>
    <h2>8 chủ đề luyện tập</h2>
    <div class="grid">${MODS.map(m => { const a = modQ(m.id); return `<a class="card" href="#m-${m.id}"><span class="n">CHỦ ĐỀ ${m.id}</span><h3>${esc(m.vi)}</h3><small>${esc(m.en)} · ${a.length} câu</small><div class="bar"><i style="width:${pct(doneCount(a), a.length)}%"></i></div></a>`; }).join('')}</div>`;
  }

  /* ---------- Lộ trình 4 buổi (không ghi ngày – dùng cho mọi khóa) ---------- */
  const C = window.COURSE;
  const curN = () => Math.min(Math.max(+S.cur || 1, 1), C.sessions.length);
  function hwKey(n, i) { return 's-' + n + '-' + i; }
  function hwDone(s) { return s.hw.filter((_, i) => S.hw[hwKey(s.n, i)]).length; }
  function sessionBanner() {
    const s = C.sessions[curN() - 1], k = hwDone(s);
    return `<a class="sbanner" href="#course">
      <span class="sb-n">BUỔI ${s.n}</span>
      <span class="sb-t"><small>${esc(S.profile.group || 'Buổi em đang học')} · ${esc(C.dueRule)}</small><b>${esc(s.title)}</b><span class="bar"><i style="width:${pct(k, s.hw.length)}%"></i></span><small>BTVN đã làm ${k}/${s.hw.length} · bấm để xem bài ôn và bài tập</small></span>
      <span class="pill due">${k === s.hw.length ? 'Đã xong BTVN ✓' : 'Còn ' + (s.hw.length - k) + ' việc'}</span></a>`;
  }
  function course() {
    const cur = curN();
    app.innerHTML = `<h1>Lộ trình 4 buổi ôn phỏng vấn</h1>
      <p class="lead">${esc(C.time)} · ${esc(C.dueRule)}</p>
      <div class="form" style="max-width:760px">
        <div><label for="cname">Họ tên của em</label><input id="cname" value="${esc(S.profile.fullName || '')}" placeholder="Ví dụ: Nguyen Van An" autocomplete="name"></div>
        <div><label for="cgroup">Nhóm / khóa của em</label><input id="cgroup" value="${esc(S.profile.group || '')}" placeholder="Ví dụ: Nhóm 2 – tháng 12"></div>
      </div>
      <h3 style="margin-top:16px">Em vừa học xong buổi nào?</h3>
      <div class="tabs">${C.sessions.map(s => `<button data-cur="${s.n}" class="${s.n === cur ? 'on' : ''}">Buổi ${s.n}</button>`).join('')}</div>
      <div class="warn">${esc(C.rules)}</div>
      <div class="steps"><span>① Đọc trước buổi</span><span>② Học trên Zoom</span><span>③ Ôn lại trên web</span><span>④ Làm BTVN, tích ✓</span><span>⑤ Nộp cô đúng hạn</span></div>
      ${C.sessions.map(s => {
        const k = hwDone(s), st = s.n < cur ? 'Đã học' : s.n === cur ? 'Buổi em đang ôn' : 'Sắp tới';
        return `<section class="sess ${s.n === cur ? 'now' : ''}" id="b${s.n}">
        <div class="sess-h"><span class="sb-n">BUỔI ${s.n}</span><div><h2>${esc(s.title)}</h2>
          <div class="row"><span class="pill ${s.n === cur ? 'hot' : ''}">${st}</span><span class="pill trap">Hạn nộp: ${esc(s.n < C.sessions.length ? C.dueShort : C.lastDue)}</span><span class="pill">${k}/${s.hw.length} việc BTVN</span></div></div></div>
        <p><b>Mục tiêu:</b> ${esc(s.goal)}</p>
        <div class="sgrid">
          <div class="scol"><h3>① Trước buổi học</h3><ul>${s.before.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <div class="scol"><h3>③ Ôn lại trên web sau buổi</h3><div class="links">${s.web.map(w => `<a href="${w[0]}">${esc(w[1])} <span aria-hidden="true">→</span></a>`).join('')}</div></div>
        </div>
        <div class="hwbox"><div class="row" style="justify-content:space-between"><h3 style="margin:0">④ Bài tập về nhà Buổi ${s.n}</h3><b>${k}/${s.hw.length} việc</b></div>
          <div class="bar"><i style="width:${pct(k, s.hw.length)}%"></i></div>
          ${s.hw.map((h, j) => `<label class="hw"><input type="checkbox" data-hw="${hwKey(s.n, j)}" ${S.hw[hwKey(s.n, j)] ? 'checked' : ''}><span><b>${j + 1}.</b> ${esc(h)}</span></label>`).join('')}
          <div class="note" style="margin-bottom:0"><b>⑤ Nộp cho cô:</b> ${esc(s.submit)} <b>Hạn: ${esc(s.n < C.sessions.length ? C.dueShort : C.lastDue)}.</b></div></div>
      </section>`; }).join('')}`;
    $('#cname').onchange = e => { S.profile.fullName = e.target.value.trim(); save(); track('Điền tên', ''); };
    $('#cgroup').onchange = e => { S.profile.group = e.target.value.trim(); save(); track('Điền nhóm', S.profile.group); };
    app.querySelectorAll('[data-cur]').forEach(b => b.onclick = () => { S.cur = +b.dataset.cur; save(); track('Chọn buổi', 'Buổi ' + S.cur); course(); });
    app.querySelectorAll('[data-hw]').forEach(c => c.onchange = () => {
      c.checked ? S.hw[c.dataset.hw] = 1 : delete S.hw[c.dataset.hw]; save();
      const n = +c.dataset.hw.split('-')[1], s = C.sessions[n - 1], k = hwDone(s);
      if (c.checked) track('Tích BTVN', 'Buổi ' + n + ' – việc ' + (+c.dataset.hw.split('-')[2] + 1));
      const sec = c.closest('.sess');
      sec.querySelector('.hwbox .bar i').style.width = pct(k, s.hw.length) + '%';
      sec.querySelector('.hwbox > .row b').textContent = k + '/' + s.hw.length + ' việc';
    });
    const el = document.getElementById('b' + cur); if (el && cur > 1) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
  }

  /* ---------- 68 câu trường, học online, thi cử ---------- */
  let bFilter = 'all';
  function bank(sec) {
    const SEC = window.BANK68_SECTIONS, B = window.BANK68;
    sec = SEC[sec] ? sec : 'all';
    const list = B.filter(q => (sec === 'all' || q.s === sec) && (bFilter === 'all' || (bFilter === 'h' && q.h) || (bFilter === 'b' && q.b)));
    const done = B.filter(q => S.b68[q.n]).length;
    app.innerHTML = `<h1>68 câu về trường, học online & thi cử</h1>
      <p class="lead">Tổng hợp từ đề phỏng vấn thật. Đã luyện ${done}/68 câu.</p>
      <div class="note"><b>★ HAY HỎI</b> = nhiều bạn đã bị hỏi · <b>BẪY</b> = câu nhiều bạn trả lời sai, dễ bị giải trình. Mọi câu trả lời phải khớp giấy xác nhận sinh viên, bảng điểm và khớp với các bạn cùng lớp. Bấm vào câu để nghe, ghi âm và viết câu trả lời.</div>
      <div class="tabs"><a class="tabb ${sec === 'all' ? 'on' : ''}" href="#bank">Tất cả</a>${Object.keys(SEC).map(k => `<a class="tabb ${sec === k ? 'on' : ''}" href="#bank-${k}">${k}. ${esc(SEC[k])}</a>`).join('')}</div>
      <div class="tabs"><button data-f="all" class="${bFilter === 'all' ? 'on' : ''}">Mọi câu</button><button data-f="h" class="${bFilter === 'h' ? 'on' : ''}">★ Hay hỏi</button><button data-f="b" class="${bFilter === 'b' ? 'on' : ''}">Bẫy</button></div>
      <div class="list">${list.map(q => `<details class="b68" data-n="${q.n}"><summary><span class="num">${q.n}</span><span>${esc(q.en)}<small>${esc(q.vi)}</small></span><span class="tags">${q.h ? '<span class="pill hot">★ HAY HỎI</span>' : ''}${q.b ? '<span class="pill trap">BẪY</span>' : ''}${S.b68[q.n] ? '<span class="pill ok">✓</span>' : ''}</span></summary>
        <div class="b68body">${q.t ? `<div class="warn" style="margin-top:0"><b>Lưu ý:</b> ${esc(q.t)}</div>` : ''}
        <div class="row"><button class="btn s n" data-say="${esc(q.en)}">🔊 Nghe câu hỏi</button><button class="btn s" data-slow="${esc(q.en)}">🐢 Nghe chậm</button></div>
        <div class="rec" data-recn="${q.n}"></div>
        <textarea data-b68a="${q.n}" placeholder="Viết câu trả lời thật của em (khớp giấy tờ)…">${esc(S.ans['b' + q.n] || '')}</textarea>
        <p><button class="btn s p" data-ok="${q.n}">${S.b68[q.n] ? '✓ Đã luyện' : 'Đánh dấu đã luyện'}</button></p></div></details>`).join('') || '<p>Không có câu nào.</p>'}</div>
      <div class="note">Cách luyện: mỗi ngày bốc ngẫu nhiên 10 câu, nhờ người thân hỏi, trả lời không nhìn giấy, mở camera. Câu nào chưa trả lời được → ghi lại, hỏi cô trong buổi học.</div>`;
    app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { bFilter = b.dataset.f; bank(sec); });
    app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => AUDIO.speak(b.dataset.say, 0.9));
    app.querySelectorAll('[data-slow]').forEach(b => b.onclick = () => AUDIO.speak(b.dataset.slow, 0.65));
    app.querySelectorAll('[data-b68a]').forEach(t => t.oninput = () => { S.ans['b' + t.dataset.b68a] = t.value; save(); });
    app.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => { if (!S.b68[b.dataset.ok]) trackDone(); S.b68[b.dataset.ok] = 1; save(); b.textContent = '✓ Đã luyện'; });
    const recs = [];
    app.querySelectorAll('details.b68').forEach(d => d.addEventListener('toggle', () => { const box = d.querySelector('[data-recn]'); if (d.open && !box.dataset.ready) { box.dataset.ready = 1; box.dataset.name = '68cau_' + d.dataset.n; box.dataset.label = '68 câu – câu ' + d.dataset.n + ': ' + (BANK68.find(x => String(x.n) === d.dataset.n) || {}).en; const r = recorderUI(box); if (r) recs.push(r); } }));
    cleanup = () => recs.forEach(r => r.stop());
  }

  /* ---------- Bộ câu hỏi theo BTVN (File 43 · 22 · 68 · 70 câu) ---------- */
  const escB = x => esc(x).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
  const setDone = st => st.items.filter((_, i) => S.sets[st.k + ':' + i]).length;
  function setsHome() {
    const L = window.SETS || [];
    app.innerHTML = `<h1>Bộ câu hỏi BTVN</h1><p class="lead">Đúng các file trong ảnh BTVN. Mỗi câu: nghe câu hỏi, tự trả lời, ghi âm, 📤 Gửi cô, rồi mới xem câu trả lời mẫu.</p>
    <div class="grid">${L.map(st => `<a class="card" href="#set-${st.k}"><span class="n">BTVN · SỐ ${esc(st.no)}</span><h3>${esc(st.title)}</h3><small>${esc(st.sub)} · ${setDone(st)}/${st.items.length} câu đã luyện</small><div class="bar"><i style="width:${pct(setDone(st), st.items.length)}%"></i></div></a>`).join('')}</div>
    <div class="note">Câu trả lời mẫu có chỗ "……": em điền <b>số liệu thật</b> của em (điểm, ngày bắt đầu – kết thúc từng môn, số môn đã học / còn lại, tên 10 môn còn lại) vào ô viết câu trả lời.</div>`;
  }
  function setView(k) {
    const st = (window.SETS || []).find(x => x.k === k);
    if (!st) return setsHome();
    let last = '';
    app.innerHTML = `<p><a href="#set">← Bộ câu hỏi BTVN</a></p><h1>${esc(st.title)}</h1><p class="lead">${esc(st.sub)} · Đã luyện ${setDone(st)}/${st.items.length} câu</p>
      <div class="note">Bấm vào câu → <b>🔊 Nghe</b> → tự trả lời to, <b>● Ghi âm</b> → <b>📤 Gửi cô</b> → bấm <b>👁 Xem mẫu</b> để so sánh. Không nhìn giấy, nhìn camera.</div>
      <div class="list">${st.items.map((q, i) => { let head = ''; if (q.g && q.g !== last) { last = q.g; head = `<h2>${esc(q.g)}</h2>`; } const id = st.k + ':' + i;
        return head + `<details class="b68" data-i="${i}"><summary><span class="num">${i + 1}</span><span>${esc(q.q)}${q.qv ? `<small>${esc(q.qv)}</small>` : ''}</span><span class="tags">${S.sets[id] ? '<span class="pill ok">✓</span>' : ''}</span></summary>
        <div class="b68body"><div class="row"><button class="btn s n" data-say="${esc(q.q)}">🔊 Nghe câu hỏi</button><button class="btn s" data-slow="${esc(q.q)}">🐢 Nghe chậm</button><button class="btn s" data-show="${i}">👁 Xem mẫu</button></div>
        <div class="rec" data-reci="${i}"></div>
        <div class="model hide" data-model="${i}"><p><b>${escB(q.en)}</b></p><p style="color:#4a5068">${escB(q.vi)}</p>${q.t ? `<div class="warn"><b>Lưu ý:</b> ${escB(q.t)}</div>` : ''}</div>
        <textarea data-sa="${i}" placeholder="Viết câu trả lời thật của em, điền số liệu thật…">${esc(S.ans['s' + id] || '')}</textarea>
        <p><button class="btn s p" data-sok="${i}">${S.sets[id] ? '✓ Đã luyện' : 'Đánh dấu đã luyện'}</button></p></div></details>`; }).join('')}</div>`;
    app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => AUDIO.speak(b.dataset.say, 0.9));
    app.querySelectorAll('[data-slow]').forEach(b => b.onclick = () => AUDIO.speak(b.dataset.slow, 0.65));
    app.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { const m = app.querySelector(`[data-model="${b.dataset.show}"]`); m.classList.toggle('hide'); b.textContent = m.classList.contains('hide') ? '👁 Xem mẫu' : '🙈 Ẩn mẫu'; });
    app.querySelectorAll('[data-sa]').forEach(t => t.oninput = () => { S.ans['s' + st.k + ':' + t.dataset.sa] = t.value; save(); });
    app.querySelectorAll('[data-sok]').forEach(b => b.onclick = () => { const id = st.k + ':' + b.dataset.sok; if (!S.sets[id]) trackDone(); S.sets[id] = 1; save(); b.textContent = '✓ Đã luyện'; });
    const recs = [];
    app.querySelectorAll('details.b68').forEach(d => d.addEventListener('toggle', () => { const box = d.querySelector('[data-reci]'); if (d.open && !box.dataset.ready) { box.dataset.ready = 1; const i = +d.dataset.i; box.dataset.name = st.k + '_cau_' + (i + 1); box.dataset.label = st.title + ' – câu ' + (i + 1) + ': ' + st.items[i].q; const r = recorderUI(box); if (r) recs.push(r); } }));
    cleanup = () => recs.forEach(r => r.stop());
  }

  function modules() {
    app.innerHTML = `<h1>Ngân hàng câu hỏi</h1><p class="lead">Chọn chủ đề. Mỗi câu có bản dịch, câu trả lời mẫu A2 theo hồ sơ của em, từ vựng, câu hỏi phụ và nút ghi âm.</p>
    <div class="grid">${MODS.map(m => { const a = modQ(m.id); return `<a class="card" href="#m-${m.id}"><span class="n">CHỦ ĐỀ ${m.id}</span><h3>${esc(m.vi)}</h3><small>${esc(m.en)} · ${doneCount(a)}/${a.length} câu đã luyện</small><div class="bar"><i style="width:${pct(doneCount(a), a.length)}%"></i></div></a>`; }).join('')}</div>`;
  }

  function moduleView(m) {
    const mod = MODS.find(x => x.id === m) || MODS[0];
    const a = modQ(mod.id);
    let last = '';
    app.innerHTML = `<p><a href="#modules">← Tất cả chủ đề</a></p><h1>${esc(mod.vi)}</h1><p class="lead">${esc(mod.en)} · ${doneCount(a)}/${a.length} câu đã luyện</p>
    <div class="list">${a.map(q => { let head = ''; if (q.s && q.s !== last) { last = q.s; head = `<h2>${esc(q.s)}</h2>`; } return head + `<a class="li" href="#q-${q.id}"><span class="num">${q.id}</span><span>${esc(q.en)}<small>${esc(q.vi)}</small></span>${S.done[q.id] ? '<span class="pill ok">✓ Đã luyện</span>' : (S.fav[q.id] ? '<span class="pill">★</span>' : '')}</a>`; }).join('')}</div>`;
  }

  /* ---------- Khung ghi âm ---------- */
  function recorderUI(box) {
    if (!AUDIO.recOK) { box.innerHTML = '<span>Trình duyệt này không ghi âm được. Em dùng Chrome hoặc Safari mới, hoặc ghi âm bằng điện thoại.</span>'; return null; }
    const canSend = !!CONFIG.SHEET_URL;
    box.innerHTML = `<button class="btn s p" data-r="start">● Ghi âm</button><button class="btn s" data-r="stop" disabled>■ Dừng</button><span data-r="time"></span><audio controls class="hide"></audio>${canSend ? '<button class="btn s n hide" data-r="send">📤 Gửi cô</button>' : ''}<a class="btn s hide" data-r="dl" download="ghi_am">Tải file ghi âm</a><button class="btn s hide" data-r="del">Xóa</button><span data-r="msg" class="sendmsg" aria-live="polite"></span>`;
    const au = box.querySelector('audio'), t = box.querySelector('[data-r=time]'), msg = box.querySelector('[data-r=msg]'), sendBtn = box.querySelector('[data-r=send]');
    let dur = 0;
    const R = new AUDIO.Recorder(ev => {
      const on = R.recording();
      box.querySelector('[data-r=start]').disabled = on; box.querySelector('[data-r=stop]').disabled = !on;
      t.innerHTML = on ? `<span class="dot"></span> ${mmss(R.seconds())}` : '';
      if (ev === 'recording') { msg.textContent = ''; if (sendBtn) { sendBtn.classList.add('hide'); sendBtn.disabled = false; sendBtn.textContent = '📤 Gửi cô'; } }
      if (ev === 'stopped') { au.src = R.url; au.load(); au.classList.remove('hide'); box.querySelector('[data-r=del]').classList.remove('hide'); const dl = box.querySelector('[data-r=dl]'); dl.href = R.url; dl.download = (box.dataset.name || 'ghi_am') + '.' + R.ext(); dl.classList.remove('hide'); box.querySelector('[data-r=start]').textContent = '● Ghi lại'; if (sendBtn) sendBtn.classList.remove('hide'); }
      if (ev === 'cleared') { au.classList.add('hide'); au.removeAttribute('src'); box.querySelector('[data-r=del]').classList.add('hide'); box.querySelector('[data-r=dl]').classList.add('hide'); if (sendBtn) sendBtn.classList.add('hide'); msg.textContent = ''; box.querySelector('[data-r=start]').textContent = '● Ghi âm'; }
    });
    async function send() {
      if (!R.blob && !R.chunks.length) return;
      if (!S.profile.fullName) { msg.textContent = 'Em đăng nhập lại để web biết tên em rồi gửi.'; return; }
      sendBtn.disabled = true; sendBtn.textContent = 'Đang gửi…'; msg.textContent = '';
      try {
        const audio = await blobToB64(R.blob || new Blob(R.chunks, { type: R.mime }));
        const label = box.dataset.label || box.dataset.name || '';
        const fileName = `${S.profile.fullName.replace(/\s+/g, '_')}_${box.dataset.name || 'ghi_am'}_${new Date().toISOString().slice(5, 16).replace(/[-:T]/g, '')}.${R.ext()}`;
        await fetch(CONFIG.SHEET_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ name: S.profile.fullName, group: S.profile.group || '', code: 'Luyện tập', duration: mmss(dur), leaves: '', leaveLog: '', stamps: label, audio, fileName, mime: R.mime }) });
        sendBtn.textContent = 'Đã gửi cô ✓'; msg.textContent = '';
        track('Gửi ghi âm', label.slice(0, 80));
      } catch (err) { sendBtn.disabled = false; sendBtn.textContent = '📤 Gửi lại'; msg.textContent = 'Chưa gửi được (mất mạng?). Bấm Gửi lại hoặc Tải file ghi âm gửi cô qua Zalo.'; }
    }
    box.addEventListener('click', async e => {
      const b = e.target.closest('[data-r]'); if (!b) return;
      if (b.dataset.r === 'start') { try { await R.start(); } catch (err) { t.textContent = 'Chưa được cấp quyền micro. Bấm vào biểu tượng ổ khóa trên thanh địa chỉ để cho phép.'; } }
      if (b.dataset.r === 'stop') { dur = R.seconds(); R.stop(); }
      if (b.dataset.r === 'del') R.clear();
      if (b.dataset.r === 'send') send();
    });
    return R;
  }

  /* ---------- Một câu hỏi ---------- */
  let mode = 'guided';
  function qView(id) {
    const q = byId[id] || Q[0];
    const list = modQ(q.m), i = list.indexOf(q);
    const prev = list[i - 1], next = list[i + 1];
    const mod = MODS.find(x => x.id === q.m);
    const guided = mode === 'guided';
    app.innerHTML = `<p><a href="#m-${q.m}">← ${esc(mod.vi)}</a> · Câu ${i + 1}/${list.length}</p>
    <div class="tabs"><button data-mode="guided" class="${guided ? 'on' : ''}">Có gợi ý</button><button data-mode="indep" class="${guided ? '' : 'on'}">Tự trả lời (ẩn đáp án)</button></div>
    <div class="qbox">
      ${q.s ? `<span class="pill">${esc(q.s)}</span>` : ''}
      <div class="qen">${esc(q.en)}</div>
      <div class="qvi ${guided ? '' : 'hide'}" id="qvi">${esc(q.vi)}</div>
      <div class="row" style="margin-top:8px"><button class="btn s n" id="say">🔊 Nghe câu hỏi</button><button class="btn s" id="slow">🐢 Nghe chậm</button>${guided ? '' : '<button class="btn s" id="showvi">Xem nghĩa tiếng Việt</button>'}<button class="btn s" id="fav">${S.fav[q.id] ? '★ Đã đánh dấu' : '☆ Đánh dấu'}</button><span class="pill">⏱ Nên nói khoảng ${q.d} giây</span></div>
      ${q.t ? `<div class="warn"><b>Lưu ý:</b> ${esc(q.t)}</div>` : ''}
      <h3 style="margin-top:14px">Ghi âm câu trả lời của em</h3><div class="rec" id="rec"></div>
      <div id="ansbox" class="${guided ? '' : 'hide'}">
        <div class="ans"><div class="row" style="justify-content:space-between"><b>Câu trả lời mẫu (A2)</b><button class="btn s" id="sayA">🔊 Nghe mẫu</button></div>
          <div class="en">${fill(q.a, true)}</div><div class="qvi" style="margin-top:6px">${fill(q.av, true)}</div>
          ${q.v ? `<div class="voc">${q.v.split(';').map(x => `<span>${esc(x.trim())}</span>`).join('')}</div>` : ''}
        </div>
        ${/\[/.test(fill(q.a)) ? `<div class="note">Chỗ tô vàng là thông tin của riêng em. Vào <a href="#profile">Hồ sơ của em</a> để điền, câu mẫu sẽ tự cập nhật.</div>` : ''}
      </div>
      ${guided ? '' : '<button class="btn" id="reveal" style="margin-top:12px">Xem câu trả lời mẫu để so sánh</button>'}
      ${q.f.length ? `<h3 style="margin-top:16px">Câu hỏi phụ giám khảo có thể hỏi tiếp</h3><div class="list">${q.f.map(f => `<div class="li" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(f)}</span><button class="btn s" data-say="${esc(f)}">🔊</button></div>`).join('')}</div>` : ''}
      <h3 style="margin-top:16px">Câu trả lời của riêng em (lưu trên máy)</h3>
      <textarea id="mine" placeholder="Viết câu trả lời bằng thông tin thật của em…">${esc(S.ans[q.id] || '')}</textarea>
      <div class="row" style="margin-top:12px;justify-content:space-between">
        <span>${prev ? `<a class="btn s" href="#q-${prev.id}">← Câu trước</a>` : ''}</span>
        <button class="btn p" id="done">${S.done[q.id] ? '✓ Đã luyện câu này' : 'Đánh dấu đã luyện'}</button>
        <span>${next ? `<a class="btn s" href="#q-${next.id}">Câu sau →</a>` : `<a class="btn s" href="#m-${q.m}">Về chủ đề</a>`}</span>
      </div>
    </div>`;
    $('#rec').dataset.name = 'Cau_' + q.id; $('#rec').dataset.label = 'Câu ' + q.id + ': ' + q.en; const R = recorderUI($('#rec'));
    cleanup = () => R && R.stop();
    $('#say').onclick = () => AUDIO.speak(q.en, 0.9);
    $('#slow').onclick = () => AUDIO.speak(q.en, 0.65);
    if ($('#sayA')) $('#sayA').onclick = () => AUDIO.speak(fill(q.a), 0.85);
    if ($('#showvi')) $('#showvi').onclick = () => $('#qvi').classList.remove('hide');
    if ($('#reveal')) $('#reveal').onclick = () => { $('#ansbox').classList.remove('hide'); $('#reveal').remove(); };
    $('#fav').onclick = () => { S.fav[q.id] ? delete S.fav[q.id] : S.fav[q.id] = 1; save(); $('#fav').textContent = S.fav[q.id] ? '★ Đã đánh dấu' : '☆ Đánh dấu'; };
    $('#done').onclick = () => { if (!S.done[q.id]) trackDone(); S.done[q.id] = 1; save(); $('#done').textContent = '✓ Đã luyện câu này'; if (next) setTimeout(() => location.hash = '#q-' + next.id, 400); };
    $('#mine').oninput = e => { S.ans[q.id] = e.target.value; save(); };
    app.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; qView(id); });
    app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => AUDIO.speak(b.dataset.say, 0.9));
  }

  /* ---------- Chọn phỏng vấn thử / kiểm tra ---------- */
  function mock() {
    app.innerHTML = `<h1>Phỏng vấn thử</h1>
    <div class="grid">
      <div class="card"><span class="n">TỰ LUYỆN</span><h3>Phỏng vấn thử ngẫu nhiên</h3><p>12 câu ngẫu nhiên từ ngân hàng, có câu hỏi phụ, đồng hồ đếm ngược, máy đọc câu hỏi. Không hiện đáp án trong lúc làm.</p><a class="btn p" href="#practice">Bắt đầu</a></div>
      <div class="card"><span class="n">KIỂM TRA</span><h3>Bài kiểm tra theo mã đề</h3><p>Giáo viên đọc <b>mã bài thi</b> (1–7) và <b>mã PIN</b>. Em trả lời 25 câu, cả bài được ghi âm và gửi cho giáo viên chấm.</p><a class="btn n" href="#test">Vào bài kiểm tra</a></div>
    </div>
    <div class="note"><b>Trước khi bắt đầu:</b> ngồi nơi yên tĩnh, đủ sáng, điện thoại hoặc máy tính đặt ngang tầm mắt, cho phép trình duyệt dùng micro. Không nhìn giấy. Chưa nghe rõ thì bấm "Nghe lại" – giống như nói "Could you repeat that, please?".</div>`;
  }

  /* ---------- Phỏng vấn thử ngẫu nhiên ---------- */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function practice() {
    const plan = [[1, 2], [2, 2], [3, 1], [4, 3], [5, 1], [6, 1], [7, 1], [8, 1]];
    let items = [];
    plan.forEach(([m, n]) => shuffle(modQ(m)).slice(0, n).forEach(q => { items.push({ text: q.en, vi: q.vi, q }); if (q.f.length && Math.random() < .35) items.push({ text: q.f[0], vi: 'Câu hỏi phụ', q, follow: true }); }));
    runInterview({ title: 'Phỏng vấn thử ngẫu nhiên', items, kind: 'mock' });
  }

  /* Bộ máy phỏng vấn dùng chung cho tự luyện và kiểm tra */
  function runInterview(cfg) {
    const items = cfg.items;
    let idx = -1, left = 0, tick = null, leaves = [], hiddenAt = 0, R = null, t0 = 0;
    const marks = [];
    const isTest = cfg.kind === 'test';
    app.innerHTML = `<h1>${esc(cfg.title)}</h1><p class="lead">${items.length} câu · Mỗi câu có đồng hồ đếm ngược. Hết giờ máy tự chuyển câu.</p>
      <div class="qbox">
        <div class="row" style="justify-content:space-between"><span class="pill" id="pos"></span><span class="timer" id="tm">--:--</span></div>
        <div class="qen" id="qt">Bấm "Bắt đầu" khi em đã sẵn sàng.</div><div class="qvi" id="qv"></div>
        <div class="row" style="margin-top:10px"><button class="btn p" id="go">Bắt đầu</button><button class="btn s n hide" id="again">🔊 Nghe lại câu hỏi</button><button class="btn hide" id="nx">Câu tiếp theo →</button></div>
        <div id="recst" style="margin-top:8px"></div>
      </div>
      <div class="note">${isTest ? 'Cả bài được ghi âm liên tục. Không rời khỏi trang, không mở tab khác: máy sẽ ghi lại và báo cho giáo viên.' : 'Câu trả lời của từng câu được ghi âm riêng để em nghe lại cuối buổi.'}</div>`;
    const recs = [];
    function finishQ() {
      clearInterval(tick);
      if (!isTest && R) { const r = R; r.stop(); recs[idx] = r; }
    }
    async function show(i) {
      idx = i; const it = items[i];
      $('#pos').textContent = `Câu ${i + 1}/${items.length}` + (it.sec ? ' · ' + it.sec : '') + (it.follow ? ' · câu hỏi phụ' : '');
      $('#qt').textContent = it.text; $('#qv').textContent = '';
      marks.push({ i, t: Math.round((Date.now() - t0) / 1000), q: it.text });
      AUDIO.speak(it.text, 0.9);
      left = it.dur || ((it.q && it.q.d) || 30) + 20;
      $('#tm').textContent = mmss(left); $('#tm').classList.remove('low');
      if (!isTest && AUDIO.recOK) { R = new AUDIO.Recorder(() => { }); try { await R.start(); $('#recst').innerHTML = '<span class="dot"></span> Đang ghi âm câu này'; } catch (e) { $('#recst').textContent = 'Không ghi âm được (chưa cho phép micro). Em vẫn luyện nói bình thường.'; R = null; } }
      tick = setInterval(() => { left--; $('#tm').textContent = mmss(left); if (left <= 10) $('#tm').classList.add('low'); if (left <= 0) next(); }, 1000);
    }
    function next() { finishQ(); if (idx + 1 < items.length) show(idx + 1); else end(); }
    let whole = null;
    $('#go').onclick = async () => {
      $('#go').classList.add('hide'); $('#again').classList.remove('hide'); $('#nx').classList.remove('hide');
      t0 = Date.now();
      if (isTest && AUDIO.recOK) {
        whole = new AUDIO.Recorder(() => { });
        try { await whole.start(); $('#recst').innerHTML = '<span class="dot"></span> Đang ghi âm cả bài'; } catch (e) { whole = null; $('#recst').innerHTML = '<b style="color:#b42318">Chưa cho phép micro – giáo viên sẽ không nghe được bài của em. Cho phép micro rồi làm lại.</b>'; }
      }
      show(0);
    };
    $('#again').onclick = () => AUDIO.speak(items[idx].text, 0.75);
    $('#nx').onclick = next;
    function onVis() {
      if (!isTest || idx < 0) return;
      if (document.hidden) hiddenAt = Date.now();
      else if (hiddenAt) { const d = Math.round((Date.now() - hiddenAt) / 1000); leaves.push({ at: mmss((hiddenAt - t0) / 1000), sec: d }); hiddenAt = 0; alert('Em vừa rời khỏi trang bài kiểm tra ' + d + ' giây. Lần rời trang này đã được ghi lại và gửi cho giáo viên.'); }
    }
    document.addEventListener('visibilitychange', onVis);
    const warnLeave = e => { if (idx >= 0) { e.preventDefault(); e.returnValue = ''; } };
    addEventListener('beforeunload', warnLeave);
    cleanup = () => { clearInterval(tick); document.removeEventListener('visibilitychange', onVis); removeEventListener('beforeunload', warnLeave); R && R.stop(); whole && whole.stop(); AUDIO.stopSpeak(); };
    function end() {
      document.removeEventListener('visibilitychange', onVis); removeEventListener('beforeunload', warnLeave);
      const dur = Math.round((Date.now() - t0) / 1000);
      if (whole && whole.recording()) { whole.onChange = ev => { if (ev === 'stopped') result(dur); }; whole.stop(); } else setTimeout(() => result(dur), isTest ? 0 : 500);
    }
    function result(dur) {
      idx = -1;
      if (isTest) return cfg.onFinish({ dur, marks, leaves, rec: whole });
      S.mocks.push({ date: new Date().toISOString().slice(0, 16).replace('T', ' '), n: items.length, dur });
      S.sessions++; save(); track('Phỏng vấn thử', items.length + ' câu, ' + mmss(dur));
      app.innerHTML = `<h1>Kết quả phỏng vấn thử</h1><p class="lead">${items.length} câu trong ${mmss(dur)}. Nghe lại từng câu, so với câu mẫu rồi tự chấm.</p>
        ${selfRubric()}
        <h2>Nghe lại và so sánh</h2><div class="list">${items.map((it, i) => `<div class="qbox"><b>${i + 1}. ${esc(it.text)}</b>${recs[i] && recs[i].url ? `<div><audio controls src="${recs[i].url}"></audio></div>` : ''}<details><summary>Xem câu trả lời mẫu</summary><div class="ans">${it.follow ? 'Câu hỏi phụ: trả lời ngắn, đúng sự thật.' : fill(it.q.a, true)}</div></details></div>`).join('')}</div>
        <p class="row" style="margin-top:16px"><a class="btn p" href="#practice">Làm lượt mới</a><a class="btn" href="#report">Xem tiến độ</a></p>`;
      bindRubric();
    }
  }

  /* Tự chấm theo phiếu chấm của lớp (5 tiêu chí × 0–2 điểm) */
  const RUB = [['Nghe hiểu', 'Hiểu câu hỏi; chưa rõ thì xin nhắc lại đúng cách'], ['Đúng thông tin', 'Khớp hoàn toàn với hồ sơ, giấy tờ'], ['Đủ ý', 'Trả lời thẳng + 1 chi tiết thật'], ['Phát âm, lưu loát', 'Rõ từ khóa, trôi chảy'], ['Thái độ', 'Nhìn camera, bình tĩnh, tự tin, không đọc giấy']];
  function selfRubric() {
    return `<div class="qbox"><h3>Tự chấm (thang 10 – giống phiếu chấm của lớp)</h3>${RUB.map((r, i) => `<div class="rub"><span><b>${i + 1}. ${r[0]}</b><br><small>2 điểm khi: ${r[1]}</small></span><span class="row" data-rub="${i}">${[0, 1, 2].map(v => `<button class="btn s" data-v="${v}">${v}</button>`).join('')}</span></div>`).join('')}
      <div class="rub"><span><b>Lỗi bẫy</b> (−2 mỗi lỗi): nói "I don't know" · nói "university" · nói đã học xong lý thuyết trái hồ sơ · nói muốn ở lại Đan Mạch</span><span class="row"><button class="btn s" id="trapm">−</button><b id="trapn">0</b><button class="btn s" id="trapp">+</button></span></div>
      <p style="font-size:22px">Tổng: <b id="rtotal">0</b>/10 · <span id="rlevel"></span></p></div>`;
  }
  function bindRubric() {
    const sc = [0, 0, 0, 0, 0]; let traps = 0;
    const upd = () => { const t = Math.max(0, sc.reduce((a, b) => a + b, 0) - 2 * traps); $('#rtotal').textContent = t; $('#trapn').textContent = traps; $('#rlevel').textContent = t >= 9 ? 'Sẵn sàng phỏng vấn' : t >= 7 ? 'Luyện thêm' : 'Cần ôn kỹ với giáo viên'; const last = S.mocks[S.mocks.length - 1]; if (last) { last.self = t; save(); } };
    app.querySelectorAll('[data-rub]').forEach(row => row.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sc[+row.dataset.rub] = +b.dataset.v; row.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); upd(); }));
    $('#trapm').onclick = () => { traps = Math.max(0, traps - 1); upd(); };
    $('#trapp').onclick = () => { traps++; upd(); };
  }

  /* ---------- Bài kiểm tra theo mã đề ---------- */
  function test() {
    const p = S.profile;
    app.innerHTML = `<h1>Bài kiểm tra theo mã đề</h1>
      <div class="qbox" style="max-width:560px">
        <div class="form" style="grid-template-columns:1fr">
          <div><label for="tn">Họ và tên</label><input id="tn" value="${esc(p.fullName || '')}" autocomplete="name"></div>
          <div><label for="tg">Nhóm / lớp</label><input id="tg" placeholder="Ví dụ: Nhóm 1"></div>
          <div><label for="tc">Mã bài thi</label><input id="tc" inputmode="numeric" placeholder="1 – 7"></div>
          <div><label for="tp">Mã PIN</label><input id="tp" inputmode="numeric" placeholder="4 chữ số giáo viên đọc"></div>
        </div>
        <p id="terr" style="color:#b42318;font-weight:700"></p>
        <button class="btn p" id="tstart">Start – Bắt đầu</button>
      </div>
      <div class="note">Giáo viên mở mã trên trang giáo viên và đọc mã PIN. Mỗi lần mở mã là một PIN mới; mã tự hết hạn sau ${CONFIG.OPEN_HOURS} giờ.</div>`;
    $('#tstart').onclick = () => {
      const name = $('#tn').value.trim(), group = $('#tg').value.trim(), code = $('#tc').value.trim(), pin = $('#tp').value.trim();
      const T = (window.TESTS || []).find(x => String(x.code) === code);
      if (!name) return $('#terr').textContent = 'Em nhập họ và tên.';
      if (!T) return $('#terr').textContent = 'This test code does not exist – mã bài thi không đúng.';
      if (!checkPin(code, pin)) return $('#terr').textContent = 'The PIN is not right – mã PIN không đúng hoặc mã đã đóng. Hỏi lại giáo viên.';
      const items = [];
      T.sections.forEach(s => s.q.forEach(t => items.push({ text: t, sec: s.vi, dur: s.k === 'IV' || s.k === 'V' ? 60 : 40 })));
      runInterview({
        title: `Bài kiểm tra – Đề ${code}`, items, kind: 'test',
        onFinish: r => submit({ name, group, code, items, r })
      });
    };
  }
  function blobToB64(b) { return new Promise(res => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.readAsDataURL(b); }); }
  async function submit(o) {
    const { name, group, code, r } = o;
    const stamps = r.marks.map(m => mmss(m.t) + ' ' + m.q).join('\n');
    const leaveTxt = r.leaves.map(l => `${l.at} (${l.sec}s)`).join('; ');
    S.tests.push({ date: new Date().toISOString().slice(0, 16).replace('T', ' '), code, dur: r.dur, leaves: r.leaves.length }); save();
    const fileName = `De${code}_${name.replace(/\s+/g, '_')}.${r.rec ? r.rec.ext() : 'webm'}`;
    app.innerHTML = `<h1>Nộp bài – Đề ${esc(code)}</h1><p class="lead">${esc(name)} · ${esc(group)} · thời gian ${mmss(r.dur)} · rời trang ${r.leaves.length} lần</p>
      <div class="qbox"><p id="sendst">Đang gửi bài…</p>${r.rec && r.rec.url ? `<audio controls src="${r.rec.url}"></audio>` : ''}
      <div class="row" style="margin-top:10px"><button class="btn hide" id="retry">Try again – Gửi lại</button>${r.rec && r.rec.url ? `<a class="btn" href="${r.rec.url}" download="${esc(fileName)}">Tải file ghi âm</a>` : ''}<button class="btn" id="copy">Sao chép mốc thời gian</button></div>
      <h3 style="margin-top:14px">Mốc thời gian từng câu</h3><pre style="white-space:pre-wrap">${esc(stamps)}</pre></div>
      <div class="note">Giáo viên nghe lại bản ghi theo mốc thời gian và chấm theo phiếu chấm của lớp. Em xem bài chữa khi cô gửi.</div>`;
    $('#copy').onclick = () => navigator.clipboard && navigator.clipboard.writeText(`Đề ${code} – ${name} – ${group}\nThời gian: ${mmss(r.dur)} · Rời trang: ${leaveTxt || 'không'}\n${stamps}`).then(() => $('#copy').textContent = 'Đã sao chép ✓', () => { });
    async function send() {
      if (!CONFIG.SHEET_URL) { $('#sendst').innerHTML = '<b>Trang chưa kết nối Google Sheet.</b> Em bấm "Tải file ghi âm" và gửi file cùng mốc thời gian cho giáo viên qua Zalo.'; return; }
      $('#sendst').textContent = 'Đang gửi bài…'; $('#retry').classList.add('hide');
      try {
        const audio = r.rec && r.rec.chunks.length ? await blobToB64(r.rec.blob || new Blob(r.rec.chunks, { type: r.rec.mime })) : '';
        await fetch(CONFIG.SHEET_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name, group, code, duration: mmss(r.dur), leaves: r.leaves.length, leaveLog: leaveTxt, stamps, audio, fileName, mime: r.rec ? r.rec.mime : 'audio/webm' }) });
        $('#sendst').innerHTML = '<b style="color:#16824a">Đã gửi bài cho giáo viên ✓</b>';
      } catch (e) {
        $('#sendst').innerHTML = '<b style="color:#b42318">Could not send your test – mất mạng.</b> Giữ nguyên trang, khi có mạng bấm "Try again".';
        $('#retry').classList.remove('hide');
      }
    }
    $('#retry').onclick = send;
    send();
  }

  /* ---------- Từ vựng ---------- */
  let vTopic = 'all', vq = '', vView = 'list';
  function vocab() {
    const V = window.VOCAB, topics = [...new Set(V.map(v => v.topic))];
    const list = V.map((v, i) => Object.assign({ i }, v)).filter(v => (vTopic === 'all' || (vTopic === 'fav' ? S.vFav[v.i] : v.topic === vTopic)) && (!vq || (v.en + ' ' + v.vi).toLowerCase().includes(vq.toLowerCase())));
    app.innerHTML = `<h1>Từ vựng</h1><p class="lead">${V.length} từ và cụm từ · đã thuộc ${Object.keys(S.vLearn).length}</p>
      <div class="tabs"><button data-view="list" class="${vView === 'list' ? 'on' : ''}">Danh sách</button><button data-view="flash" class="${vView === 'flash' ? 'on' : ''}">Thẻ ghi nhớ</button><button data-view="quiz" class="${vView === 'quiz' ? 'on' : ''}">Kiểm tra nhanh</button></div>
      <div class="form"><div><label for="vs">Tìm từ</label><input id="vs" value="${esc(vq)}" placeholder="Gõ tiếng Anh hoặc tiếng Việt"></div>
      <div><label for="vt">Chủ đề</label><select id="vt"><option value="all">Tất cả chủ đề</option><option value="fav" ${vTopic === 'fav' ? 'selected' : ''}>★ Từ đã đánh dấu</option>${topics.map(t => `<option ${t === vTopic ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div></div>
      <div id="vbody" style="margin-top:14px"></div>`;
    $('#vs').oninput = e => { vq = e.target.value; drawV(); };
    $('#vt').onchange = e => { vTopic = e.target.value; vocab(); };
    app.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { vView = b.dataset.view; vocab(); });
    function drawV() {
      const L = V.map((v, i) => Object.assign({ i }, v)).filter(v => (vTopic === 'all' || (vTopic === 'fav' ? S.vFav[v.i] : v.topic === vTopic)) && (!vq || (v.en + ' ' + v.vi).toLowerCase().includes(vq.toLowerCase())));
      const box = $('#vbody');
      if (vView === 'list') {
        box.innerHTML = `<div class="scroll"><table><tr><th>#</th><th>Từ / cụm từ</th><th>Phiên âm</th><th>Nghĩa</th><th>Ghi chú, ví dụ</th><th></th></tr>${L.map((v, k) => `<tr><td>${k + 1}</td><td><b>${esc(v.en)}</b></td><td>${esc(v.ipa)}</td><td>${esc(v.vi)}</td><td>${esc(v.form)}${v.form && v.ex ? '<br>' : ''}<i>${esc(v.ex)}</i></td><td class="row"><button class="btn s" data-sp="${v.i}">🔊</button><button class="btn s" data-fv="${v.i}">${S.vFav[v.i] ? '★' : '☆'}</button><button class="btn s ${S.vLearn[v.i] ? 'n' : ''}" data-ln="${v.i}">${S.vLearn[v.i] ? '✓' : 'Thuộc'}</button></td></tr>`).join('')}</table></div>`;
      } else if (vView === 'flash') {
        let k = 0, back = false;
        const draw = () => { const v = L[k]; if (!v) { box.innerHTML = '<p>Không có từ nào.</p>'; return; } box.innerHTML = `<div class="flash ${back ? 'back' : ''}" id="fc">${back ? `<div><b>${esc(v.vi)}</b><p>${esc(v.ex)}</p></div>` : `<div><b>${esc(v.en)}</b><p>${esc(v.ipa)}</p></div>`}</div><p class="row" style="justify-content:center;margin-top:10px"><button class="btn s" id="fp">←</button><span>${k + 1}/${L.length} · chạm thẻ để lật</span><button class="btn s" id="fn">→</button><button class="btn s" id="fs">🔊</button><button class="btn s" id="fl">${S.vLearn[v.i] ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc'}</button></p>`;
          $('#fc').onclick = () => { back = !back; draw(); }; $('#fp').onclick = () => { k = (k - 1 + L.length) % L.length; back = false; draw(); }; $('#fn').onclick = () => { k = (k + 1) % L.length; back = false; draw(); }; $('#fs').onclick = () => AUDIO.speak(v.en.replace(/\(.*?\)/g, ''), 0.85); $('#fl').onclick = () => { S.vLearn[v.i] = 1; save(); draw(); }; };
        draw();
      } else {
        const pool = shuffle(L).slice(0, 10); let k = 0, right = 0;
        const draw = () => {
          if (k >= pool.length) { box.innerHTML = `<div class="qbox"><h3>Kết quả: ${right}/${pool.length}</h3><button class="btn p" id="qa">Làm lại</button></div>`; $('#qa').onclick = drawV; return; }
          const v = pool[k], opts = shuffle([v].concat(shuffle(V.filter(x => x.vi !== v.vi)).slice(0, 3)));
          box.innerHTML = `<div class="qbox"><span class="pill">Câu ${k + 1}/${pool.length}</span><div class="qen">${esc(v.en)}</div>${opts.map(o => `<button class="opt" data-ok="${o.vi === v.vi ? 1 : 0}">${esc(o.vi)}</button>`).join('')}</div>`;
          box.querySelectorAll('.opt').forEach(b => b.onclick = () => { const ok = b.dataset.ok === '1'; if (ok) right++; b.classList.add(ok ? 'right' : 'wrong'); box.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); }); setTimeout(() => { k++; draw(); }, 900); });
        };
        draw();
      }
      box.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => AUDIO.speak(V[b.dataset.sp].en.replace(/\(.*?\)/g, ''), 0.85));
      box.querySelectorAll('[data-fv]').forEach(b => b.onclick = () => { S.vFav[b.dataset.fv] ? delete S.vFav[b.dataset.fv] : S.vFav[b.dataset.fv] = 1; save(); drawV(); });
      box.querySelectorAll('[data-ln]').forEach(b => b.onclick = () => { S.vLearn[b.dataset.ln] ? delete S.vLearn[b.dataset.ln] : S.vLearn[b.dataset.ln] = 1; save(); drawV(); });
    }
    drawV();
  }

  /* ---------- Ngữ pháp ---------- */
  function grammar() {
    const G = window.GRAMMAR;
    app.innerHTML = `<h1>Ngữ pháp A2 cho phỏng vấn</h1><p class="lead">8 điểm ngữ pháp hay dùng khi trả lời phỏng vấn, mỗi điểm 5 câu luyện.</p>
      <h2>10 câu nói sai thường gặp</h2><div class="scroll"><table><tr><th>Câu sai</th><th>Câu đúng</th><th>Vì sao</th></tr>${(window.MISTAKES || []).map(m => `<tr><td style="color:#b42318">${esc(m.wrong)}</td><td style="color:#16824a"><b>${esc(m.right)}</b></td><td>${esc(m.why)}</td></tr>`).join('')}</table></div>
      ${G.map((g, gi) => `<div class="qbox" style="margin-top:16px"><h2 style="margin-top:0">${gi + 1}. ${esc(g.t)}</h2><p>${esc(g.vi)}</p><div class="note"><b>Công thức:</b> ${esc(g.f)}</div><ul>${g.ex.map(e => `<li><i>${esc(e)}</i></li>`).join('')}</ul>
        <h3>Luyện tập</h3>${g.q.map((q, qi) => `<div style="margin:10px 0"><b>${qi + 1}. ${esc(q[0])}</b><div class="row">${q[1].map((o, oi) => `<button class="btn s" data-g="${gi}-${qi}-${oi}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}`;
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const [gi, qi, oi] = b.dataset.g.split('-').map(Number); const ok = G[gi].q[qi][2] === oi;
      b.parentElement.querySelectorAll('button').forEach((x, k) => { x.disabled = true; if (k === G[gi].q[qi][2]) { x.style.background = '#e3f4ea'; x.style.borderColor = '#16824a'; } });
      if (!ok) { b.style.background = '#fdecec'; b.style.borderColor = '#b42318'; }
    });
  }

  /* ---------- Hồ sơ ---------- */
  function profile() {
    const p = S.profile;
    app.innerHTML = `<h1>Hồ sơ của em</h1>
      <div class="danger"><b>Nguyên tắc quan trọng nhất:</b> chỉ điền thông tin THẬT, đúng như hộ chiếu, giấy xác nhận sinh viên, bảng điểm và hợp đồng. Câu trả lời mẫu sẽ dùng các thông tin này. Không điền số hộ chiếu hay số CCCD.</div>
      <p>Thông tin chỉ lưu trên trình duyệt của máy này, không gửi đi đâu.</p>
      <div class="form">${FIELDS.map(([k, l, ph, opts]) => `<div><label for="f_${k}">${esc(l)}</label>${opts ? `<select id="f_${k}" data-k="${k}"><option value="">– chọn –</option>${opts.map(o => { const [v, t] = o.split('|'); return `<option value="${v}" ${p[k] === v ? 'selected' : ''}>${esc(t)}</option>`; }).join('')}</select>` : `<input id="f_${k}" data-k="${k}" value="${esc(p[k] || '')}" placeholder="${esc(ph ? 'Ví dụ: ' + ph : '')}">`}</div>`).join('')}</div>
      <p class="row" style="margin-top:16px"><span id="saved" class="pill ok hide">Đã lưu ✓</span><button class="btn" id="clr">Xóa toàn bộ thông tin cá nhân</button></p>`;
    app.querySelectorAll('[data-k]').forEach(el => el.addEventListener('input', () => { S.profile[el.dataset.k] = el.value.trim(); save(); $('#saved').classList.remove('hide'); }));
    $('#clr').onclick = () => { if (confirm('Xóa toàn bộ thông tin trong Hồ sơ của em?')) { S.profile = {}; save(); profile(); } };
  }

  /* ---------- Tiến độ ---------- */
  function report() {
    const d = Object.keys(S.done).length;
    app.innerHTML = `<h1>Tiến độ luyện tập</h1>
      <div class="stats"><div class="stat"><b>${d}/${Q.length}</b>câu đã luyện</div><div class="stat"><b>${Q.length - d}</b>câu còn lại</div><div class="stat"><b>${Object.keys(S.vLearn).length}/${VOCAB.length}</b>từ đã thuộc</div><div class="stat"><b>${Object.keys(S.b68 || {}).length}/68</b>câu trường đã luyện</div><div class="stat"><b>${Object.keys(S.ans).filter(k => S.ans[k] && S.ans[k].trim()).length}</b>câu trả lời đã viết</div><div class="stat"><b>${S.mocks.length}</b>lượt phỏng vấn thử</div><div class="stat"><b>${S.tests.length}</b>bài kiểm tra</div></div>
      <h2>68 câu trường, học online &amp; thi cử</h2>${Object.keys(BANK68_SECTIONS).map(s => { const a = BANK68.filter(q => q.s === s), k = a.filter(q => (S.b68 || {})[q.n]).length; return `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><a href="#bank-${s}"><b>${s}. ${esc(BANK68_SECTIONS[s])}</b></a><span>${k}/${a.length}</span></div><div class="bar"><i style="width:${pct(k, a.length)}%"></i></div></div>`; }).join('')}
      <h2>Bộ câu hỏi BTVN</h2>${(window.SETS || []).map(st => { const k = setDone(st); return `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><a href="#set-${st.k}"><b>${esc(st.title)}</b></a><span>${k}/${st.items.length}</span></div><div class="bar"><i style="width:${pct(k, st.items.length)}%"></i></div></div>`; }).join('')}
      <h2>Bài tập về nhà (Lộ trình 4 buổi)</h2>${COURSE.sessions.map(s => { const k = s.hw.filter((_, i) => (S.hw || {})['s-' + s.n + '-' + i]).length; return `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><a href="#course"><b>Buổi ${s.n}. ${esc(s.title)}</b></a><span>${k}/${s.hw.length} việc</span></div><div class="bar"><i style="width:${pct(k, s.hw.length)}%"></i></div></div>`; }).join('')}
      <div class="note">Tiến độ, câu trả lời đã viết và các ô đã tích được lưu trên <b>trình duyệt của máy này</b>. File ghi âm <b>không được lưu</b> khi tải lại trang – ghi xong bấm <b>Tải file ghi âm</b> để giữ lại và gửi cô.</div>
      <h2>Theo chủ đề (163 câu)</h2>${MODS.map(m => { const a = modQ(m.id), k = doneCount(a); return `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><b>${m.id}. ${esc(m.vi)}</b><span>${k}/${a.length}</span></div><div class="bar"><i style="width:${pct(k, a.length)}%"></i></div></div>`; }).join('')}
      <h2>Lịch sử phỏng vấn thử</h2>${S.mocks.length ? `<div class="scroll"><table><tr><th>Thời gian</th><th>Số câu</th><th>Thời lượng</th><th>Tự chấm</th></tr>${S.mocks.slice().reverse().map(m => `<tr><td>${m.date}</td><td>${m.n}</td><td>${mmss(m.dur)}</td><td>${m.self != null ? m.self + '/10' : '–'}</td></tr>`).join('')}</table></div>` : '<p>Chưa có lượt nào.</p>'}
      ${S.tests.length ? `<h2>Bài kiểm tra đã nộp</h2><div class="scroll"><table><tr><th>Thời gian</th><th>Đề</th><th>Thời lượng</th><th>Rời trang</th></tr>${S.tests.slice().reverse().map(m => `<tr><td>${m.date}</td><td>${m.code}</td><td>${mmss(m.dur)}</td><td>${m.leaves}</td></tr>`).join('')}</table></div>` : ''}
      <h2>Câu đã đánh dấu ★</h2>${Object.keys(S.fav).length ? `<div class="list">${Object.keys(S.fav).map(id => byId[id] ? `<a class="li" href="#q-${id}"><span class="num">${id}</span><span>${esc(byId[id].en)}</span><span></span></a>` : '').join('')}</div>` : '<p>Chưa có.</p>'}
      <p style="margin-top:20px" class="row"><button class="btn" id="reset">Xóa toàn bộ tiến độ</button><button class="btn" onclick="dkLogout()">Đăng xuất</button></p>`;
    $('#reset').onclick = () => { if (confirm('Xóa toàn bộ tiến độ luyện tập (giữ Hồ sơ của em)?')) { S = Object.assign(load(), { done: {}, fav: {}, sets: {}, ans: {}, vLearn: {}, vFav: {}, sessions: 0, mocks: [], tests: [] }); save(); report(); } };
  }

  /* ---------- Đăng nhập: chỉ tài khoản cô cấp trong Google Sheet mới vào được ---------- */
  const AKEY = 'dk_auth';
  const nav = document.getElementById('nav');
  function start() {
    nav.style.visibility = '';
    route();
    if (!sessionStorage.getItem('dk_open')) { sessionStorage.setItem('dk_open', '1'); track('Mở trang', (location.hash || '#home').slice(1)); }
  }
  async function verify(u, p) {
    const r = await fetch(CONFIG.SHEET_URL + '?action=login&u=' + encodeURIComponent(u) + '&p=' + encodeURIComponent(p));
    return r.json();
  }
  function applyAuth(r, u, p) {
    localStorage.setItem(AKEY, JSON.stringify({ u, p, t: Date.now() }));
    if (r.name) S.profile.fullName = r.name;
    if (r.group) S.profile.group = r.group;
    save();
  }
  function loginView(msg) {
    nav.style.visibility = 'hidden';
    app.innerHTML = `<div class="login">
      <img src="logo.png" alt="CAP-EDU" width="90" height="90">
      <h1>Đăng nhập</h1>
      <p class="lead">Trang luyện phỏng vấn dành riêng cho học viên CAP-EDU của Ms. Lan Anh. Tên đăng nhập và mật khẩu do cô cấp.</p>
      <form id="lf" class="form" style="grid-template-columns:1fr">
        <div><label for="lu">Tên đăng nhập</label><input id="lu" autocomplete="username" autocapitalize="none" required></div>
        <div><label for="lp">Mật khẩu</label><input id="lp" type="password" autocomplete="current-password" required></div>
        <p id="lerr" class="lerr" aria-live="polite">${esc(msg || '')}</p>
        <button class="btn p" id="lb" type="submit">Vào trang luyện tập</button>
      </form>
      <p class="small">Chưa có tài khoản hoặc quên mật khẩu: nhắn cô Lan Anh qua Zalo.</p></div>`;
    $('#lf').onsubmit = async e => {
      e.preventDefault();
      const u = $('#lu').value.trim(), p = $('#lp').value.trim();
      if (!u || !p) { $('#lerr').textContent = 'Em nhập đủ tên đăng nhập và mật khẩu.'; return; }
      $('#lb').disabled = true; $('#lb').textContent = 'Đang kiểm tra…'; $('#lerr').textContent = '';
      try {
        const r = await verify(u, p);
        if (r.ok) { applyAuth(r, u, p); track('Đăng nhập', u); start(); return; }
        else { $('#lerr').textContent = r.msg || 'Sai tên đăng nhập hoặc mật khẩu.'; }
      } catch (err) { $('#lerr').textContent = 'Không kết nối được. Kiểm tra mạng rồi thử lại.'; }
      $('#lb').disabled = false; $('#lb').textContent = 'Vào trang luyện tập';
    };
  }

  /* Chặn khi đã đăng xuất + kiểm tra lại tài khoản (bị khóa thì thoát ngay) */
  let lastCheck = Date.now();
  function kick(msg) { localStorage.removeItem(AKEY); if (cleanup) { cleanup(); cleanup = null; } loginView(msg); }
  function recheck(force) {
    if (!CONFIG.SHEET_URL) return;
    let a = null; try { a = JSON.parse(localStorage.getItem(AKEY) || 'null'); } catch (e) { }
    if (!a) { kick(); return; }
    if (!force && Date.now() - lastCheck < 60000) return;
    lastCheck = Date.now();
    verify(a.u, a.p).then(r => { if (!r.ok) kick(r.msg); else a.t = Date.now(), localStorage.setItem(AKEY, JSON.stringify(a)); }).catch(() => { });
  }
  window.dkAuthGuard = () => {
    if (!CONFIG.SHEET_URL) return true;
    if (!localStorage.getItem(AKEY)) { kick(); return false; }
    recheck(false); return true;
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') recheck(true); });
  addEventListener('focus', () => recheck(false));
  setInterval(() => recheck(true), 5 * 60000);
  addEventListener('storage', e => { if (e.key === AKEY && !e.newValue) kick(); });
  window.dkLogout = () => { kick(); if (location.hash && location.hash !== '#home') history.replaceState(null, '', location.pathname + location.search); };
  if (!CONFIG.SHEET_URL) start();
  else {
    let a = null; try { a = JSON.parse(localStorage.getItem(AKEY) || 'null'); } catch (e) { }
    if (!a) loginView();
    else {
      nav.style.visibility = 'hidden';
      app.innerHTML = '<p class="lead" style="text-align:center;margin-top:60px">Đang kiểm tra tài khoản…</p>';
      verify(a.u, a.p).then(r => {
        if (r.ok) { applyAuth(r, a.u, a.p); start(); }
        else { localStorage.removeItem(AKEY); loginView(r.msg); }
      }).catch(() => { if (Date.now() - (a.t || 0) < 864e5) start(); else loginView('Không kết nối được. Kiểm tra mạng rồi thử lại.'); });
    }
  }
})();
