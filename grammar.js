/* Ngữ pháp A2 dùng trong phỏng vấn – mỗi điểm có giải thích, ví dụ và 5 bài tập */
window.GRAMMAR = [
  {
    t: 'Present Simple – Hiện tại đơn',
    vi: 'Dùng để nói về thói quen, sự thật, lịch học, lịch làm việc. Với he/she/it, động từ thêm -s/-es.',
    f: 'I/You/We/They + V · He/She/It + V-s · Phủ định: don\'t/doesn\'t + V · Hỏi: Do/Does + S + V?',
    ex: ['I study online every day.', 'My school is in Thai Nguyen Province.', 'The teacher checks our cameras on Zoom.'],
    q: [
      ['I ___ online from Monday to Saturday.', ['study', 'studies', 'studying'], 0],
      ['My teacher ___ our cameras in every class.', ['check', 'checks', 'checking'], 1],
      ['___ you study on a laptop?', ['Do', 'Does', 'Are'], 0],
      ['She ___ have any relatives in Denmark.', ["don't", "doesn't", "isn't"], 1],
      ['My program ___ 19 subjects.', ['have', 'has', 'having'], 1]
    ]
  },
  {
    t: 'Past Simple – Quá khứ đơn',
    vi: 'Dùng cho việc đã xảy ra và kết thúc, có thời gian rõ (yesterday, last year, in 2025). Động từ có quy tắc thêm -ed; bất quy tắc phải học thuộc (eat → ate, go → went).',
    f: 'S + V2/V-ed · Phủ định: didn\'t + V · Hỏi: Did + S + V?',
    ex: ['I started my program in September 2025.', 'Yesterday I ate rice and fish.', 'I found this internship on Facebook.'],
    q: [
      ['Yesterday I ___ noodles and vegetables.', ['eat', 'ate', 'eaten'], 1],
      ['I ___ my program in 2025.', ['start', 'started', 'starting'], 1],
      ['___ you finish your last exam in May?', ['Do', 'Did', 'Have'], 1],
      ['I ___ this internship on TikTok.', ['find', 'found', 'finded'], 1],
      ['I bought new shoes two months ___.', ['before', 'ago', 'since'], 1]
    ]
  },
  {
    t: 'Present Perfect – Hiện tại hoàn thành',
    vi: 'Dùng cho việc đã xảy ra nhưng còn liên quan đến hiện tại, không nói rõ khi nào: kinh nghiệm, số môn đã học xong, việc làm từ một mốc đến nay.',
    f: 'S + have/has + V3 · Phủ định: haven\'t/hasn\'t + V3 · since + mốc, for + khoảng thời gian',
    ex: ['I have finished 9 subjects.', 'I haven\'t been to the campus.', 'Since my exams, I have studied English every day.'],
    q: [
      ['I ___ finished 9 subjects.', ['has', 'have', 'am'], 1],
      ['I haven\'t ___ to the campus.', ['go', 'been', 'went'], 1],
      ['I have studied English ___ September.', ['for', 'since', 'ago'], 1],
      ['Have you ever ___ a pig?', ['feed', 'fed', 'feeding'], 1],
      ['I ___ my last exam yesterday.', ['have taken', 'took', 'take'], 1]
    ]
  },
  {
    t: 'Future – Will / Be going to',
    vi: 'Will + V: sẽ (dự đoán, quyết định, lời hứa). Be going to + V: dự định đã có kế hoạch. Dùng nhiều khi nói về công việc ở trang trại và kế hoạch sau thực tập.',
    f: 'S + will + V · S + am/is/are going to + V',
    ex: ['I will feed the pigs and clean the barn.', 'After the internship, I am going to finish my program.', 'I will come back to Vietnam.'],
    q: [
      ['I will ___ care of the cows.', ['take', 'takes', 'taking'], 0],
      ['After the internship, I am going ___ my studies.', ['finish', 'to finish', 'finishing'], 1],
      ['I ___ stay in Denmark for 18 months.', ['will', 'am', 'going'], 0],
      ['I will ___ about 13,000 DKK a month.', ['earn', 'earns', 'earning'], 0],
      ['I won\'t ___ in Denmark after the internship.', ['stay', 'stays', 'staying'], 0]
    ]
  },
  {
    t: 'Can / Can\'t – Khả năng',
    vi: 'Can + V: có thể; can\'t + V: không thể. Nghe kỹ âm T cuối của can\'t trong câu hỏi.',
    f: 'S + can/can\'t + V · Can + S + V?',
    ex: ['I can feed animals and clean the barn.', 'No, someone else can\'t study in my place.', 'Why can\'t you get this experience in Vietnam?'],
    q: [
      ['Someone else ___ study in my place.', ['can', "can't", 'must'], 1],
      ['I can ___ a little Danish.', ['speak', 'speaks', 'speaking'], 0],
      ['___ you repeat that, please?', ['Could', 'Do', 'Are'], 0],
      ['I can use a translation app ___ I don\'t understand.', ['if', 'but', 'so'], 0],
      ['Can you ___ your surname?', ['spell', 'spells', 'spelling'], 0]
    ]
  },
  {
    t: 'Have to / Must – Phải',
    vi: 'Have to / must + V: phải làm gì. Dùng khi nói về quy định trang trại, điều kiện tham gia, nhiệm vụ.',
    f: 'S + have to/has to + V · S + must + V',
    ex: ['I must be in good health.', 'I have to follow biosecurity rules.', 'I still have to complete all my subjects.'],
    q: [
      ['I ___ follow the farm rules.', ['must', 'musts', 'must to'], 0],
      ['She ___ to wear boots on the farm.', ['have', 'has', 'having'], 1],
      ['I must ___ in good health.', ['be', 'am', 'being'], 0],
      ['We have to ___ our hands.', ['wash', 'washes', 'washing'], 0],
      ['I still ___ to complete all my subjects.', ['have', 'has', 'must'], 0]
    ]
  },
  {
    t: 'Because / So / But – Nối ý',
    vi: 'Because: vì (nêu lý do) · So: nên (nêu kết quả) · But: nhưng (ý trái ngược). Giúp câu trả lời có lý do, dài và tự nhiên hơn.',
    f: 'Ý chính + because + lý do · Lý do + so + kết quả · Ý 1 + but + ý 2',
    ex: ['I chose Denmark because it has modern farms.', 'I study online, so I haven\'t been to the campus.', 'My house is small, but it is comfortable.'],
    q: [
      ['I love animals, ___ I chose Veterinary Medicine.', ['because', 'so', 'but'], 1],
      ['I chose Denmark ___ it has modern farms.', ['because', 'so', 'but'], 0],
      ['I study online, ___ I have seen photos of my school.', ['because', 'but', 'so'], 1],
      ['I keep my camera on ___ the teacher can see me.', ['so', 'but', 'or'], 0],
      ['It is cold in Denmark, ___ I will buy warm clothes.', ['because', 'so', 'but'], 1]
    ]
  },
  {
    t: 'Câu hỏi Yes/No và Wh- – Trả lời đúng dạng',
    vi: 'Câu Yes/No (Do/Are/Can/Have…?): trả lời Yes hoặc No TRƯỚC, rồi thêm 1 ý. Câu Wh- (What/Where/When/How many…?): trả lời đúng thông tin được hỏi: Where → nơi chốn, When → thời gian, How many → con số.',
    f: 'Do you…? → Yes, I do. / No, I don\'t. · Where…? → at/in + nơi chốn · How many hours…? → số giờ',
    ex: ['Have you finished all your classes? – No, I haven\'t. I have finished 9 subjects.', 'Where will you stay? – In a house on the farm.', 'How many days off? – One day a week.'],
    q: [
      ['"Will the internship count?" → bắt đầu bằng:', ['It is counted…', 'I don\'t know.', '18 months.'], 0],
      ['"Where will you stay?" hỏi về:', ['thời gian', 'chỗ ở', 'lương'], 1],
      ['"How many days off?" trả lời:', ['37 hours.', 'One day a week.', 'In Denmark.'], 1],
      ['"Do you have any relatives in Denmark?" →', ["No, I don't.", 'No, I haven\'t relatives.', 'No, I not.'], 0],
      ['"What is your duty?" hỏi về:', ['nhiệm vụ', 'ngày nghỉ', 'chi phí'], 0]
    ]
  }
];
