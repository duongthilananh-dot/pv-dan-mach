/**
 * Nhận dữ liệu từ trang luyện phỏng vấn Đan Mạch.
 * - Bài kiểm tra theo mã đề → trang tính "Bài nộp" + file ghi âm trong Drive
 * - Hoạt động luyện tập → trang tính "Hoạt động" và bảng "Tổng hợp học viên"
 * - Đăng nhập học viên → kiểm tra trang tính "Tài khoản"
 */
const FOLDER_NAME = 'Bai nop PV Dan Mach';

function sheet_(ss, name, header) {
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(header); sh.setFrozenRows(1); sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#0b3550').setFontColor('#ffffff'); }
  return sh;
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  if (d.type === 'activity') {
    const now = new Date();
    sheet_(ss, 'Hoạt động', ['Thời gian', 'Họ tên', 'Nhóm', 'Hoạt động', 'Chi tiết', 'Câu đã luyện', '68 câu đã luyện', 'Từ đã thuộc', 'Lượt PV thử', 'Việc BTVN đã tích'])
      .appendRow([now, d.name, d.group, d.ev, d.detail, d.done, d.b68, d.vocab, d.mocks, d.hw]);
    const sum = sheet_(ss, 'Tổng hợp học viên', ['Họ tên', 'Nhóm', 'Lần cuối vào web', 'Số lần hoạt động', 'Câu đã luyện', '68 câu đã luyện', 'Từ đã thuộc', 'Lượt PV thử', 'Việc BTVN đã tích']);
    const rows = sum.getDataRange().getValues();
    let r = -1;
    for (let i = 1; i < rows.length; i++) if (rows[i][0] === d.name && rows[i][1] === d.group) { r = i + 1; break; }
    if (r < 0) sum.appendRow([d.name, d.group, now, 1, d.done, d.b68, d.vocab, d.mocks, d.hw]);
    else sum.getRange(r, 3, 1, 7).setValues([[now, (rows[r - 1][3] || 0) + 1, d.done, d.b68, d.vocab, d.mocks, d.hw]]);
    return ContentService.createTextOutput('ok');
  }

  const sh = sheet_(ss, 'Bài nộp', ['Thời gian nộp', 'Họ tên', 'Nhóm', 'Đề', 'Thời lượng', 'Số lần rời trang', 'Chi tiết rời trang', 'File ghi âm', 'Mốc thời gian từng câu']);
  let link = '';
  if (d.audio) {
    const it = DriveApp.getFoldersByName(FOLDER_NAME);
    const folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
    const blob = Utilities.newBlob(Utilities.base64Decode(d.audio), d.mime || 'audio/webm', d.fileName || 'bai_nop.webm');
    link = folder.createFile(blob).getUrl();
  }
  sh.appendRow([new Date(), d.name, d.group, d.code, d.duration, d.leaves, d.leaveLog, link, d.stamps]);
  return ContentService.createTextOutput('ok');
}

/* Đăng nhập học viên: kiểm tra tab "Tài khoản" (cô thêm/khóa học viên ở đây) */
function doGet(e) {
  const p = e.parameter || {};
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  if (p.action !== 'login') return out({ ok: false, msg: 'Yêu cầu không hợp lệ.' });
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = sheet_(ss, 'Tài khoản', ['Tên đăng nhập', 'Mật khẩu', 'Họ tên', 'Nhóm', 'Trạng thái (Mở/Khóa)', 'Lần đăng nhập cuối']);
  if (sh.getLastRow() < 2) sh.appendRow(['thu', '1234', 'Học viên thử', 'Thử', 'Mở', '']);
  const rows = sh.getDataRange().getValues();
  const u = String(p.u || '').trim().toLowerCase(), pw = String(p.p || '').trim();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() !== u) continue;
    if (String(rows[i][1]).trim() !== pw) return out({ ok: false, msg: 'Sai mật khẩu.' });
    if (String(rows[i][4]).trim().toLowerCase() !== 'mở') return out({ ok: false, msg: 'Tài khoản đã bị khóa. Liên hệ cô Lan Anh.' });
    sh.getRange(i + 1, 6).setValue(new Date());
    return out({ ok: true, name: rows[i][2], group: rows[i][3] });
  }
  return out({ ok: false, msg: 'Không có tên đăng nhập này. Liên hệ cô Lan Anh.' });
}
