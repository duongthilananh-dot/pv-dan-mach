/* Hàm dùng chung cho trang học viên và trang giáo viên */
window.COMMON = (function () {
  function fnv(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  const slotMs = () => (CONFIG.OPEN_HOURS || 2) * 3600 * 1000;
  function slot(t) { return Math.floor((t || Date.now()) / slotMs()); }
  function pinFor(code, s) { return String(fnv(CONFIG.PIN_SECRET + '|' + code + '|' + s) % 9000 + 1000); }
  function checkPin(code, pin) {
    const s = slot();
    return pin === pinFor(code, s) || pin === pinFor(code, s - 1);
  }
  function slotEnd(s) { return new Date((s + 1) * slotMs()); }
  function esc(x) {
    return String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function mmss(s) { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  return { fnv, slot, pinFor, checkPin, slotEnd, esc, mmss };
})();
