/* LỘ TRÌNH 4 BUỔI – cô sửa ngày, nội dung, bài tập ở đây */
window.COURSE = {
  groups: {
    '1': { name: 'Nhóm 1', dates: ['2026-12-15', '2026-12-17', '2026-12-19', '2026-12-21'], due: ['2026-12-17', '2026-12-19', '2026-12-21', '2026-12-23'] },
    '2': { name: 'Nhóm 2', dates: ['2026-12-22', '2026-12-24', '2026-12-26', '2026-12-28'], due: ['2026-12-24', '2026-12-26', '2026-12-28', '2026-12-30'] }
  },
  time: '20h45 – 22h45 · Zoom',
  dueTime: '20:45',
  rules: 'Tham gia 100% · Nộp bài trước 20h45 ngày hạn – bài quá hạn cô không chữa · Tài liệu bảo mật nội bộ, không chia sẻ cho bất kỳ ai.',
  sessions: [
    {
      n: 1, title: 'Thông tin cá nhân, đời sống, trường & học online',
      goal: 'Giới thiệu bản thân trôi chảy; trả lời đúng, khớp giấy tờ các câu về trường, lớp, cách học online.',
      before: ['Đọc Đề cương Buổi 1 và tổng hợp hình thức phỏng vấn VFS (cô gửi trong nhóm).', 'Để sẵn hộ chiếu, giấy xác nhận sinh viên, bảng điểm, hợp đồng thực tập.', 'Mở trang này bằng Chrome/Safari, thử nút 🔊 và ● Ghi âm.'],
      web: [['#m-1', 'Chủ đề 1 – Thông tin cá nhân (15 câu)'], ['#m-2', 'Chủ đề 2 – Trường & chương trình học (19 câu)'], ['#m-3', 'Chủ đề 3 – Học online & thi cử (15 câu)'], ['#bank-A', '68 câu – A. Tên trường, địa chỉ'], ['#bank-B', '68 câu – B. Ngành, lớp, giáo viên'], ['#bank-C', '68 câu – C. Học online'], ['#grammar', 'Ngữ pháp: Present Simple · Câu hỏi Yes/No & Wh-'], ['#vocab', 'Từ vựng: Personal information · My study programme · Studying online']],
      hw: [
        'Điền đầy đủ "Hồ sơ của em" theo giấy xác nhận sinh viên, bảng điểm, hợp đồng.',
        'Luyện 15 câu Chủ đề 1 ở chế độ "Tự trả lời", mỗi câu ghi âm và nghe lại.',
        '68 câu – mục A, B, C (39 câu): thuộc hết câu ★ HAY HỎI, đặc biệt câu BẪY (college, học thay, khoảng cách đến trường).',
        'Thuộc các con số: mã sinh viên, sĩ số lớp, số ngày và số giờ học mỗi tuần.',
        'Học Quizlet Buổi 1 và 10 từ vựng mỗi ngày (Thẻ ghi nhớ + Kiểm tra nhanh).',
        'Làm bài ngữ pháp Present Simple và Câu hỏi Yes/No & Wh-.'
      ],
      submit: 'Bài tập theo ảnh BTVN Buổi 1 + file ghi âm 10 câu ★ (mục A–C) gửi cô qua Zalo.'
    },
    {
      n: 2, title: '9 môn học chuyên môn, hợp đồng & động lực',
      goal: 'Nói đúng tên 9 môn đã học, tên 10 môn còn lại, ngày học – ngày thi – điểm; trả lời khớp hợp đồng; nêu lý do chọn Đan Mạch.',
      before: ['Đọc Đề cương Buổi 2 và 6 ảnh đề phỏng vấn thật.', 'Để sẵn bảng điểm và hợp đồng: giờ làm, lương, ngày nghỉ, địa chỉ trang trại.', 'Nộp xong BTVN Buổi 1.'],
      web: [['#m-4', 'Chủ đề 4 – Hợp đồng thực tập & trang trại (20 câu)'], ['#m-6', 'Chủ đề 6 – Vì sao Đan Mạch (10 câu)'], ['#bank-D', '68 câu – D. Chương trình, học kỳ, mốc thời gian'], ['#bank-E', '68 câu – E. Thi cử & điểm số'], ['#bank-F', '68 câu – F. Nội dung môn học'], ['#grammar', 'Ngữ pháp: Past Simple · Have to/Must · Can · Because/So/But'], ['#vocab', 'Từ vựng: Transcript and contract · Daily farm work · The 9 main subjects']],
      hw: [
        'Luyện 20 câu Chủ đề 4: số giờ, lương, ngày nghỉ, tên chủ trại phải khớp hợp đồng.',
        'Luyện 10 câu Chủ đề 6 – lý do chọn Đan Mạch, chọn ngành.',
        '68 câu – mục D, E, F (29 câu): BẮT BUỘC thuộc tên 10 môn còn lại; phân biệt ngày học xong và ngày thi; đọc điểm đúng ("eight point five").',
        'Nói tên đủ 9 môn đã học, mỗi môn 1 câu giới thiệu – ghi âm 1 lần liền mạch.',
        'Học Quizlet Buổi 2 và từ vựng chủ đề hợp đồng, công việc trang trại.',
        'Làm bài ngữ pháp Past Simple, Have to/Must, Because/So/But.'
      ],
      submit: 'Bài tập theo ảnh BTVN Buổi 2 + file ghi âm: tên 9 môn và 5 câu hợp đồng gửi cô qua Zalo.'
    },
    {
      n: 3, title: 'Câu hỏi khó + 9 môn chuyên sâu (63 câu)',
      goal: 'Không im lặng, không nói "I don\'t know"; trả lời ngắn, đúng 63 câu kiến thức 9 môn và các câu tình huống khó.',
      before: ['Đọc Đề cương Buổi 3.', 'Nộp xong BTVN Buổi 2.', 'Ôn lại tên 9 môn và bảng điểm.'],
      web: [['#m-7', 'Chủ đề 7 – Câu hỏi khó & tình huống (13 câu)'], ['#m-5', 'Chủ đề 5 – Kiến thức 9 môn (63 câu)'], ['#practice', 'Phỏng vấn thử ngẫu nhiên 12 câu'], ['#grammar', 'Ngữ pháp: Present Perfect · Will/going to'], ['#vocab', 'Từ vựng: Biosecurity · Breeding · Veterinary medicines · Subject knowledge']],
      hw: [
        'Chủ đề 5 (63 câu): chia 2 ngày, mỗi ngày 4–5 môn; trả lời không nhìn đáp án rồi mới so mẫu.',
        'Luyện 13 câu khó Chủ đề 7 – trả lời bình tĩnh, đúng sự thật.',
        'Làm 1 lượt Phỏng vấn thử ngẫu nhiên, nghe lại và tự chấm theo phiếu.',
        'Học Quizlet Buổi 3 và từ vựng chuyên ngành.',
        'Làm bài ngữ pháp Present Perfect.'
      ],
      submit: 'Bài tập theo ảnh BTVN Buổi 3 + file ghi âm 10 câu môn học (mỗi môn ít nhất 1 câu) gửi cô qua Zalo.'
    },
    {
      n: 4, title: 'Mock interview toàn phần & chấm điểm',
      goal: 'Làm bài phỏng vấn thử 25 câu như thật; biết câu nào cần sửa và luyện đến khi đạt.',
      before: ['Không có tài liệu mới – ôn lại Buổi 1–3.', 'Bật camera, ngồi nơi yên tĩnh, đủ sáng, cắm sạc.', 'Thử micro: vào Phỏng vấn thử, làm 2–3 câu.'],
      web: [['#test', 'Bài kiểm tra theo mã đề (cô đọc mã + PIN trên lớp)'], ['#practice', 'Phỏng vấn thử ngẫu nhiên'], ['#m-8', 'Chủ đề 8 – Kế hoạch tương lai (8 câu)'], ['#report', 'Tiến độ – câu đã đánh dấu ★']],
      hw: [
        'Đọc bài chữa cô gửi; luyện lại từng câu "Chưa đạt" và "Một phần" đến khi nói trôi chảy.',
        'Ghi âm lại bản sửa của các câu đó.',
        'Luyện 8 câu Chủ đề 8.',
        'Từ nay đến ngày phỏng vấn: mỗi ngày 2 lượt Phỏng vấn thử, không nhìn giấy, mở camera.',
        'Học Quizlet Buổi 4 và file Trọn bộ tài liệu.'
      ],
      submit: 'Bài tập theo ảnh BTVN Buổi 4 + file ghi âm các câu đã sửa gửi cô qua Zalo. Có lịch phỏng vấn thì báo cô ngay.'
    }
  ]
};
