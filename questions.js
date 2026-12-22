/* Ngân hàng câu hỏi luyện phỏng vấn – sửa nội dung trực tiếp trong file này */
window.MODULES=[{"id": 1, "en": "Personal Information", "vi": "Thông tin cá nhân"}, {"id": 2, "en": "School & Study Program", "vi": "Trường & chương trình học"}, {"id": 3, "en": "Online Study & Exams", "vi": "Học online & thi cử"}, {"id": 4, "en": "Internship Contract & Farm", "vi": "Hợp đồng thực tập & trang trại"}, {"id": 5, "en": "The 9 Main Subjects", "vi": "Kiến thức 9 môn chuyên ngành"}, {"id": 6, "en": "Why Denmark & Experience", "vi": "Vì sao Đan Mạch & kinh nghiệm"}, {"id": 7, "en": "Hard & Situational Questions", "vi": "Câu hỏi khó & tình huống"}, {"id": 8, "en": "Future Plans", "vi": "Kế hoạch tương lai"}];
window.QUESTIONS=[
{
"m": 1,
"en": "Can you introduce yourself?",
"vi": "Bạn giới thiệu bản thân được không?",
"a": "My name is {fullName}. I am {age} years old. I come from {hometown}. I am a student of Veterinary Medicine at {school}. I am a hard-working and responsible person.",
"av": "Tên em là {fullName}. Em {age} tuổi. Em đến từ {hometown}. Em là sinh viên ngành Thú y tại {school}. Em là người chăm chỉ và có trách nhiệm.",
"v": "hard-working: chăm chỉ; responsible: có trách nhiệm",
"f": [
"Where do you live now?",
"What is your major?"
],
"t": "Nói đúng tên trường như trên giấy xác nhận bản tiếng Anh.",
"d": 45,
"id": 1
},
{
"m": 1,
"en": "What is your full name?",
"vi": "Họ tên đầy đủ của bạn là gì?",
"a": "My full name is {fullName}.",
"av": "Họ tên đầy đủ của em là {fullName}.",
"v": "full name: họ tên đầy đủ",
"f": [
"Can you spell your surname?"
],
"t": "",
"d": 10,
"id": 2
},
{
"m": 1,
"en": "What is your surname? Can you spell it?",
"vi": "Họ của bạn là gì? Đánh vần được không?",
"a": "My surname is {surname}. It is spelled {surnameSpell}.",
"av": "Họ của em là {surname}, đánh vần là {surnameSpell}.",
"v": "surname: họ; first name: tên; spell: đánh vần",
"f": [
"What is your first name?"
],
"t": "Surname = HỌ (Nguyễn, Trần…), first name = TÊN. Đừng nhầm hai từ này.",
"d": 15,
"id": 3
},
{
"m": 1,
"en": "What is your date of birth?",
"vi": "Ngày sinh của bạn là gì?",
"a": "My date of birth is {dob}.",
"av": "Ngày sinh của em là {dob}.",
"v": "date of birth: ngày tháng năm sinh",
"f": [
"How old are you?"
],
"t": "Nói đúng như hộ chiếu. Kiểm tra kỹ NĂM sinh.",
"d": 10,
"id": 4
},
{
"m": 1,
"en": "Where do you live now?",
"vi": "Hiện bạn sống ở đâu?",
"a": "I live in {address}. I live with my family.",
"av": "Em sống ở {address}. Em sống cùng gia đình.",
"v": "live with: sống cùng",
"f": [
"Can you spell the name of your town?",
"Is it far from your school?"
],
"t": "Học đánh vần địa chỉ của mình.",
"d": 15,
"id": 5
},
{
"m": 1,
"en": "Where are you from?",
"vi": "Bạn đến từ đâu?",
"a": "I am from {hometown}, Vietnam.",
"av": "Em đến từ {hometown}, Việt Nam.",
"v": "hometown: quê nhà",
"f": [
"What is your hometown famous for?"
],
"t": "Nếu quê khác nơi đang ở, nói cả hai: I'm from …, but now I live in …",
"d": 10,
"id": 6
},
{
"m": 1,
"en": "Tell me about your family.",
"vi": "Kể về gia đình bạn.",
"a": "There are {familySize} people in my family. My parents are farmers. They raise pigs and chickens. I often help them on the farm.",
"av": "Gia đình em có {familySize} người. Bố mẹ em là nông dân, nuôi lợn và gà. Em thường giúp bố mẹ ở trang trại.",
"v": "raise: nuôi; farmer: nông dân",
"f": [
"What do your parents do?",
"Do you have any brothers or sisters?"
],
"t": "Chỉ nói đúng sự thật về gia đình mình.",
"d": 30,
"id": 7
},
{
"m": 1,
"en": "Do you have any relatives in Denmark?",
"vi": "Bạn có người thân ở Đan Mạch không?",
"a": "No, I don't have any relatives in Denmark.",
"av": "Không, em không có người thân nào ở Đan Mạch.",
"v": "relative: người thân",
"f": [
"Do you know anyone in Denmark?"
],
"t": "Ngữ pháp đúng: I don't have any relatives (KHÔNG nói \"I haven't relatives\").",
"d": 10,
"id": 8
},
{
"m": 1,
"en": "Are you married?",
"vi": "Bạn đã kết hôn chưa?",
"a": "No, I am single.",
"av": "Chưa, em còn độc thân.",
"v": "single: độc thân; married: đã kết hôn",
"f": [],
"t": "Nói đúng thực tế.",
"d": 10,
"id": 9
},
{
"m": 1,
"en": "What do you do in your free time?",
"vi": "Lúc rảnh bạn làm gì?",
"a": "In my free time, I study English and help my parents on the farm. At the weekend, I sometimes play badminton with my friends.",
"av": "Lúc rảnh em học tiếng Anh và giúp bố mẹ ở trang trại. Cuối tuần em thỉnh thoảng chơi cầu lông với bạn.",
"v": "free time: thời gian rảnh; at the weekend: cuối tuần",
"f": [
"How often do you do that?"
],
"t": "",
"d": 30,
"id": 10
},
{
"m": 1,
"en": "Describe your house.",
"vi": "Miêu tả ngôi nhà của bạn.",
"a": "My house is small but comfortable. It has a living room, two bedrooms and a kitchen. There is a small garden in front of it.",
"av": "Nhà em nhỏ nhưng thoải mái, có một phòng khách, hai phòng ngủ và một bếp. Phía trước có một khu vườn nhỏ.",
"v": "living room: phòng khách; bedroom: phòng ngủ",
"f": [
"How many rooms are there?"
],
"t": "Dùng \"bedroom\", không nói \"sleeping room\".",
"d": 30,
"id": 11
},
{
"m": 1,
"en": "What did you eat yesterday?",
"vi": "Hôm qua bạn ăn gì?",
"a": "Yesterday I ate rice, fish and vegetables for dinner. My mum cooked it.",
"av": "Hôm qua em ăn cơm, cá và rau vào bữa tối. Mẹ em nấu.",
"v": "ate (quá khứ của eat): đã ăn",
"f": [
"What is your favourite food?"
],
"t": "Câu hỏi quá khứ → trả lời bằng quá khứ: ate, cooked.",
"d": 20,
"id": 12
},
{
"m": 1,
"en": "What is your favourite food? Describe it.",
"vi": "Món ăn yêu thích của bạn? Miêu tả nó.",
"a": "My favourite food is fried chicken with fish sauce. It is crispy, salty and a little sweet. My mum often cooks it at the weekend.",
"av": "Món em thích nhất là gà chiên nước mắm. Món này giòn, mặn và hơi ngọt. Mẹ em hay nấu vào cuối tuần.",
"v": "crispy: giòn; salty: mặn; sweet: ngọt",
"f": [
"Can you cook it?"
],
"t": "Miêu tả = 2–3 tính từ (vị, cách nấu) + ai nấu.",
"d": 30,
"id": 13
},
{
"m": 1,
"en": "What colour is your shirt today?",
"vi": "Hôm nay áo bạn màu gì?",
"a": "I am wearing a white shirt today.",
"av": "Hôm nay em mặc áo sơ mi trắng.",
"v": "wear: mặc",
"f": [],
"t": "Câu kiểm tra phản xạ: trả lời ngay, nhìn đúng áo mình đang mặc.",
"d": 10,
"id": 14
},
{
"m": 1,
"en": "Do you have any pets?",
"vi": "Bạn có nuôi thú cưng không?",
"a": "Yes, I have a dog. It is friendly. I feed it and play with it every day.",
"av": "Có, em nuôi một con chó. Nó rất thân thiện. Ngày nào em cũng cho nó ăn và chơi với nó.",
"v": "pet: thú cưng; feed: cho ăn",
"f": [
"What is its name?"
],
"t": "",
"d": 20,
"id": 15
},
{
"m": 2,
"en": "Which school are you studying at?",
"vi": "Bạn đang học trường nào?",
"a": "I study at {school}. It is a {schoolType}, not a university.",
"av": "Em học tại {school}. Đó là trường {schoolTypeVi}, không phải trường đại học.",
"v": "college: trường cao đẳng; university: trường đại học",
"f": [
"Where is your school?",
"Can you spell the name of your school?"
],
"t": "Đọc đúng tên tiếng Anh trên giấy xác nhận. Trường của em là college, KHÔNG nói university.",
"d": 20,
"id": 16
},
{
"m": 2,
"en": "Where is your school? What is the address?",
"vi": "Trường bạn ở đâu? Địa chỉ là gì?",
"a": "My school is in {schoolProvince}. The address is {schoolAddress}.",
"av": "Trường em ở {schoolProvince}. Địa chỉ là {schoolAddress}.",
"v": "address: địa chỉ; province: tỉnh",
"f": [
"How far is it from your home?"
],
"t": "Thuộc đúng tỉnh và địa chỉ trên giấy xác nhận.",
"d": 20,
"id": 17
},
{
"m": 2,
"en": "Is your school a university or a college?",
"vi": "Trường bạn là đại học hay cao đẳng?",
"a": "It is a {schoolType}, not a university.",
"av": "Đó là trường {schoolTypeVi}, không phải đại học.",
"v": "",
"f": [
"What is the difference between a college and a university?"
],
"t": "Đây là câu từng làm học viên bị đánh giá thấp. Trả lời chắc chắn.",
"d": 10,
"id": 18
},
{
"m": 2,
"en": "What is the difference between a college and a university?",
"vi": "Cao đẳng và đại học khác nhau thế nào?",
"a": "A college program is shorter and more practical. A university program is longer, usually four years, and more academic.",
"av": "Chương trình cao đẳng ngắn hơn và thực hành nhiều hơn. Chương trình đại học dài hơn, thường bốn năm, và nặng về học thuật hơn.",
"v": "practical: thực hành; academic: học thuật",
"f": [],
"t": "",
"d": 30,
"id": 19
},
{
"m": 2,
"en": "Who is the principal of your school?",
"vi": "Hiệu trưởng trường bạn là ai?",
"a": "The principal of my school is {principal}.",
"av": "Hiệu trưởng trường em là {principal}.",
"v": "principal / rector: hiệu trưởng",
"f": [
"Who signed your confirmation letter?"
],
"t": "Nói đúng như trên giấy xác nhận.",
"d": 10,
"id": 20
},
{
"m": 2,
"en": "What is your major?",
"vi": "Bạn học chuyên ngành gì?",
"a": "My major is Veterinary Medicine.",
"av": "Chuyên ngành của em là Thú y.",
"v": "major: chuyên ngành; veterinary: thú y",
"f": [
"Why did you choose this major?"
],
"t": "Đọc rõ: VÉT-trơ-nơ-ri.",
"d": 10,
"id": 21
},
{
"m": 2,
"en": "Why did you choose Veterinary Medicine?",
"vi": "Vì sao bạn chọn ngành Thú y?",
"a": "Because I love animals. My family raises pigs and chickens, so I want to learn how to keep animals healthy.",
"av": "Vì em yêu động vật. Gia đình em nuôi lợn và gà nên em muốn học cách giữ cho vật nuôi khỏe mạnh.",
"v": "",
"f": [
"What do you like most about your major?"
],
"t": "Gắn lý do với kinh nghiệm thật của gia đình.",
"d": 30,
"id": 22
},
{
"m": 2,
"en": "When did you start your program?",
"vi": "Bạn bắt đầu chương trình học khi nào?",
"a": "I started my program in {startDate}.",
"av": "Em bắt đầu chương trình học vào {startDate}.",
"v": "start: bắt đầu; enrol: nhập học",
"f": [
"When will you finish?"
],
"t": "Nói đúng ngày trên giấy xác nhận sinh viên.",
"d": 15,
"id": 23
},
{
"m": 2,
"en": "When will you finish your program?",
"vi": "Khi nào bạn học xong?",
"a": "The latest time to finish my program is {endDate}. I will finish my remaining subjects after the internship.",
"av": "Thời hạn muộn nhất để hoàn thành chương trình là {endDate}. Em sẽ học nốt các môn còn lại sau kỳ thực tập.",
"v": "remaining: còn lại",
"f": [
"How long is your program?"
],
"t": "",
"d": 20,
"id": 24
},
{
"m": 2,
"en": "How many subjects and credits does your program have?",
"vi": "Chương trình của bạn có bao nhiêu môn và tín chỉ?",
"a": "My program has {subjectsTotal} subjects and {credits} credits in total.",
"av": "Chương trình của em có tổng cộng {subjectsTotal} môn và {credits} tín chỉ.",
"v": "credit: tín chỉ; in total: tổng cộng",
"f": [
"How many subjects have you finished?"
],
"t": "Con số 9 là số môn chuyên ngành để ôn, không phải tổng số môn.",
"d": 15,
"id": 25
},
{
"m": 2,
"en": "Have you finished your theory course?",
"vi": "Bạn đã học xong lý thuyết chưa?",
"a": "Not yet. I have finished {subjectsDone} subjects. I still have some subjects left, and I will study them after my internship.",
"av": "Chưa ạ. Em đã học xong {subjectsDone} môn. Em vẫn còn một số môn và sẽ học sau kỳ thực tập.",
"v": "not yet: chưa; left: còn lại",
"f": [
"Which subjects have you finished?"
],
"t": "KHÔNG BAO GIỜ nói \"I finished my theory course\" nếu bảng điểm chưa đủ môn.",
"d": 25,
"id": 26
},
{
"m": 2,
"en": "Which year are you in?",
"vi": "Bạn là sinh viên năm mấy?",
"a": "I am a first-year student.",
"av": "Em là sinh viên năm nhất.",
"v": "first-year student: sinh viên năm nhất",
"f": [],
"t": "Theo hướng dẫn của trung tâm: trả lời sinh viên năm đầu.",
"d": 10,
"id": 27
},
{
"m": 2,
"en": "What is your student ID number?",
"vi": "Mã số sinh viên của bạn là gì?",
"a": "My student ID number is {studentId}.",
"av": "Mã số sinh viên của em là {studentId}.",
"v": "student ID: mã số sinh viên",
"f": [],
"t": "Thuộc lòng và đọc từng chữ số rõ ràng.",
"d": 10,
"id": 28
},
{
"m": 2,
"en": "How many students are there in your school?",
"vi": "Trường bạn có bao nhiêu sinh viên?",
"a": "I'm not sure about the exact number because I study online. My school has many programs and many majors, so there are a lot of students. In my class, there are about {classSize} students.",
"av": "Em không chắc con số chính xác vì em học online. Trường có nhiều hệ đào tạo và nhiều ngành nên có rất nhiều sinh viên. Lớp em có khoảng {classSize} sinh viên.",
"v": "exact number: con số chính xác",
"f": [
"How many students are in your class?"
],
"t": "Không đoán một con số tổng; nói sĩ số lớp mình.",
"d": 30,
"id": 29
},
{
"m": 2,
"en": "Do you have a degree already?",
"vi": "Bạn đã có bằng nào chưa?",
"a": "{degreeAnswer}",
"av": "{degreeAnswerVi}",
"v": "degree: bằng cấp; high school: THPT",
"f": [],
"t": "Chỉ nói văn bằng 2 nếu bảng điểm có môn chuyển điểm/miễn.",
"d": 20,
"id": 30
},
{
"m": 2,
"en": "Who is your coordinator?",
"vi": "Người điều phối của bạn là ai?",
"a": "My coordinator is Mr. Nguyen Van Kien.",
"av": "Người điều phối của em là thầy Nguyễn Văn Kiên.",
"v": "coordinator: người điều phối",
"f": [],
"t": "Không nói \"My name is Kiên\".",
"d": 10,
"id": 31
},
{
"m": 2,
"en": "Can you name some of your teachers?",
"vi": "Bạn kể tên vài giáo viên được không?",
"a": "My teachers are {teachers}. They teach me online on Zoom.",
"av": "Giáo viên của em là {teachers}. Thầy cô dạy em online qua Zoom.",
"v": "",
"f": [],
"t": "Đọc tên chậm, rõ.",
"d": 15,
"id": 32
},
{
"m": 2,
"en": "Can you name some of your classmates?",
"vi": "Kể tên vài bạn cùng lớp.",
"a": "Some of my classmates are {classmates}. We have a Zalo group and help each other with our lessons.",
"av": "Một số bạn cùng lớp của em là {classmates}. Chúng em có nhóm Zalo và giúp nhau học bài.",
"v": "classmate: bạn cùng lớp",
"f": [],
"t": "Học online thì không nói \"đi cà phê cùng bạn\".",
"d": 20,
"id": 33
},
{
"m": 2,
"en": "Have you ever been to your school?",
"vi": "Bạn đã từng đến trường chưa?",
"a": "No, I haven't. I study online, so I haven't been to the campus. But I have seen photos of my school on its website.",
"av": "Chưa ạ. Em học online nên chưa đến trường. Nhưng em đã xem ảnh trường trên website.",
"v": "campus: khuôn viên trường",
"f": [
"Describe your school gate."
],
"t": "Nói thật và thống nhất. Chưa đến thì không tả như đã đến.",
"d": 25,
"id": 34
},
{
"m": 3,
"en": "Do you study at school or online?",
"vi": "Bạn học ở trường hay online?",
"a": "I study online. I join live classes on Zoom at fixed times and use the LMS for lessons and tests.",
"av": "Em học online. Em tham gia lớp trực tiếp trên Zoom theo giờ cố định và dùng LMS để học bài, làm bài kiểm tra.",
"v": "LMS: hệ thống quản lý học tập; fixed time: giờ cố định",
"f": [
"What is LMS?"
],
"t": "Nói rõ: lớp Zoom trực tiếp, giờ cố định – không phải \"học lúc nào cũng được\".",
"d": 25,
"id": 35
},
{
"m": 3,
"en": "What does LMS stand for?",
"vi": "LMS là viết tắt của gì?",
"a": "LMS stands for Learning Management System.",
"av": "LMS là viết tắt của Learning Management System (hệ thống quản lý học tập).",
"v": "stand for: là viết tắt của",
"f": [],
"t": "Đọc chữ L là \"el\".",
"d": 10,
"id": 36
},
{
"m": 3,
"en": "Are your online classes live or recorded?",
"vi": "Lớp online là trực tiếp hay video quay sẵn?",
"a": "They are live classes on Zoom. The teacher teaches and talks with us during the class.",
"av": "Đó là lớp trực tiếp trên Zoom. Giáo viên giảng và trao đổi với chúng em trong giờ học.",
"v": "live: trực tiếp; recorded: quay sẵn",
"f": [
"Can you watch them at any time?"
],
"t": "",
"d": 20,
"id": 37
},
{
"m": 3,
"en": "How many hours do you study a week?",
"vi": "Mỗi tuần bạn học bao nhiêu giờ?",
"a": "I study about {studyHours} hours a week, including Zoom classes and self-study.",
"av": "Em học khoảng {studyHours} giờ một tuần, gồm cả lớp Zoom và tự học.",
"v": "self-study: tự học",
"f": [
"What time do you start?"
],
"t": "Con số phải khớp với lịch học mỗi ngày.",
"d": 15,
"id": 38
},
{
"m": 3,
"en": "What is your study schedule?",
"vi": "Lịch học của bạn thế nào?",
"a": "I usually study from 9 a.m. to 11 a.m. and from 1 p.m. to 4 p.m., from Monday to Saturday.",
"av": "Em thường học từ 9h đến 11h sáng và từ 1h đến 4h chiều, từ thứ Hai đến thứ Bảy.",
"v": "schedule: lịch",
"f": [],
"t": "Thống nhất với số giờ học mỗi tuần.",
"d": 20,
"id": 39
},
{
"m": 3,
"en": "Do you study on a laptop or a phone?",
"vi": "Bạn học bằng laptop hay điện thoại?",
"a": "I usually study on my laptop because the screen is bigger and it is easy to do homework.",
"av": "Em thường học bằng laptop vì màn hình lớn hơn và dễ làm bài tập.",
"v": "",
"f": [],
"t": "",
"d": 15,
"id": 40
},
{
"m": 3,
"en": "How does the school check your attendance?",
"vi": "Trường điểm danh bạn thế nào?",
"a": "The teacher calls our names and checks our cameras on Zoom. The LMS also records when I log in and do my tests.",
"av": "Giáo viên gọi tên và kiểm tra camera trên Zoom. LMS cũng ghi lại khi em đăng nhập và làm bài.",
"v": "attendance: sự chuyên cần, điểm danh; log in: đăng nhập",
"f": [],
"t": "",
"d": 25,
"id": 41
},
{
"m": 3,
"en": "Could someone else study in your place?",
"vi": "Người khác có thể học thay bạn không?",
"a": "No, they can't. I log in with my own student account, and the teacher checks my camera.",
"av": "Không ạ. Em đăng nhập bằng tài khoản sinh viên của riêng em và giáo viên kiểm tra camera.",
"v": "account: tài khoản",
"f": [],
"t": "LUÔN trả lời NO. Đây là câu cực kỳ quan trọng.",
"d": 15,
"id": 42
},
{
"m": 3,
"en": "Do you have to keep your camera on?",
"vi": "Bạn có phải bật camera không?",
"a": "Yes, I keep my camera on in every class so the teacher can see me.",
"av": "Có, em luôn bật camera trong mọi buổi học để giáo viên nhìn thấy em.",
"v": "",
"f": [],
"t": "",
"d": 10,
"id": 43
},
{
"m": 3,
"en": "How do you take your exams?",
"vi": "Bạn thi như thế nào?",
"a": "I take my exams online on the LMS. Some exams are multiple-choice tests and some are essays.",
"av": "Em thi online trên LMS. Có bài thi trắc nghiệm và có bài tự luận.",
"v": "multiple-choice: trắc nghiệm; essay: tự luận",
"f": [
"Have you taken any exams?"
],
"t": "",
"d": 20,
"id": 44
},
{
"m": 3,
"en": "Have you taken any exams so far?",
"vi": "Đến giờ bạn đã thi môn nào chưa?",
"a": "Yes, I have. I have finished the exams for {subjectsDone} subjects, for example {exampleSubject}.",
"av": "Rồi ạ. Em đã thi xong {subjectsDone} môn, ví dụ môn {exampleSubject}.",
"v": "so far: cho đến nay",
"f": [
"Which subject was the most difficult?"
],
"t": "Nói đúng theo bảng điểm.",
"d": 20,
"id": 45
},
{
"m": 3,
"en": "Which subject has your highest score?",
"vi": "Môn nào bạn được điểm cao nhất?",
"a": "My highest score is in {bestSubject}. I got {bestScore}.",
"av": "Môn em được điểm cao nhất là {bestSubject}, em được {bestScore} điểm.",
"v": "highest: cao nhất",
"f": [
"And your lowest score?"
],
"t": "Mở bảng điểm, thuộc môn cao nhất và thấp nhất.",
"d": 15,
"id": 46
},
{
"m": 3,
"en": "What was your last subject, and when did it end?",
"vi": "Môn gần nhất bạn học là gì và kết thúc khi nào?",
"a": "My last subject was {lastSubject}. It ended in {lastSubjectDate}.",
"av": "Môn gần nhất em học là {lastSubject}, kết thúc vào {lastSubjectDate}.",
"v": "",
"f": [],
"t": "Đối chiếu bảng điểm và lịch thi.",
"d": 15,
"id": 47
},
{
"m": 3,
"en": "What have you done since your exams finished?",
"vi": "Từ khi thi xong bạn đã làm gì?",
"a": "Since my exams finished, I have studied English every day, reviewed my veterinary subjects and prepared for my internship.",
"av": "Từ khi thi xong, ngày nào em cũng học tiếng Anh, ôn lại các môn thú y và chuẩn bị cho kỳ thực tập.",
"v": "since: kể từ khi; review: ôn lại",
"f": [],
"t": "Hiện tại hoàn thành: have studied, have prepared.",
"d": 25,
"id": 48
},
{
"m": 3,
"en": "Is there a gap in your studies? Why?",
"vi": "Việc học của bạn có bị gián đoạn không? Vì sao?",
"a": "I am taking a leave of absence to do this internship. After the internship, I will go back to my school and finish my program.",
"av": "Em đang bảo lưu để tham gia kỳ thực tập. Sau kỳ thực tập em sẽ quay lại trường và hoàn thành chương trình.",
"v": "leave of absence: bảo lưu",
"f": [],
"t": "",
"d": 25,
"id": 49
},
{
"m": 4,
"en": "What kind of farm will you work on?",
"vi": "Bạn sẽ làm ở loại trang trại nào?",
"a": "I will work on a {farmType} farm in Denmark.",
"av": "Em sẽ làm ở một trang trại {farmTypeVi} tại Đan Mạch.",
"v": "pig farm: trại lợn; dairy farm: trại bò sữa; poultry farm: trại gia cầm",
"f": [
"What animals will you take care of?"
],
"t": "",
"d": 10,
"id": 50
},
{
"m": 4,
"en": "What is the name of your farm?",
"vi": "Trang trại của bạn tên gì?",
"a": "My farm is called {farmName}.",
"av": "Trang trại của em tên là {farmName}.",
"v": "",
"f": [
"Can you spell it?"
],
"t": "Đọc chậm và đánh vần được tên trại.",
"d": 10,
"id": 51
},
{
"m": 4,
"en": "Where is your farm?",
"vi": "Trang trại của bạn ở đâu?",
"a": "My farm is at {farmAddress}, Denmark.",
"av": "Trang trại của em ở {farmAddress}, Đan Mạch.",
"v": "",
"f": [],
"t": "Thuộc mã bưu chính và tên thị trấn.",
"d": 10,
"id": 52
},
{
"m": 4,
"en": "Who is your employer?",
"vi": "Chủ của bạn là ai?",
"a": "My employer is {owner}, the farm owner.",
"av": "Người sử dụng lao động của em là {owner}, chủ trang trại.",
"v": "employer: người sử dụng lao động; farm owner: chủ trang trại",
"f": [
"Can you spell his name?"
],
"t": "Đọc đúng và đánh vần được tên chủ trại.",
"d": 10,
"id": 53
},
{
"m": 4,
"en": "What will you do on the farm? What is your main duty?",
"vi": "Bạn sẽ làm gì ở trang trại? Nhiệm vụ chính là gì?",
"a": "My main duty is to take care of the {animals}. I will feed them, clean the barn and check their health every day.",
"av": "Nhiệm vụ chính của em là chăm sóc {animalsVi}. Em sẽ cho ăn, dọn chuồng và kiểm tra sức khỏe của chúng hằng ngày.",
"v": "duty: nhiệm vụ; barn: chuồng trại",
"f": [
"What will you do on a normal working day?"
],
"t": "\"Duty\" = nhiệm vụ. Học thuộc từ này.",
"d": 25,
"id": 54
},
{
"m": 4,
"en": "What will you do on a normal working day?",
"vi": "Một ngày làm việc bình thường bạn làm gì?",
"a": "In the morning, I will feed the {animals} and clean the barn. In the afternoon, I will check their health and help my supervisor.",
"av": "Buổi sáng em sẽ cho {animalsVi} ăn và dọn chuồng. Buổi chiều em kiểm tra sức khỏe vật nuôi và giúp người giám sát.",
"v": "supervisor: người giám sát",
"f": [],
"t": "Câu này hỏi về ngày làm ở TRẠI, không phải ngày học ở nhà.",
"d": 30,
"id": 55
},
{
"m": 4,
"en": "How many hours will you work per week?",
"vi": "Mỗi tuần bạn làm bao nhiêu giờ?",
"a": "According to my contract, I will work {hoursWeek} hours a week.",
"av": "Theo hợp đồng, em sẽ làm {hoursWeek} giờ mỗi tuần.",
"v": "according to: theo; contract: hợp đồng",
"f": [
"How many days a week?"
],
"t": "Nói đúng MỘT con số trong hợp đồng, không nói \"30–40\".",
"d": 15,
"id": 56
},
{
"m": 4,
"en": "How many days a week will you work? How many days off?",
"vi": "Mỗi tuần làm mấy ngày? Nghỉ mấy ngày?",
"a": "I will work {daysWeek} days a week, and I will have {daysOff} day(s) off.",
"av": "Em làm {daysWeek} ngày một tuần và được nghỉ {daysOff} ngày.",
"v": "day off: ngày nghỉ",
"f": [],
"t": "",
"d": 15,
"id": 57
},
{
"m": 4,
"en": "How much will you earn?",
"vi": "Bạn sẽ nhận lương bao nhiêu?",
"a": "I will earn about {salary1} DKK a month for the first six months. After that, I will earn about {salary2} DKK a month.",
"av": "Em sẽ nhận khoảng {salary1} DKK/tháng trong 6 tháng đầu, sau đó khoảng {salary2} DKK/tháng.",
"v": "earn: kiếm được; DKK: krone Đan Mạch",
"f": [
"How much after six months?"
],
"t": "Đọc rõ \"thousand\". Phân biệt lương 6 tháng đầu và sau 6 tháng.",
"d": 20,
"id": 58
},
{
"m": 4,
"en": "How long will you stay in Denmark?",
"vi": "Bạn sẽ ở Đan Mạch bao lâu?",
"a": "I will stay in Denmark for {duration} months.",
"av": "Em sẽ ở Đan Mạch {duration} tháng.",
"v": "",
"f": [],
"t": "",
"d": 10,
"id": 59
},
{
"m": 4,
"en": "Where will you stay in Denmark?",
"vi": "Ở Đan Mạch bạn sẽ ở đâu?",
"a": "I will stay in a house provided by the farm owner. I will pay rent.",
"av": "Em sẽ ở trong nhà do chủ trang trại cung cấp. Em sẽ trả tiền thuê.",
"v": "accommodation: chỗ ở; pay rent: trả tiền thuê",
"f": [
"Who will provide your accommodation?"
],
"t": "\"Where will you stay?\" hỏi CHỖ Ở, không hỏi bao lâu.",
"d": 20,
"id": 60
},
{
"m": 4,
"en": "When will your internship start?",
"vi": "Khi nào kỳ thực tập bắt đầu?",
"a": "My internship will start when I get my work and residence permit.",
"av": "Kỳ thực tập sẽ bắt đầu khi em nhận được giấy phép lao động và cư trú.",
"v": "residence permit: giấy phép cư trú",
"f": [],
"t": "",
"d": 15,
"id": 61
},
{
"m": 4,
"en": "Who paid for your application and travel?",
"vi": "Ai trả phí hồ sơ và vé đi lại?",
"a": "{payAnswer}",
"av": "{payAnswerVi}",
"v": "pay for: trả tiền cho",
"f": [],
"t": "Nói đúng thực tế và thống nhất với hồ sơ.",
"d": 15,
"id": 62
},
{
"m": 4,
"en": "Is there any company helping you?",
"vi": "Có công ty nào hỗ trợ bạn không?",
"a": "Yes. CAP-EDU helps me with my documents and the application process.",
"av": "Có ạ. CAP-EDU hỗ trợ em làm giấy tờ và quy trình nộp hồ sơ.",
"v": "application: hồ sơ, đơn",
"f": [],
"t": "",
"d": 15,
"id": 63
},
{
"m": 4,
"en": "How did you find this internship?",
"vi": "Bạn biết đến kỳ thực tập này như thế nào?",
"a": "I found it on the Internet, on Facebook and TikTok. I saw that it was suitable for my major, so I applied.",
"av": "Em tìm thấy trên Internet, Facebook và TikTok. Em thấy phù hợp với chuyên ngành nên đã nộp hồ sơ.",
"v": "suitable: phù hợp; apply: nộp đơn",
"f": [],
"t": "",
"d": 20,
"id": 64
},
{
"m": 4,
"en": "What documents did you submit?",
"vi": "Bạn đã nộp những giấy tờ gì?",
"a": "I submitted my passport, my student confirmation letter, my transcript, my English certificate and my internship contract.",
"av": "Em đã nộp hộ chiếu, giấy xác nhận sinh viên, bảng điểm, chứng chỉ tiếng Anh và hợp đồng thực tập.",
"v": "transcript: bảng điểm; certificate: chứng chỉ",
"f": [],
"t": "Kể TÊN giấy tờ, không nói \"about six or seven documents\".",
"d": 20,
"id": 65
},
{
"m": 4,
"en": "What are the requirements for this internship?",
"vi": "Điều kiện tham gia kỳ thực tập là gì?",
"a": "I must be a student of veterinary medicine or agriculture, I need an English certificate, and I must be in good health.",
"av": "Em phải là sinh viên ngành thú y hoặc nông nghiệp, cần có chứng chỉ tiếng Anh và phải có sức khỏe tốt.",
"v": "requirement: điều kiện; in good health: có sức khỏe tốt",
"f": [],
"t": "",
"d": 25,
"id": 66
},
{
"m": 4,
"en": "Do you have an English certificate?",
"vi": "Bạn có chứng chỉ tiếng Anh không?",
"a": "Yes, I have an {englishCert} certificate.",
"av": "Có, em có chứng chỉ {englishCert}.",
"v": "",
"f": [],
"t": "Nói ĐÚNG chứng chỉ đã nộp trong hồ sơ (A2 hay IELTS).",
"d": 10,
"id": 67
},
{
"m": 4,
"en": "Will the internship count towards your credits?",
"vi": "Kỳ thực tập có được tính tín chỉ không?",
"a": "It is counted like the normal internship in my training program. My subjects and credits are not reduced. I still have to complete all of them.",
"av": "Nó được tính như kỳ thực tập bình thường trong chương trình đào tạo. Môn học và tín chỉ của em không bị cắt giảm; em vẫn phải hoàn thành tất cả.",
"v": "count towards: được tính vào; reduce: cắt giảm",
"f": [],
"t": "Không nói \"I don't know\". Đây là câu quan trọng.",
"d": 25,
"id": 68
},
{
"m": 4,
"en": "Is this internship part of your study program?",
"vi": "Kỳ thực tập có phải một phần chương trình học không?",
"a": "Yes. Practical training is part of my training program. If I do not do the internship abroad, I must do it in Vietnam.",
"av": "Có. Thực hành là một phần chương trình đào tạo. Nếu không thực tập ở nước ngoài thì em phải thực tập trong nước.",
"v": "practical training: thực hành",
"f": [],
"t": "",
"d": 25,
"id": 69
},
{
"m": 6,
"en": "Why did you choose Denmark?",
"vi": "Vì sao bạn chọn Đan Mạch?",
"a": "Because Denmark has a modern livestock industry and high animal welfare standards. I want to learn modern farming methods and improve my practical skills.",
"av": "Vì Đan Mạch có ngành chăn nuôi hiện đại và tiêu chuẩn phúc lợi động vật cao. Em muốn học phương pháp chăn nuôi hiện đại và nâng cao kỹ năng thực hành.",
"v": "livestock: vật nuôi, chăn nuôi; animal welfare: phúc lợi động vật",
"f": [
"What do you know about Danish farming?"
],
"t": "Nói lý do gắn với NGÀNH THÚ Y, không chỉ \"professional environment\".",
"d": 30,
"id": 70
},
{
"m": 6,
"en": "Why can't you get this experience in Vietnam?",
"vi": "Sao bạn không thể học kinh nghiệm này ở Việt Nam?",
"a": "I can learn some things in Vietnam, but Danish farms use modern technology and are very professional. I want to learn these methods and bring them back to Vietnam.",
"av": "Em có thể học một số điều ở Việt Nam, nhưng trang trại Đan Mạch dùng công nghệ hiện đại và rất chuyên nghiệp. Em muốn học những phương pháp này và mang về Việt Nam.",
"v": "technology: công nghệ",
"f": [],
"t": "Nghe kỹ chữ \"can't\" (không thể).",
"d": 30,
"id": 71
},
{
"m": 6,
"en": "What do you know about Denmark?",
"vi": "Bạn biết gì về Đan Mạch?",
"a": "Denmark is a small country in Northern Europe. The capital is Copenhagen. It is famous for pig farming and dairy products.",
"av": "Đan Mạch là một nước nhỏ ở Bắc Âu, thủ đô là Copenhagen. Đan Mạch nổi tiếng về chăn nuôi lợn và sản phẩm sữa.",
"v": "capital: thủ đô; dairy: sữa",
"f": [
"What is the weather like in Denmark?"
],
"t": "",
"d": 25,
"id": 72
},
{
"m": 6,
"en": "What do you hope to learn in Denmark?",
"vi": "Bạn mong học được gì ở Đan Mạch?",
"a": "I hope to learn how Danish farmers care for animals, how they use machines on the farm and how they prevent diseases.",
"av": "Em mong học được cách nông dân Đan Mạch chăm sóc vật nuôi, cách họ dùng máy móc ở trang trại và cách phòng bệnh.",
"v": "prevent: phòng ngừa",
"f": [],
"t": "",
"d": 25,
"id": 73
},
{
"m": 6,
"en": "How will this internship help your future job?",
"vi": "Kỳ thực tập giúp gì cho công việc tương lai?",
"a": "It will give me real experience on a modern farm. After I finish my studies, I can use this experience in my job in Vietnam.",
"av": "Nó cho em kinh nghiệm thực tế ở trang trại hiện đại. Sau khi học xong, em có thể dùng kinh nghiệm này trong công việc ở Việt Nam.",
"v": "experience: kinh nghiệm",
"f": [],
"t": "",
"d": 25,
"id": 74
},
{
"m": 6,
"en": "What difficulties do you expect in Denmark?",
"vi": "Bạn nghĩ sẽ gặp khó khăn gì ở Đan Mạch?",
"a": "I think the difficulties are the language, the cold weather and a different way of working. I will learn, adapt and ask for help when I need it.",
"av": "Em nghĩ khó khăn là ngôn ngữ, thời tiết lạnh và cách làm việc khác. Em sẽ học hỏi, thích nghi và nhờ giúp đỡ khi cần.",
"v": "adapt: thích nghi",
"f": [],
"t": "Nêu khó khăn THẬT + cách vượt qua.",
"d": 30,
"id": 75
},
{
"m": 6,
"en": "Do you have any practical experience?",
"vi": "Bạn có kinh nghiệm thực hành không?",
"a": "Yes. Practical training is part of my program. I have also helped my family raise {familyAnimals}: I fed them and cleaned the barn.",
"av": "Có ạ. Thực hành là một phần chương trình học. Em cũng đã giúp gia đình nuôi {familyAnimalsVi}: cho ăn và dọn chuồng.",
"v": "practical: thực hành",
"f": [],
"t": "Không im lặng, không nói \"I don't have practical before\".",
"d": 30,
"id": 76
},
{
"m": 6,
"en": "Is this your first time going abroad?",
"vi": "Đây có phải lần đầu bạn ra nước ngoài không?",
"a": "Yes, this is my first time going abroad.",
"av": "Vâng, đây là lần đầu em ra nước ngoài.",
"v": "abroad: nước ngoài",
"f": [],
"t": "Nói đúng thực tế.",
"d": 10,
"id": 77
},
{
"m": 6,
"en": "What is the weather like in Denmark?",
"vi": "Thời tiết ở Đan Mạch thế nào?",
"a": "It is cold and windy, and it often rains. The winter is long and dark.",
"av": "Trời lạnh, nhiều gió và hay mưa. Mùa đông dài và tối.",
"v": "windy: nhiều gió",
"f": [
"How will you prepare for the weather?"
],
"t": "",
"d": 15,
"id": 78
},
{
"m": 6,
"en": "How did you prepare for this internship?",
"vi": "Bạn đã chuẩn bị gì cho kỳ thực tập?",
"a": "I study English every day, I review my veterinary subjects and I keep fit for farm work.",
"av": "Ngày nào em cũng học tiếng Anh, ôn các môn thú y và giữ sức khỏe để làm việc ở trang trại.",
"v": "keep fit: giữ sức khỏe",
"f": [],
"t": "",
"d": 20,
"id": 79
},
{
"m": 7,
"en": "If a pig looks sick, what will you do?",
"vi": "Nếu một con lợn trông bị ốm, bạn sẽ làm gì?",
"a": "First, I will check its temperature. Then I will record the information and report to my supervisor or the vet. I will keep it away from other pigs.",
"av": "Trước tiên em kiểm tra nhiệt độ. Sau đó ghi lại thông tin và báo người giám sát hoặc bác sĩ thú y. Em sẽ tách nó khỏi đàn.",
"v": "temperature: nhiệt độ; report: báo cáo; vet: bác sĩ thú y",
"f": [],
"t": "Công thức: check → report → separate.",
"d": 30,
"id": 80
},
{
"m": 7,
"en": "A cow is not eating. What will you do?",
"vi": "Một con bò bỏ ăn. Bạn sẽ làm gì?",
"a": "I will check its temperature and look for other signs. Then I will tell my farmer or the vet, and keep it away from other cows.",
"av": "Em kiểm tra nhiệt độ và các dấu hiệu khác, rồi báo chủ trại hoặc bác sĩ thú y và tách nó khỏi đàn.",
"v": "sign: dấu hiệu",
"f": [],
"t": "",
"d": 30,
"id": 81
},
{
"m": 7,
"en": "If you do not understand your farmer's instructions, what will you do?",
"vi": "Nếu không hiểu lời chủ trại dặn, bạn làm gì?",
"a": "I will politely ask him to repeat or show me. I can also ask my supervisor or use a translation app.",
"av": "Em sẽ lịch sự nhờ ông ấy nhắc lại hoặc làm mẫu. Em cũng có thể hỏi người giám sát hoặc dùng ứng dụng dịch.",
"v": "instruction: hướng dẫn; politely: lịch sự",
"f": [],
"t": "",
"d": 25,
"id": 82
},
{
"m": 7,
"en": "If you make a mistake with an animal, what will you do?",
"vi": "Nếu mắc lỗi với con vật, bạn làm gì?",
"a": "I will tell my farmer immediately and help to fix the problem. Then I will learn from my mistake.",
"av": "Em sẽ báo chủ trại ngay và giúp khắc phục. Sau đó em rút kinh nghiệm.",
"v": "immediately: ngay lập tức",
"f": [],
"t": "",
"d": 20,
"id": 83
},
{
"m": 7,
"en": "If you see someone hurting an animal, what will you do?",
"vi": "Nếu thấy người khác làm đau con vật, bạn làm gì?",
"a": "I will report it to my employer quickly, because we must follow animal welfare rules.",
"av": "Em sẽ báo ngay cho chủ trại vì chúng ta phải tuân thủ quy định phúc lợi động vật.",
"v": "hurt: làm đau",
"f": [],
"t": "",
"d": 20,
"id": 84
},
{
"m": 7,
"en": "If you are sick, what will you do?",
"vi": "Nếu bạn bị ốm, bạn làm gì?",
"a": "I will tell my employer, rest and see a doctor if I need to.",
"av": "Em sẽ báo chủ trại, nghỉ ngơi và đi khám nếu cần.",
"v": "see a doctor: đi khám bệnh",
"f": [],
"t": "",
"d": 15,
"id": 85
},
{
"m": 7,
"en": "If you do not get a residence permit, what will you do?",
"vi": "Nếu không được cấp giấy phép cư trú, bạn làm gì?",
"a": "I will continue my studies in Vietnam and finish my program.",
"av": "Em sẽ tiếp tục học ở Việt Nam và hoàn thành chương trình.",
"v": "continue: tiếp tục",
"f": [],
"t": "Không im lặng ở câu này.",
"d": 15,
"id": 86
},
{
"m": 7,
"en": "Do you want to stay in Denmark after the internship?",
"vi": "Bạn có muốn ở lại Đan Mạch sau kỳ thực tập không?",
"a": "No. After the internship, I will come back to Vietnam to finish my studies and work in my country.",
"av": "Không ạ. Sau kỳ thực tập em sẽ về Việt Nam học nốt và làm việc ở quê nhà.",
"v": "come back: quay về",
"f": [],
"t": "TUYỆT ĐỐI không nói muốn ở lại.",
"d": 15,
"id": 87
},
{
"m": 7,
"en": "What will you do if the work is too hard?",
"vi": "Nếu công việc quá vất vả thì sao?",
"a": "I am used to farm work because I help my family. I will try my best and ask for help if I need it.",
"av": "Em quen việc trang trại vì em giúp gia đình. Em sẽ cố gắng hết sức và nhờ giúp khi cần.",
"v": "be used to: quen với",
"f": [],
"t": "",
"d": 20,
"id": 88
},
{
"m": 7,
"en": "What will you do if you disagree with a colleague?",
"vi": "Nếu bất đồng với đồng nghiệp, bạn làm gì?",
"a": "I will stay calm and talk to him politely. If we cannot agree, I will ask my supervisor.",
"av": "Em sẽ bình tĩnh và nói chuyện lịch sự. Nếu không thống nhất được, em sẽ hỏi người giám sát.",
"v": "colleague: đồng nghiệp; calm: bình tĩnh",
"f": [],
"t": "",
"d": 20,
"id": 89
},
{
"m": 7,
"en": "Describe your school gate.",
"vi": "Miêu tả cổng trường bạn.",
"a": "I study online, so I haven't been there. But I have seen it in photos on the website: it is white and blue.",
"av": "Em học online nên chưa đến. Nhưng em đã thấy trong ảnh trên website: cổng màu trắng và xanh.",
"v": "",
"f": [],
"t": "Câu \"bẫy\": nói thật, thống nhất với câu đã/ chưa đến trường.",
"d": 20,
"id": 90
},
{
"m": 7,
"en": "Why did you choose a school so far from your home?",
"vi": "Vì sao chọn trường xa nhà vậy?",
"a": "Because I study online, the distance is not a problem. The school has a good veterinary program.",
"av": "Vì em học online nên khoảng cách không thành vấn đề. Trường có chương trình thú y tốt.",
"v": "distance: khoảng cách",
"f": [],
"t": "",
"d": 20,
"id": 91
},
{
"m": 7,
"en": "Could you tell me more?",
"vi": "Bạn nói thêm được không?",
"a": "Yes, of course. For example, …",
"av": "Vâng ạ. Ví dụ, …",
"v": "for example: ví dụ",
"f": [],
"t": "Khi giám khảo hỏi thêm: đưa 1 ví dụ cụ thể.",
"d": 20,
"id": 92
},
{
"m": 8,
"en": "What is your plan after the internship?",
"vi": "Kế hoạch sau kỳ thực tập là gì?",
"a": "After the internship, I will come back to Vietnam and finish my program. Then I will work as a veterinary technician.",
"av": "Sau kỳ thực tập em sẽ về Việt Nam học nốt chương trình, sau đó làm kỹ thuật viên thú y.",
"v": "technician: kỹ thuật viên",
"f": [],
"t": "",
"d": 25,
"id": 93
},
{
"m": 8,
"en": "Will you come back to Vietnam? Why?",
"vi": "Bạn có về Việt Nam không? Vì sao?",
"a": "Yes, I will. I have to finish my studies, and my family is in Vietnam.",
"av": "Có ạ. Em phải hoàn thành việc học và gia đình em ở Việt Nam.",
"v": "",
"f": [],
"t": "Trả lời YES trước, rồi lý do.",
"d": 15,
"id": 94
},
{
"m": 8,
"en": "Where will you live and work in ten years?",
"vi": "10 năm nữa bạn sống và làm việc ở đâu?",
"a": "I will live in Vietnam. I want to work on a modern farm or open my own small farm.",
"av": "Em sẽ sống ở Việt Nam. Em muốn làm ở một trang trại hiện đại hoặc mở trang trại nhỏ của mình.",
"v": "",
"f": [],
"t": "",
"d": 20,
"id": 95
},
{
"m": 8,
"en": "What is your dream job?",
"vi": "Công việc mơ ước của bạn là gì?",
"a": "My dream is to become a veterinary technician and have a stable job in Vietnam.",
"av": "Ước mơ của em là trở thành kỹ thuật viên thú y và có công việc ổn định ở Việt Nam.",
"v": "stable: ổn định",
"f": [],
"t": "",
"d": 15,
"id": 96
},
{
"m": 8,
"en": "If you had a farm, where would you build it?",
"vi": "Nếu có trang trại, bạn sẽ xây ở đâu?",
"a": "I would build it in my hometown, because I know the area well and my family can help me.",
"av": "Em sẽ xây ở quê vì em hiểu rõ vùng đó và gia đình có thể giúp em.",
"v": "",
"f": [],
"t": "",
"d": 20,
"id": 97
},
{
"m": 8,
"en": "How will you use what you learn in Denmark?",
"vi": "Bạn sẽ dùng những gì học ở Đan Mạch thế nào?",
"a": "I will help my family farm use better feeding and cleaning methods, and I will share my knowledge with other farmers.",
"av": "Em sẽ giúp trang trại gia đình áp dụng cách cho ăn và vệ sinh tốt hơn, và chia sẻ kiến thức với các hộ nông dân khác.",
"v": "share: chia sẻ",
"f": [],
"t": "",
"d": 25,
"id": 98
},
{
"m": 8,
"en": "Do you have any questions for me?",
"vi": "Bạn có câu hỏi nào cho tôi không?",
"a": "Yes. What should I prepare before I come to Denmark?",
"av": "Có ạ. Em cần chuẩn bị gì trước khi sang Đan Mạch?",
"v": "prepare: chuẩn bị",
"f": [],
"t": "Nên chuẩn bị sẵn 1 câu hỏi lịch sự.",
"d": 10,
"id": 99
},
{
"m": 8,
"en": "Is there anything else you want to say?",
"vi": "Bạn còn muốn nói gì thêm không?",
"a": "Yes. I really want to learn on a Danish farm. I promise to work hard and come back to finish my studies. Thank you.",
"av": "Vâng. Em rất muốn được học ở trang trại Đan Mạch. Em hứa sẽ làm việc chăm chỉ và quay về hoàn thành việc học. Em cảm ơn.",
"v": "promise: hứa",
"f": [],
"t": "Không im lặng ở câu cuối – đây là cơ hội nói thêm.",
"d": 20,
"id": 100
},
{
"m": 5,
"s": "Animal Feed and Nutrition",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "In my opinion, the most important thing is giving animals the right nutrition. It helps improve animal health and productivity.",
"av": "Theo em, điều quan trọng nhất là cho vật nuôi ăn đúng dinh dưỡng. Điều này giúp cải thiện sức khỏe và năng suất vật nuôi.",
"v": "",
"f": [
"What did you learn?",
"How does it help you, and how can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 101
},
{
"m": 5,
"s": "Animal Feed and Nutrition",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about different feed types, feeding methods, and the nutritional requirements of animals.",
"av": "Em đã học về các loại thức ăn, phương pháp cho ăn và nhu cầu dinh dưỡng của vật nuôi.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How does it help you, and how can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 102
},
{
"m": 5,
"s": "Animal Feed and Nutrition",
"en": "How does it help you, and how can you apply it in Denmark?",
"vi": "Môn này giúp gì cho bạn và bạn áp dụng ở Đan Mạch thế nào?",
"a": "It helps me understand what animals need to grow well and stay healthy. I can choose suitable feed and follow feeding plans for pigs at different stages.",
"av": "Nó giúp em hiểu vật nuôi cần gì để phát triển tốt và khỏe mạnh. Em có thể chọn thức ăn phù hợp và tuân theo kế hoạch cho ăn theo từng giai đoạn của lợn.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 103
},
{
"m": 5,
"s": "Animal Feed and Nutrition",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "Pregnant sows need a balanced diet to maintain good health and support their piglets.",
"av": "Lợn nái mang thai cần khẩu phần ăn cân bằng để duy trì sức khỏe và nuôi dưỡng đàn con.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 104
},
{
"m": 5,
"s": "Animal Feed and Nutrition",
"en": "What happens if a pig receives too much protein but not enough energy in its diet?",
"vi": "Điều gì xảy ra nếu khẩu phần của lợn thừa đạm nhưng thiếu năng lượng?",
"a": "The pig may not grow efficiently because protein will be used for energy instead of muscle development, which wastes nutrients and increases feed cost.",
"av": "Lợn có thể tăng trưởng kém hiệu quả vì đạm sẽ bị dùng để tạo năng lượng thay vì phát triển cơ, gây lãng phí dinh dưỡng và tăng chi phí thức ăn.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 105
},
{
"m": 5,
"s": "Animal Feed and Nutrition",
"en": "Why does feed formulation change across different growth stages of a pig?",
"vi": "Vì sao công thức thức ăn thay đổi theo từng giai đoạn sinh trưởng của lợn?",
"a": "Because nutritional needs change with age — piglets need more protein and easily digestible feed for growth, while finishing pigs need more energy for weight gain.",
"av": "Vì nhu cầu dinh dưỡng thay đổi theo độ tuổi — lợn con cần nhiều đạm và thức ăn dễ tiêu để phát triển, còn lợn vỗ béo cần nhiều năng lượng hơn để tăng cân.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 106
},
{
"m": 5,
"s": "Animal Feed and Nutrition",
"en": "What role does fiber play in animal nutrition?",
"vi": "Chất xơ có vai trò gì trong dinh dưỡng vật nuôi?",
"a": "Fiber supports digestive health and gut movement, though too much fiber can reduce nutrient absorption, especially in young animals.",
"av": "Chất xơ hỗ trợ sức khỏe tiêu hóa và nhu động ruột, tuy nhiên quá nhiều chất xơ có thể làm giảm hấp thu dinh dưỡng, đặc biệt ở vật nuôi non.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 107
},
{
"m": 5,
"s": "Veterinary Law",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "The most important thing is following veterinary regulations, which helps protect animals and maintain farm safety.",
"av": "Điều quan trọng nhất là tuân thủ quy định thú y, giúp bảo vệ vật nuôi và duy trì an toàn trang trại.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 108
},
{
"m": 5,
"s": "Veterinary Law",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about animal welfare, farm regulations, disease control rules, and food safety requirements.",
"av": "Em đã học về phúc lợi động vật, quy định trang trại, quy tắc kiểm soát dịch bệnh và yêu cầu an toàn thực phẩm.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 109
},
{
"m": 5,
"s": "Veterinary Law",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "I can follow Danish farm regulations and respect animal welfare requirements.",
"av": "Em có thể tuân theo quy định trang trại của Đan Mạch và tôn trọng các yêu cầu về phúc lợi động vật.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 110
},
{
"m": 5,
"s": "Veterinary Law",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "If an animal has a serious disease, it must be reported to the veterinary authorities.",
"av": "Nếu vật nuôi mắc bệnh nghiêm trọng, phải báo cáo cho cơ quan thú y.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 111
},
{
"m": 5,
"s": "Veterinary Law",
"en": "What should you do if you witness an animal welfare violation on the farm?",
"vi": "Nếu chứng kiến vi phạm phúc lợi động vật ở trang trại, bạn nên làm gì?",
"a": "I would report it to the farm supervisor or the responsible authority, since animal welfare regulations require prompt reporting to protect the animals.",
"av": "Em sẽ báo cáo ngay cho quản lý trang trại hoặc cơ quan có trách nhiệm, vì quy định phúc lợi động vật yêu cầu báo cáo kịp thời để bảo vệ vật nuôi.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 112
},
{
"m": 5,
"s": "Veterinary Law",
"en": "Why do developed countries like Denmark have strict animal welfare laws?",
"vi": "Vì sao các nước phát triển như Đan Mạch có luật phúc lợi động vật nghiêm ngặt?",
"a": "Because animal welfare affects product quality, public trust, and export standards, so strict laws help ensure ethical and sustainable farming.",
"av": "Vì phúc lợi động vật ảnh hưởng đến chất lượng sản phẩm, niềm tin công chúng và tiêu chuẩn xuất khẩu, nên luật nghiêm ngặt giúp đảm bảo chăn nuôi có đạo đức và bền vững.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 113
},
{
"m": 5,
"s": "Veterinary Law",
"en": "What kind of records must be kept regarding medicine use on a farm?",
"vi": "Trang trại phải lưu những ghi chép gì về việc dùng thuốc?",
"a": "Farms usually must record the type of medicine, dosage, date of treatment, and the withdrawal period before the animal or its products can be sold.",
"av": "Trang trại thường phải ghi lại loại thuốc, liều lượng, ngày điều trị và thời gian ngừng thuốc trước khi bán vật nuôi hoặc sản phẩm từ chúng.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 114
},
{
"m": 5,
"s": "Veterinary Pharmacology",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "The most important thing is knowing how veterinary medicines are used correctly and safely.",
"av": "Điều quan trọng nhất là biết cách sử dụng thuốc thú y đúng cách và an toàn.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 115
},
{
"m": 5,
"s": "Veterinary Pharmacology",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "This course taught me about antibiotics, vaccines, vitamins, medicine dosage, and different ways to give medicines to animals.",
"av": "Môn học này dạy em về kháng sinh, vắc-xin, vitamin, liều lượng thuốc và các cách đưa thuốc cho vật nuôi.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 116
},
{
"m": 5,
"s": "Veterinary Pharmacology",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "I can follow vaccination schedules and understand basic treatment procedures on the farm.",
"av": "Em có thể tuân theo lịch tiêm phòng và hiểu quy trình điều trị cơ bản tại trang trại.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 117
},
{
"m": 5,
"s": "Veterinary Pharmacology",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "Vitamin C helps animals recover from stress.",
"av": "Vitamin C giúp vật nuôi hồi phục sau stress.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 118
},
{
"m": 5,
"s": "Veterinary Pharmacology",
"en": "What is the withdrawal period, and why is it important?",
"vi": "Thời gian ngừng thuốc là gì và vì sao quan trọng?",
"a": "The withdrawal period is the time required after medicine treatment before an animal or its products, such as meat or milk, can be safely sold or consumed, ensuring no harmful drug residue remains.",
"av": "Thời gian ngừng thuốc là khoảng thời gian cần thiết sau khi điều trị thuốc trước khi vật nuôi hoặc sản phẩm (thịt, sữa) có thể được bán hoặc tiêu thụ an toàn, đảm bảo không còn tồn dư thuốc gây hại.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 119
},
{
"m": 5,
"s": "Veterinary Pharmacology",
"en": "What is the difference between an antibiotic and a vaccine?",
"vi": "Kháng sinh và vắc-xin khác nhau thế nào?",
"a": "An antibiotic treats an existing infection, while a vaccine helps prevent disease by training the immune system in advance.",
"av": "Kháng sinh điều trị nhiễm trùng đang có, còn vắc-xin giúp phòng bệnh bằng cách huấn luyện hệ miễn dịch từ trước.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 120
},
{
"m": 5,
"s": "Veterinary Pharmacology",
"en": "Why is antibiotic resistance a concern in modern animal farming?",
"vi": "Vì sao kháng kháng sinh là mối lo trong chăn nuôi hiện đại?",
"a": "Overusing antibiotics can cause bacteria to become resistant, making infections harder to treat in both animals and humans, so medicines must be used responsibly.",
"av": "Lạm dụng kháng sinh có thể khiến vi khuẩn trở nên kháng thuốc, khiến việc điều trị khó khăn hơn ở cả vật nuôi và con người, vì vậy cần sử dụng thuốc có trách nhiệm.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 121
},
{
"m": 5,
"s": "Animal Breeding",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "Selecting good animals for breeding to improve productivity and health is one important thing.",
"av": "Chọn lọc vật nuôi tốt để làm giống nhằm cải thiện năng suất và sức khỏe là điều quan trọng.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 122
},
{
"m": 5,
"s": "Animal Breeding",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about breed selection, breeding methods, and desirable traits in livestock.",
"av": "Em đã học về chọn lọc giống, phương pháp nhân giống và các đặc tính tốt ở vật nuôi.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 123
},
{
"m": 5,
"s": "Animal Breeding",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "During my internship, I can learn how breeding programs are managed on modern farms.",
"av": "Trong kỳ thực tập, em có thể học cách quản lý chương trình nhân giống tại các trang trại hiện đại.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 124
},
{
"m": 5,
"s": "Animal Breeding",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "Farmers often select pigs with good health, fast growth, and strong reproduction performance for breeding.",
"av": "Người chăn nuôi thường chọn lợn có sức khỏe tốt, tăng trưởng nhanh và khả năng sinh sản tốt để làm giống.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 125
},
{
"m": 5,
"s": "Animal Breeding",
"en": "What is heritability, and why does it matter when selecting breeding animals?",
"vi": "Hệ số di truyền là gì và vì sao quan trọng khi chọn con giống?",
"a": "Heritability shows how much a trait, such as growth rate, is passed from parents to offspring; traits with high heritability are more reliable to select for.",
"av": "Khả năng di truyền cho biết một đặc tính (như tốc độ tăng trưởng) được truyền từ bố mẹ sang con đến mức nào; đặc tính có khả năng di truyền cao đáng tin cậy hơn khi chọn giống.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 126
},
{
"m": 5,
"s": "Animal Breeding",
"en": "What is the difference between purebred and crossbred breeding?",
"vi": "Nhân giống thuần chủng và lai tạo khác nhau thế nào?",
"a": "Purebred breeding keeps a single breed's traits consistent, while crossbreeding combines traits from two breeds to gain hybrid vigor.",
"av": "Nhân giống thuần chủng giữ đặc tính ổn định của một giống, còn lai tạo kết hợp đặc tính từ hai giống để tạo ưu thế lai.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 127
},
{
"m": 5,
"s": "Animal Breeding",
"en": "What criteria would you use to select a good breeding sow?",
"vi": "Bạn dùng tiêu chí gì để chọn lợn nái giống tốt?",
"a": "I would consider health, growth rate, litter size, mothering ability, and body condition, since these directly affect future productivity.",
"av": "Em sẽ xem xét sức khỏe, tốc độ tăng trưởng, số con mỗi lứa, khả năng nuôi con và thể trạng, vì chúng ảnh hưởng trực tiếp đến năng suất thế hệ sau.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 128
},
{
"m": 5,
"s": "Animal Breeding and Reproduction",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "Understanding the reproduction cycle of animals and improving breeding efficiency.",
"av": "Hiểu chu kỳ sinh sản của vật nuôi và cải thiện hiệu quả sinh sản.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 129
},
{
"m": 5,
"s": "Animal Breeding and Reproduction",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about estrus detection, artificial insemination, pregnancy, farrowing, and reproductive management.",
"av": "Em đã học về phát hiện động dục, thụ tinh nhân tạo, mang thai, đẻ và quản lý sinh sản.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 130
},
{
"m": 5,
"s": "Animal Breeding and Reproduction",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "I can help observe heat signs, assist with insemination procedures, and monitor pregnant sows.",
"av": "Em có thể giúp quan sát dấu hiệu động dục, hỗ trợ thụ tinh và theo dõi lợn nái mang thai.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 131
},
{
"m": 5,
"s": "Animal Breeding and Reproduction",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "A sow should be inseminated when clear heat signs are observed to increase the chance of pregnancy.",
"av": "Lợn nái nên được thụ tinh khi có dấu hiệu động dục rõ ràng để tăng khả năng mang thai.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 132
},
{
"m": 5,
"s": "Animal Breeding and Reproduction",
"en": "What are the common signs of estrus, or heat, in sows?",
"vi": "Dấu hiệu động dục thường gặp ở lợn nái là gì?",
"a": "Common signs include swelling and reddening of the vulva, restlessness, standing reflex, and reduced appetite.",
"av": "Dấu hiệu phổ biến gồm sưng đỏ âm hộ, bồn chồn, phản xạ đứng yên khi ấn lưng, và giảm ăn.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 133
},
{
"m": 5,
"s": "Animal Breeding and Reproduction",
"en": "What complications can occur during farrowing, and how should they be handled?",
"vi": "Khi lợn nái đẻ có thể gặp biến chứng gì và xử lý ra sao?",
"a": "Complications may include prolonged labor or a stuck piglet; the farmer should monitor closely and call a veterinarian if needed.",
"av": "Biến chứng có thể gồm đẻ kéo dài hoặc lợn con bị kẹt; người chăn nuôi nên theo dõi sát và gọi bác sĩ thú y hỗ trợ khi cần.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 134
},
{
"m": 5,
"s": "Animal Breeding and Reproduction",
"en": "Why is timing so important in artificial insemination?",
"vi": "Vì sao thời điểm rất quan trọng khi thụ tinh nhân tạo?",
"a": "Because the egg is only viable for a short period after ovulation, so insemination must be timed closely with detected heat signs.",
"av": "Vì trứng chỉ sống được trong thời gian ngắn sau khi rụng, nên việc thụ tinh phải được canh đúng thời điểm theo dấu hiệu động dục.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 135
},
{
"m": 5,
"s": "Animal Disease Prevention and Treatment",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "Detecting diseases early and preventing them from spreading is the most important thing.",
"av": "Phát hiện bệnh sớm và ngăn ngừa lây lan là điều quan trọng nhất.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 136
},
{
"m": 5,
"s": "Animal Disease Prevention and Treatment",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about common animal diseases, their symptoms, prevention methods, and basic treatments.",
"av": "Em đã học về các bệnh thường gặp ở vật nuôi, triệu chứng, cách phòng ngừa và điều trị cơ bản.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 137
},
{
"m": 5,
"s": "Animal Disease Prevention and Treatment",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "I can help monitor animal health, identify sick animals, and follow disease prevention procedures.",
"av": "Em có thể giúp theo dõi sức khỏe vật nuôi, phát hiện con bệnh và tuân theo quy trình phòng bệnh.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 138
},
{
"m": 5,
"s": "Animal Disease Prevention and Treatment",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "If a pig has a fever and cough, it should be checked and isolated from healthy pigs.",
"av": "Nếu lợn bị sốt và ho, cần được kiểm tra và cách ly khỏi đàn khỏe mạnh.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 139
},
{
"m": 5,
"s": "Animal Disease Prevention and Treatment",
"en": "What is biosecurity, and can you give three examples of biosecurity measures?",
"vi": "An toàn sinh học là gì? Cho ba ví dụ về biện pháp an toàn sinh học.",
"a": "Biosecurity means practices that prevent disease from entering or spreading on a farm. Examples: disinfecting boots, quarantining new animals, and controlling visitor access.",
"av": "An toàn sinh học là các biện pháp ngăn dịch bệnh xâm nhập hoặc lây lan trong trang trại. Ví dụ: khử trùng ủng, cách ly vật nuôi mới, kiểm soát người ra vào.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 140
},
{
"m": 5,
"s": "Animal Disease Prevention and Treatment",
"en": "How would you tell the difference between a viral and a bacterial infection based on symptoms alone?",
"vi": "Chỉ dựa vào triệu chứng, bạn phân biệt nhiễm virus và nhiễm khuẩn thế nào?",
"a": "It is difficult from symptoms alone, but bacterial infections often respond to antibiotics while viral infections do not; a vet usually needs lab tests to confirm.",
"av": "Rất khó chỉ dựa vào triệu chứng, nhưng nhiễm khuẩn thường đáp ứng với kháng sinh còn nhiễm virus thì không; bác sĩ thú y thường cần xét nghiệm để xác nhận.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 141
},
{
"m": 5,
"s": "Animal Disease Prevention and Treatment",
"en": "What steps should be taken when a disease outbreak is suspected on the farm?",
"vi": "Khi nghi ngờ có dịch bệnh ở trang trại, cần làm những bước nào?",
"a": "I would isolate the sick animals immediately, report to the supervisor or veterinarian, and follow the farm's outbreak protocol.",
"av": "Em sẽ cách ly ngay vật nuôi bệnh, báo cáo cho quản lý hoặc bác sĩ thú y, và tuân theo quy trình xử lý dịch bệnh của trang trại.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 142
},
{
"m": 5,
"s": "Physiological Anatomy of Pets",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "Understanding the body structure and organ functions of animals.",
"av": "Hiểu cấu trúc cơ thể và chức năng các cơ quan của vật nuôi.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 143
},
{
"m": 5,
"s": "Physiological Anatomy of Pets",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about body systems, organs, muscles, bones, and how they work together.",
"av": "Em đã học về các hệ cơ quan, nội tạng, cơ, xương và cách chúng phối hợp hoạt động.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 144
},
{
"m": 5,
"s": "Physiological Anatomy of Pets",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "I can observe animals more carefully and understand basic health problems.",
"av": "Em có thể quan sát vật nuôi kỹ hơn và hiểu các vấn đề sức khỏe cơ bản.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 145
},
{
"m": 5,
"s": "Physiological Anatomy of Pets",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "If a cow is limping, the problem may be related to its legs or joints.",
"av": "Nếu bò bị khập khiễng, vấn đề có thể liên quan đến chân hoặc khớp.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 146
},
{
"m": 5,
"s": "Physiological Anatomy of Pets",
"en": "Why is understanding a pig's digestive system important for feeding practices?",
"vi": "Vì sao hiểu hệ tiêu hóa của lợn quan trọng đối với cách cho ăn?",
"a": "Pigs have a monogastric, single-chamber, digestive system, so feed must be easily digestible; understanding this helps avoid digestive problems.",
"av": "Lợn có hệ tiêu hóa một ngăn (dạ dày đơn), nên thức ăn phải dễ tiêu; hiểu điều này giúp lập khẩu phần đúng và tránh vấn đề tiêu hóa.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 147
},
{
"m": 5,
"s": "Physiological Anatomy of Pets",
"en": "What organs are involved in the respiratory system, and what problems can occur there?",
"vi": "Hệ hô hấp gồm những cơ quan nào và có thể gặp vấn đề gì?",
"a": "The respiratory system includes the nose, trachea, and lungs; common problems include pneumonia, often caused by poor ventilation or overcrowding.",
"av": "Hệ hô hấp gồm mũi, khí quản và phổi; vấn đề thường gặp là viêm phổi, thường do thông gió kém hoặc mật độ nuôi quá dày.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 148
},
{
"m": 5,
"s": "Physiological Anatomy of Pets",
"en": "How does knowing anatomy help you recognize a sick animal faster?",
"vi": "Hiểu giải phẫu giúp bạn nhận ra con vật bị ốm nhanh hơn như thế nào?",
"a": "Knowing normal anatomy and behavior helps me quickly notice abnormal signs, such as swelling, limping, or irregular breathing.",
"av": "Hiểu cấu tạo và hành vi bình thường giúp em nhanh chóng nhận ra dấu hiệu bất thường, như sưng, khập khiễng hay thở bất thường.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 149
},
{
"m": 5,
"s": "Swine Raising and Disease Prevention",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "Knowing how to raise pigs properly and prevent diseases.",
"av": "Biết cách chăn nuôi lợn đúng kỹ thuật và phòng bệnh.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 150
},
{
"m": 5,
"s": "Swine Raising and Disease Prevention",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about pig housing, feeding, vaccination, biosecurity, and common pig diseases.",
"av": "Em đã học về chuồng trại, cho ăn, tiêm phòng, an toàn sinh học và các bệnh thường gặp ở lợn.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 151
},
{
"m": 5,
"s": "Swine Raising and Disease Prevention",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "I can help care for pigs, follow biosecurity rules, and monitor their health.",
"av": "Em có thể giúp chăm sóc lợn, tuân thủ quy tắc an toàn sinh học và theo dõi sức khỏe đàn lợn.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 152
},
{
"m": 5,
"s": "Swine Raising and Disease Prevention",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "Pig pens should be cleaned regularly to reduce the risk of disease.",
"av": "Chuồng lợn cần được vệ sinh thường xuyên để giảm nguy cơ bệnh tật.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 153
},
{
"m": 5,
"s": "Swine Raising and Disease Prevention",
"en": "What is the all-in-all-out system, and why is it used in pig farming?",
"vi": "Hệ thống \"cùng vào cùng ra\" là gì và vì sao dùng trong chăn nuôi lợn?",
"a": "It means a group of pigs enters and leaves a barn together, allowing full cleaning and disinfection between batches, reducing disease transmission.",
"av": "Nghĩa là một đàn lợn cùng vào và cùng ra khỏi chuồng, cho phép vệ sinh và khử trùng toàn bộ giữa các lứa, giảm lây bệnh giữa các nhóm tuổi.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 154
},
{
"m": 5,
"s": "Swine Raising and Disease Prevention",
"en": "Why is temperature control important in a farrowing house?",
"vi": "Vì sao kiểm soát nhiệt độ quan trọng trong chuồng đẻ?",
"a": "Piglets cannot regulate body temperature well after birth, so the farrowing house must be kept warm for piglets while comfortable for the sow.",
"av": "Lợn con không thể tự điều hòa thân nhiệt tốt sau khi sinh, nên chuồng đẻ phải giữ ấm cho lợn con trong khi vẫn thoải mái cho lợn mẹ.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 155
},
{
"m": 5,
"s": "Swine Raising and Disease Prevention",
"en": "What are common causes of high piglet mortality, and how can they be reduced?",
"vi": "Nguyên nhân thường gặp khiến lợn con chết nhiều là gì và giảm bằng cách nào?",
"a": "Common causes include crushing by the sow, chilling, and disease; mortality can be reduced with proper farrowing crates and close monitoring.",
"av": "Nguyên nhân phổ biến gồm bị mẹ đè, nhiễm lạnh và bệnh tật; có thể giảm thiểu bằng chuồng đẻ phù hợp, đèn sưởi và theo dõi sát trong những ngày đầu.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 156
},
{
"m": 5,
"s": "Raising and Preventing Diseases for Buffaloes and Cows",
"en": "What is the most important thing in this subject?",
"vi": "Điều quan trọng nhất trong môn này là gì?",
"a": "Understanding how to care for buffaloes and cows and prevent common diseases.",
"av": "Hiểu cách chăm sóc trâu, bò và phòng ngừa các bệnh thường gặp.",
"v": "",
"f": [
"What did you learn?",
"How can you apply it in Denmark?"
],
"t": "Điều quan trọng nhất",
"d": 40,
"id": 157
},
{
"m": 5,
"s": "Raising and Preventing Diseases for Buffaloes and Cows",
"en": "What did you learn?",
"vi": "Bạn đã học được gì?",
"a": "I learned about feeding, housing, vaccination, and common diseases in buffaloes and cows.",
"av": "Em đã học về cho ăn, chuồng trại, tiêm phòng và các bệnh thường gặp ở trâu, bò.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"How can you apply it in Denmark?"
],
"t": "Đã học được gì",
"d": 40,
"id": 158
},
{
"m": 5,
"s": "Raising and Preventing Diseases for Buffaloes and Cows",
"en": "How can you apply it in Denmark?",
"vi": "Bạn áp dụng môn này ở Đan Mạch thế nào?",
"a": "I can help feed cows, monitor their health, and follow disease prevention programs.",
"av": "Em có thể giúp cho bò ăn, theo dõi sức khỏe và thực hiện chương trình phòng bệnh.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Áp dụng ở Đan Mạch",
"d": 40,
"id": 159
},
{
"m": 5,
"s": "Raising and Preventing Diseases for Buffaloes and Cows",
"en": "Can you give an example?",
"vi": "Bạn cho một ví dụ được không?",
"a": "If a cow eats less than usual, it may be a sign of illness and should be checked.",
"av": "Nếu bò ăn ít hơn bình thường, đó có thể là dấu hiệu bệnh và cần được kiểm tra.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Ví dụ thực tế",
"d": 40,
"id": 160
},
{
"m": 5,
"s": "Raising and Preventing Diseases for Buffaloes and Cows",
"en": "What is the difference between a ruminant digestive system in cows and buffaloes, and a monogastric system in pigs?",
"vi": "Hệ tiêu hóa nhai lại của trâu bò khác hệ tiêu hóa dạ dày đơn của lợn thế nào?",
"a": "Ruminants have a four-chambered stomach that digests fibrous plant material through fermentation, while pigs have a single-chamber stomach.",
"av": "Động vật nhai lại có dạ dày 4 ngăn, tiêu hóa chất xơ qua lên men, còn lợn có dạ dày một ngăn và cần thức ăn dễ tiêu hơn.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 161
},
{
"m": 5,
"s": "Raising and Preventing Diseases for Buffaloes and Cows",
"en": "What are common signs of mastitis in dairy cows, and how can it be prevented?",
"vi": "Dấu hiệu thường gặp của viêm vú ở bò sữa là gì và phòng bệnh thế nào?",
"a": "Signs include swollen udder, abnormal milk, and discomfort during milking; prevention includes clean equipment and hygiene.",
"av": "Dấu hiệu gồm bầu vú sưng, sữa bất thường và khó chịu khi vắt sữa; phòng ngừa bằng cách giữ vệ sinh thiết bị và bầu vú sạch sẽ.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 162
},
{
"m": 5,
"s": "Raising and Preventing Diseases for Buffaloes and Cows",
"en": "Why is monitoring rumination time useful for detecting health problems in cows?",
"vi": "Vì sao theo dõi thời gian nhai lại giúp phát hiện bệnh ở bò?",
"a": "A drop in rumination time often signals stress, illness, or digestive problems, helping farmers detect issues early.",
"av": "Thời gian nhai lại giảm thường báo hiệu stress, bệnh tật hoặc vấn đề tiêu hóa, giúp người chăn nuôi phát hiện sớm.",
"v": "",
"f": [
"What is the most important thing in this subject?",
"What did you learn?"
],
"t": "Câu nâng cao",
"d": 40,
"id": 163
}
];
