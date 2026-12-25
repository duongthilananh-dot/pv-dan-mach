/* Đọc câu hỏi (Text-to-Speech) và ghi âm câu trả lời (MediaRecorder) */
(function () {
  const A = {};
  let voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  A.ttsOK = 'speechSynthesis' in window;
  A.speak = function (text, rate) {
    if (!A.ttsOK) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\[[^\]]*\]/g, ''));
    u.lang = 'en-GB';
    if (voice) u.voice = voice;
    u.rate = rate || 0.9;
    speechSynthesis.speak(u);
    return true;
  };
  A.stopSpeak = function () { if (A.ttsOK) speechSynthesis.cancel(); };

  A.recOK = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  /* Chọn định dạng: iPhone/Safari ghi mp4 (m4a), Chrome/Android ghi webm */
  function pickMime() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
    const list = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];
    const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent) || /iPad|iPhone|iPod/.test(navigator.userAgent);
    const order = isSafari ? list : list.slice(1).concat(['audio/mp4']);
    return order.find(t => MediaRecorder.isTypeSupported(t)) || '';
  }
  A.extOf = m => /mp4|m4a|aac/.test(m || '') ? 'm4a' : /ogg/.test(m || '') ? 'ogg' : 'webm';
  /* Một đối tượng ghi âm cho mỗi khung câu hỏi */
  A.Recorder = function (onChange) {
    this.chunks = []; this.url = null; this.rec = null; this.t0 = 0; this.timer = null; this.onChange = onChange; this.mime = ''; this.stream = null;
  };
  A.Recorder.prototype.start = async function () {
    if (!A.recOK) throw new Error('nosupport');
    A.stopSpeak();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.chunks = [];
    const want = pickMime();
    let r;
    try { r = want ? new MediaRecorder(this.stream, { mimeType: want }) : new MediaRecorder(this.stream); }
    catch (e) { r = new MediaRecorder(this.stream); }
    this.rec = r;
    this.mime = (r.mimeType || want || 'audio/webm').split(';')[0];
    r.ondataavailable = e => { if (e.data && e.data.size) this.chunks.push(e.data); };
    r.onstop = () => {
      /* đợi gói dữ liệu cuối rồi mới tạo file; tắt micro để iPhone phát lại được */
      setTimeout(() => {
        if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; }
        if (this.url) URL.revokeObjectURL(this.url);
        this.blob = new Blob(this.chunks, { type: this.mime });
        this.url = URL.createObjectURL(this.blob);
        clearInterval(this.timer);
        this.onChange && this.onChange('stopped');
      }, 120);
    };
    r.start(1000);
    this.t0 = Date.now();
    this.timer = setInterval(() => this.onChange && this.onChange('tick'), 500);
    this.onChange && this.onChange('recording');
  };
  A.Recorder.prototype.stop = function () { if (this.rec && this.rec.state === 'recording') this.rec.stop(); else if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; } };
  A.Recorder.prototype.recording = function () { return !!(this.rec && this.rec.state === 'recording'); };
  A.Recorder.prototype.seconds = function () { return Math.floor((Date.now() - this.t0) / 1000); };
  A.Recorder.prototype.ext = function () { return A.extOf(this.mime); };
  A.Recorder.prototype.clear = function () {
    this.stop();
    if (this.url) URL.revokeObjectURL(this.url);
    this.url = null; this.chunks = []; this.blob = null;
    this.onChange && this.onChange('cleared');
  };
  window.AUDIO = A;
})();
