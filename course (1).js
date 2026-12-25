/* LỘ TRÌNH 4 BUỔI – dùng chung cho mọi khóa, không ghi ngày. Cô sửa nội dung, bài tập ở đây */
window.COURSE = {
  time: '20h45 – 22h45 · Zoom',
  dueRule: 'Học buổi nào → nộp BTVN trước 20h45 hôm học buổi sau',
  dueShort: 'trước 20h45 hôm học buổi sau',
  lastDue: 'trước 20h45, 2 ngày sau Buổi 4 (hoặc theo hẹn của cô)',
  rules: 'Tham gia 100% · Nộp BTVN trước 20h45 hôm học buổi sau – bài quá hạn cô không chữa · Tài liệu bảo mật nội bộ, không chia sẻ cho bất kỳ ai.',
  sessions: [
    {
      n: 1, title: 'Thông tin cá nhân, đời sống, trường & học online',
      goal: 'Giới thiệu bản thân trôi chảy; trả lời đúng, khớp giấy tờ các câu về trường, lớp, cách học online.',
      before: ['Đọc Đề cương Buổi 1 và tổng hợp hình thức phỏng vấn VFS (cô gửi trong nhóm).', 'Để sẵn hộ chiếu, giấy xác nhận sinh viên, bảng điểm, hợp đồng thực tập.', 'Mở trang này bằng Chrome/Safari, thử nút 🔊 và ● Ghi âm.'],
      web: [['#m-1', 'Chủ đề 1 – Thông tin cá nhân (15 câu)'], ['#m-2', 'Chủ đề 2 – Trường & chương trình học (19 câu)'], ['#m-3', 'Chủ đề 3 – Học online & thi cử (15 câu)'], ['#bank-A', '68 câu – A. Tên trường, địa chỉ'], ['#bank-B', '68 câu – B. Ngành, lớp, giáo viên'], ['#bank-C', '68 câu – C. Học online'], ['#grammar', 'Ngữ pháp: Present Simple · Câu hỏi Yes/No & Wh-'], ['#vocab', 'Từ vựng: Personal information · My study programme · Studying online']],
      hw: [
        "Hồ sơ của em: Điền đủ thông tin thật theo hộ chiếu, giấy xác nhận SV, bảng điểm, hợp đồng",
        "Chủ đề 1 – Thông tin cá nhân (15 câu): Chế độ \"Tự trả lời\", ghi âm từng câu, nghe lại, bấm Đánh dấu đã luyện",
        "Chủ đề 2 + 3 – Trường & học online (34 câu): Viết câu trả lời thật vào ô \"Câu trả lời của riêng em\"",
        "68 câu trường – mục A, B, C: Lọc ★ Hay hỏi + Bẫy, ghi âm; thuộc tên lớp, mã SV, 3–4 bạn, 3 giáo viên + môn",
        "Từ vựng + Ngữ pháp: Thẻ ghi nhớ: Personal information, My study programme, Studying online · Bài luyện Present Simple + câu hỏi Wh-"
      ],
      submit: 'Gửi cô qua Zalo: file ghi âm 10 câu ★ mục A–C (nút Tải file ghi âm) + ảnh chụp trang Tiến độ.'
    },
    {
      n: 2, title: '9 môn học chuyên môn, hợp đồng & động lực',
      goal: 'Nói đúng tên 9 môn đã học, tên 10 môn còn lại, ngày học – ngày thi – điểm; trả lời khớp hợp đồng; nêu lý do chọn Đan Mạch.',
      before: ['Đọc Đề cương Buổi 2 và 6 ảnh đề phỏng vấn thật.', 'Để sẵn bảng điểm và hợp đồng: giờ làm, lương, ngày nghỉ, địa chỉ trang trại.', 'Nộp xong BTVN Buổi 1.'],
      web: [['#m-4', 'Chủ đề 4 – Hợp đồng thực tập & trang trại (20 câu)'], ['#m-6', 'Chủ đề 6 – Vì sao Đan Mạch (10 câu)'], ['#bank-D', '68 câu – D. Chương trình, học kỳ, mốc thời gian'], ['#bank-E', '68 câu – E. Thi cử & điểm số'], ['#bank-F', '68 câu – F. Nội dung môn học'], ['#grammar', 'Ngữ pháp: Past Simple · Have to/Must · Can · Because/So/But'], ['#vocab', 'Từ vựng: Transcript and contract · Daily farm work · The 9 main subjects']],
      hw: [
        "Chủ đề 4 – Hợp đồng & trang trại (20 câu): Giờ làm, lương, ngày nghỉ, tên chủ trại khớp hợp đồng; ghi âm từng câu",
        "Chủ đề 6 – Vì sao Đan Mạch (10 câu): Chế độ \"Tự trả lời\", ghi âm, so với câu mẫu",
        "68 câu trường – mục D, E, F: Thuộc tên 9 môn đã học + 10 môn còn lại, ngày học xong, ngày thi, điểm từng môn",
        "Chủ đề 5 – 9 môn: phần mở đầu: Mỗi môn trả lời được: tên môn, học khi nào, điểm, học được gì",
        "Từ vựng + Ngữ pháp: Thẻ ghi nhớ: The 9 main subjects, Transcript and contract, Daily farm work, Numbers, dates and grades · Bài luyện Past Simple, Have to/Must, Because/So/But"
      ],
      submit: 'Gửi cô qua Zalo: file ghi âm 5 câu hợp đồng + tên 9 môn và 10 môn còn lại + ảnh chụp trang Tiến độ.'
    },
    {
      n: 3, title: 'Câu hỏi khó + 9 môn chuyên sâu (63 câu)',
      goal: 'Không im lặng, không nói "I don\'t know"; trả lời ngắn, đúng 63 câu kiến thức 9 môn và các câu tình huống khó.',
      before: ['Đọc Đề cương Buổi 3.', 'Nộp xong BTVN Buổi 2.', 'Ôn lại tên 9 môn và bảng điểm.'],
      web: [['#m-7', 'Chủ đề 7 – Câu hỏi khó & tình huống (13 câu)'], ['#m-5', 'Chủ đề 5 – Kiến thức 9 môn (63 câu)'], ['#practice', 'Phỏng vấn thử ngẫu nhiên 12 câu'], ['#grammar', 'Ngữ pháp: Present Perfect · Will/going to'], ['#vocab', 'Từ vựng: Biosecurity · Breeding · Veterinary medicines · Subject knowledge']],
      hw: [
        "Chủ đề 5 – Kiến thức 9 môn (63 câu): Chia 2 ngày, chế độ \"Tự trả lời\": trả lời trước rồi mới xem mẫu",
        "Chủ đề 7 – Câu hỏi khó (13 câu): Ghi âm, trả lời bình tĩnh, đúng sự thật, không nói \"I don't know\"",
        "Phỏng vấn thử ngẫu nhiên: 1 lượt 12 câu, nghe lại bản ghi, tự chấm theo phiếu",
        "68 câu trường – ôn lại câu Bẫy: Lọc \"Bẫy\", nói lại cả 8 câu không nhìn giấy",
        "Từ vựng + Ngữ pháp: Thẻ ghi nhớ: Subject knowledge, Veterinary medicines, Breeding and farrowing, Biosecurity and anatomy · Bài luyện Present Perfect, Will/going to"
      ],
      submit: 'Gửi cô qua Zalo: file ghi âm 10 câu môn học (mỗi môn ít nhất 1 câu) + 3 câu khó + ảnh chụp trang Tiến độ.'
    },
    {
      n: 4, title: 'Mock interview toàn phần & chấm điểm',
      goal: 'Làm bài phỏng vấn thử 25 câu như thật; biết câu nào cần sửa và luyện đến khi đạt.',
      before: ['Không có tài liệu mới – ôn lại Buổi 1–3.', 'Bật camera, ngồi nơi yên tĩnh, đủ sáng, cắm sạc.', 'Thử micro: vào Phỏng vấn thử, làm 2–3 câu.'],
      web: [['#test', 'Bài kiểm tra theo mã đề (cô đọc mã + PIN trên lớp)'], ['#practice', 'Phỏng vấn thử ngẫu nhiên'], ['#m-8', 'Chủ đề 8 – Kế hoạch tương lai (8 câu)'], ['#report', 'Tiến độ – câu đã đánh dấu ★']],
      hw: [
        "Sửa lỗi sau Mock: Mở lại các câu cô chữa chưa đạt, ghi âm lại câu đã sửa, đánh dấu ★",
        "Phỏng vấn thử ngẫu nhiên – 2 lượt/ngày: Mở camera, không nhìn giấy, tự chấm; đến ngày phỏng vấn",
        "Bài kiểm tra theo mã đề: Nhắn cô xin mã đề + PIN, làm 25 câu, bài tự gửi về cô chấm",
        "Chủ đề 8 – Kế hoạch tương lai (8 câu): Ghi âm, nói rõ sẽ quay về Việt Nam sau thực tập",
        "Ôn tổng trên web: Tiến độ: luyện hết câu còn thiếu ở 8 chủ đề · Từ vựng: Challenges and future plans, Survival phrases"
      ],
      submit: 'Gửi cô qua Zalo: file ghi âm các câu đã sửa + ảnh chụp trang Tiến độ. Có lịch phỏng vấn thì báo cô ngay.'
    }
  ]
};
