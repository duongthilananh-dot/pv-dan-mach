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

  A.recOK = !!(navigator.mediaDevices && window.MediaRecorder);
  let stream = null;
  /* Một đối tượng ghi âm cho mỗi khung câu hỏi */
  A.Recorder = function (onChange) {
    this.chunks = []; this.url = null; this.rec = null; this.t0 = 0; this.timer = null; this.onChange = onChange;
  };
  A.Recorder.prototype.start = async function () {
    if (!A.recOK) throw new Error('nosupport');
    if (!stream) stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.chunks = [];
    const r = new MediaRecorder(stream);
    this.rec = r;
    r.ondataavailable = e => { if (e.data.size) this.chunks.push(e.data); };
    r.onstop = () => {
      if (this.url) URL.revokeObjectURL(this.url);
      this.url = URL.createObjectURL(new Blob(this.chunks, { type: r.mimeType || 'audio/webm' }));
      clearInterval(this.timer);
      this.onChange && this.onChange('stopped');
    };
    r.start();
    this.t0 = Date.now();
    this.timer = setInterval(() => this.onChange && this.onChange('tick'), 500);
    this.onChange && this.onChange('recording');
  };
  A.Recorder.prototype.stop = function () { if (this.rec && this.rec.state === 'recording') this.rec.stop(); };
  A.Recorder.prototype.recording = function () { return !!(this.rec && this.rec.state === 'recording'); };
  A.Recorder.prototype.seconds = function () { return Math.floor((Date.now() - this.t0) / 1000); };
  A.Recorder.prototype.clear = function () {
    this.stop();
    if (this.url) URL.revokeObjectURL(this.url);
    this.url = null; this.chunks = [];
    this.onChange && this.onChange('cleared');
  };
  window.AUDIO = A;
})();
