/**
 * Nhận bài nộp từ trang luyện phỏng vấn Đan Mạch.
 * - Ghi 1 dòng vào trang tính "Bài nộp"
 * - Lưu file ghi âm vào thư mục Google Drive "Bai nop PV Dan Mach"
 * Cách cài: xem README.md, mục 3.
 */
const FOLDER_NAME = 'Bai nop PV Dan Mach';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Bài nộp');
  if (!sh) {
    sh = ss.insertSheet('Bài nộp');
    sh.appendRow(['Thời gian nộp', 'Họ tên', 'Nhóm', 'Đề', 'Thời lượng', 'Số lần rời trang', 'Chi tiết rời trang', 'File ghi âm', 'Mốc thời gian từng câu']);
    sh.setFrozenRows(1);
  }
  let link = '';
  if (d.audio) {
    const it = DriveApp.getFoldersByName(FOLDER_NAME);
    const folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
    const blob = Utilities.newBlob(Utilities.base64Decode(d.audio), 'audio/webm', d.fileName || 'bai_nop.webm');
    link = folder.createFile(blob).getUrl();
  }
  sh.appendRow([new Date(), d.name, d.group, d.code, d.duration, d.leaves, d.leaveLog, link, d.stamps]);
  return ContentService.createTextOutput('ok');
}
