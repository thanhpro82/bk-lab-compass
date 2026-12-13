import {
  DEFAULT_SITE_CONFIG,
  type Lab,
  type SiteConfigData,
} from "../src/lib/labs";

export const SEED_SITE_CONFIG: SiteConfigData = DEFAULT_SITE_CONFIG;

export const HUST_REAL_LABS: Lab[] = [
  // ==================== 1. Trường CNTT & Truyền thông (SoICT) - 5 trung tâm ====================
  {
    slug: "bk-ai",
    name: "Trung tâm Nghiên cứu Quốc tế về Trí tuệ nhân tạo (BK.AI)",
    faculty: "Trường CNTT & Truyền thông (SoICT)",
    category: "AI & dữ liệu",
    summary:
      "Trung tâm nghiên cứu AI mở trực thuộc SoICT, tập trung vào học máy, thị giác máy tính, xử lý ngôn ngữ tự nhiên tiếng Việt và chuyển giao ứng dụng AI.",
    topics: [
      "Học máy & Học sâu",
      "Xử lý ngôn ngữ tự nhiên (NLP)",
      "Thị giác máy tính & AI tạo sinh",
      "Chuyển giao công nghệ AI",
    ],
    initials: "AI",
    labHead: "GS. Hồ Tú Bảo (GĐ khoa học), TS. Đinh Viết Sang (Phó GĐ điều hành)",
    location: "Tầng 10, Nhà B1, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên các ngành KHMT, Khoa học dữ liệu & AI, KTMT hoặc Toán - Tin nắm vững Python, xác suất thống kê và tư duy thuật toán.",
    recruitment:
      "Tiếp nhận sinh viên nghiên cứu theo các nhóm đề tài AI tại Tầng 10 nhà B1; liên hệ qua email trung tâm hoặc giảng viên hướng dẫn.",
    rhythm:
      "Seminar học thuật định kỳ theo từng nhóm nghiên cứu AI, đọc bài báo quốc tế và thực nghiệm trên hạ tầng GPU.",
    story:
      "Sinh viên tham gia nhóm nghiên cứu tại BK.AI thường bắt đầu từ việc tái hiện baseline bài báo bằng PyTorch, chuẩn hóa tập dữ liệu tiếng Việt rồi mở rộng thành đề tài NCKH hoặc Đồ án tốt nghiệp.",
    source: "Cổng thông tin Trường CNTT & Truyền thông (SoICT)",
    sourceUrl:
      "https://soict.hust.edu.vn/bo-phan/trung-tam-nghien-cuu-quoc-te-ve-tri-tue-nhan-tao",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Tái hiện mô hình phân loại văn bản tiếng Việt trên PyTorch",
        duration: "3 tuần",
        skills: ["Python", "PyTorch", "Git"],
        output: "Mã nguồn tái lập được kèm bảng đánh giá F1-score và phân tích lỗi.",
      },
      {
        title: "Xây dựng bộ kiểm thử truy hồi thông tin trên tài liệu học thuật",
        duration: "4 tuần",
        skills: ["Python", "NLP cơ bản", "Đánh giá mô hình"],
        output: "Script đo Recall@k, tài liệu mô tả lỗi truy hồi và đề xuất cải thiện.",
      },
    ],
    contactChannel:
      "Email bkai@soict.hust.edu.vn, website bkai.ai hoặc văn phòng Tầng 10 Nhà B1",
    contactEmail: "bkai@soict.hust.edu.vn",
    faq: [
      {
        question: "Trung tâm BK.AI có nhận sinh viên đại học năm 2 hoặc năm 3 không?",
        answer:
          "Có. BK.AI vận hành theo mô hình mở, kết nối nhiều nhóm nghiên cứu AI trong trường để sinh viên đăng ký làm quen từ sớm.",
      },
      {
        question: "Cần chuẩn bị gì trước khi gửi email liên hệ BK.AI?",
        answer:
          "Bạn nên gửi CV ngắn, bảng điểm gần nhất, đường dẫn GitHub cá nhân và nêu rõ mảng AI bạn quan tâm.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-bk-ai-1",
        question: "Chưa có bài báo khoa học trước đó có thể xin tham gia nhóm nghiên cứu ở BK.AI không?",
        answer:
          "Được. Phần lớn sinh viên bắt đầu từ bài tập tái hiện mô hình và tham dự seminar đọc paper của nhóm trước khi nhận đề tài chính.",
        answeredBy: "Thông tin tổng hợp từ kênh SoICT",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "bkcs",
    name: "Trung tâm An toàn - An ninh thông tin (BKCS)",
    faculty: "Trường CNTT & Truyền thông (SoICT)",
    category: "An toàn thông tin",
    summary:
      "Nghiên cứu rà soát lỗ hổng, phát hiện và ngăn chặn xâm nhập, kiểm định an toàn hệ thống thông tin, an ninh hạ tầng mạng và bảo vệ bản quyền số.",
    topics: [
      "Rà soát & kiểm thử lỗ hổng hệ thống",
      "Phát hiện & ngăn chặn xâm nhập (IDS/IPS)",
      "Kiểm định an toàn thông tin",
      "An ninh mạng thế hệ mới & bản quyền số",
    ],
    initials: "CS",
    labHead: "PGS.TS. Trần Quang Đức (Giám đốc), ThS. Bùi Trọng Tùng (Phó Giám đốc)",
    location: "Phòng 405, Nhà B1, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên An toàn thông tin, KTMT hoặc KHMT quen dùng Linux, mạng máy tính TCP/IP và muốn thực hành kiểm thử bảo mật.",
    recruitment:
      "Liên hệ qua email bkcs@hust.edu.vn hoặc Phòng 405 nhà B1 để hỏi lịch tiếp nhận sinh viên nghiên cứu và thực tập.",
    rhythm:
      "Sinh hoạt chuyên đề kỹ thuật an ninh mạng, thực hành dựng lab kiểm thử và nghiên cứu đề tài bảo mật cùng giảng viên.",
    story:
      "Thành lập từ năm 2015 tại SoICT, BKCS kết hợp giữa nghiên cứu học thuật về bảo mật hệ thống và các bài toán đánh giá an toàn thông tin thực tế cho doanh nghiệp.",
    source: "Cổng thông tin Trường CNTT & Truyền thông (SoICT)",
    sourceUrl: "https://soict.hust.edu.vn/bo-phan/trung-tam-cyber-security",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Dựng môi trường Docker tái hiện và vá lỗ hổng web theo danh mục OWASP",
        duration: "3 tuần",
        skills: ["Linux", "Docker", "HTTP/Web Security"],
        output: "Báo cáo phân tích nguyên nhân lỗ hổng kèm bản vá và kịch bản kiểm chứng.",
      },
      {
        title: "Phân tích lưu lượng mạng PCAP để phát hiện dấu hiệu xâm nhập",
        duration: "3 tuần",
        skills: ["Wireshark", "Mạng máy tính", "Python"],
        output: "Tập luật cảnh báo bất thường và báo cáo dòng thời gian sự cố.",
      },
    ],
    contactChannel:
      "Email bkcs@hust.edu.vn, website bkcs.hust.edu.vn hoặc Phòng 405 Nhà B1",
    contactEmail: "bkcs@hust.edu.vn",
    faq: [
      {
        question: "Sinh viên ngành KHMT có thể tìm hiểu đề tài tại BKCS không?",
        answer:
          "Được. Nếu bạn vững hệ điều hành, mạng máy tính hoặc lập trình web, bạn có thể ứng tuyển vào các nhánh kiểm thử hệ thống hoặc phân tích log.",
      },
      {
        question: "BKCS có tập trung vào đào tạo thi CTF hay nghiên cứu bảo mật?",
        answer:
          "Trung tâm triển khai cả nghiên cứu học thuật về phát hiện xâm nhập, kiểm định hệ thống lẫn ứng dụng thực tiễn bảo mật doanh nghiệp.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-bkcs-1",
        question: "Sinh viên năm 2 cần học trước môn nào để dễ bắt nhịp tại BKCS?",
        answer:
          "Bạn nên nắm chắc Mạng máy tính, Hệ điều hành Linux và kỹ năng lập trình Python/C cơ bản trước khi liên hệ trung tâm.",
        answeredBy: "Thông tin tổng hợp từ kênh SoICT",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "navis",
    name: "Trung tâm Nghiên cứu Quốc tế về Định vị vệ tinh (NAVIS)",
    faculty: "Trường CNTT & Truyền thông (SoICT)",
    category: "Hệ thống nhúng & IoT",
    summary:
      "Trung tâm hợp tác quốc tế Việt Nam - Italia nghiên cứu công nghệ định vị vệ tinh GNSS/Galileo, xử lý tín hiệu định vị và trạm giám sát đa hệ thống.",
    topics: [
      "Công nghệ định vị vệ tinh (GNSS/Galileo)",
      "Xử lý tín hiệu thu phát vệ tinh",
      "Trạm giám sát chất lượng tín hiệu định vị",
      "Ứng dụng định vị chính xác cao & IoT",
    ],
    initials: "NV",
    labHead: "PGS. Lã Thế Vinh (Giám đốc), GS. Gustavo Belforte (Đồng GĐ Quốc tế)",
    location: "Phòng 605, Thư viện Tạ Quang Bửu, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên KTMT, Điện tử viễn thông hoặc CNTT thích xử lý tín hiệu số, hệ thống nhúng và định vị vệ tinh.",
    recruitment:
      "Liên hệ qua email navis@hust.edu.vn để hỏi lịch tham gia đề tài nghiên cứu và dự án hợp tác quốc tế.",
    rhythm:
      "Làm việc theo nhóm dự án GNSS tại Phòng 605 Thư viện Tạ Quang Bửu, kết hợp trao đổi với đối tác quốc tế châu Âu.",
    story:
      "Thành lập từ năm 2010 trong khuôn khổ dự án châu Âu FP7 SEAGAL, NAVIS vận hành trực tiếp 3 trạm giám sát chất lượng tín hiệu định vị và hợp tác với nhiều viện nghiên cứu châu Âu và Nhật Bản.",
    source: "Cổng thông tin Trường CNTT & Truyền thông (SoICT)",
    sourceUrl: "https://soict.hust.edu.vn/bo-phan/trung-tam-navis",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Giải mã bản tin NMEA/RINEX và trực quan hóa sai số định vị theo thời gian",
        duration: "3 tuần",
        skills: ["Python hoặc MATLAB", "Xử lý dữ liệu chuỗi thời gian"],
        output: "Script đọc dữ liệu trạm thu GNSS và biểu đồ độ lệch tọa độ theo giờ.",
      },
      {
        title: "Kết nối module thu GNSS với thiết bị nhúng gửi tọa độ về máy chủ",
        duration: "4 tuần",
        skills: ["C/C++ nhúng", "UART", "Linux cơ bản"],
        output: "Bản mẫu đọc tọa độ ổn định kèm tài liệu kiểm thử ngoài trời.",
      },
    ],
    contactChannel:
      "Email navis@hust.edu.vn, website navis.hust.edu.vn hoặc Phòng 605 Thư viện Tạ Quang Bửu",
    contactEmail: "navis@hust.edu.vn",
    faq: [
      {
        question: "Trung tâm NAVIS có yêu cầu tiếng Anh tốt không?",
        answer:
          "Đọc hiểu tài liệu tiếng Anh chuyên ngành là lợi thế lớn vì trung tâm thường xuyên hợp tác với các trường đại học châu Âu và tổ chức GNSS quốc tế.",
      },
      {
        question: "Sinh viên Điện tử viễn thông có tham gia đề tài tại NAVIS được không?",
        answer:
          "Được. Đề tài GNSS kết hợp chặt giữa xử lý tín hiệu vô tuyến, hệ thống nhúng và phần mềm phân tích dữ liệu.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-navis-1",
        question: "NAVIS có trạm đo tín hiệu vệ tinh thật để sinh viên thực hành không?",
        answer:
          "Có. Trung tâm đang trực tiếp vận hành 3 trạm giám sát chất lượng tín hiệu định vị đa hệ thống.",
        answeredBy: "Thông tin công bố tại trang NAVIS SoICT",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "edtech-soict",
    name: "Trung tâm Công nghệ và Giải pháp Chuyển đổi số trong Giáo dục (EdTech)",
    faculty: "Trường CNTT & Truyền thông (SoICT)",
    category: "AI & dữ liệu",
    summary:
      "Trung tâm nghiên cứu quốc tế hỗn hợp giữa ĐHBK Hà Nội và Sun* Inc., phát triển nền tảng công nghệ giáo dục, chuyển đổi số đào tạo và ứng dụng AI học tập.",
    topics: [
      "Chuyển đổi số giáo dục (EdTech)",
      "AI hỗ trợ học tập & đánh giá",
      "Hệ thống quản lý đào tạo số",
      "Phân tích dữ liệu học tập",
    ],
    initials: "ED",
    labHead: "TS. Phạm Huy Hoàng (Giám đốc), TS. Đặng Tuấn Linh (Phó Giám đốc)",
    location: "Trường CNTT & Truyền thông, Nhà B1, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên CNTT quan tâm tới phát triển sản phẩm web, ứng dụng AI trong giáo dục và kỹ thuật phần mềm.",
    recruitment:
      "Chưa công bố email trực tiếp và lịch tuyển mới trên trang giới thiệu; liên hệ qua website daotao.ai hoặc đặt câu hỏi ẩn danh.",
    rhythm:
      "Triển khai theo mô hình dự án sản phẩm kết hợp nghiên cứu ứng dụng giữa nhà trường và đối tác doanh nghiệp.",
    story:
      "Trung tâm EdTech hợp tác trực tiếp với Sun* Inc. để đưa công nghệ phần mềm và trí tuệ nhân tạo vào giải quyết bài toán dạy và học quy mô lớn tại Việt Nam.",
    source: "Cổng thông tin Trường CNTT & Truyền thông (SoICT)",
    sourceUrl:
      "https://soict.hust.edu.vn/bo-phan/trung-tam-cong-nghe-va-giai-phap-chuyen-doi-so-trong-giao-duc",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Xây dựng module chấm bài trắc nghiệm và thống kê điểm yếu theo chủ đề",
        duration: "3 tuần",
        skills: ["TypeScript/React", "REST API", "Cơ sở dữ liệu"],
        output: "Bản mẫu giao diện giáo viên xem tỷ lệ trả lời đúng theo từng chuẩn đầu ra.",
      },
      {
        title: "Thử nghiệm gợi ý câu hỏi ôn tập tự động từ giáo trình môn học",
        duration: "4 tuần",
        skills: ["Python", "NLP/LLM cơ bản"],
        output: "Bộ script sinh câu hỏi kèm đánh giá độ bám sát nội dung gốc.",
      },
    ],
    contactChannel:
      "Website https://daotao.ai, điện thoại 097 574 9110 hoặc văn phòng SoICT Nhà B1",
    contactEmail: "",
    faq: [
      {
        question: "Trung tâm EdTech thiên về làm sản phẩm phần mềm hay nghiên cứu lý thuyết?",
        answer:
          "Trung tâm kết hợp cả hai, ưu tiên các giải pháp công nghệ có thể triển khai thực tế vào hoạt động đào tạo và học tập số.",
      },
      {
        question: "Làm sao liên hệ khi trang giới thiệu chưa đăng email riêng?",
        answer:
          "Bạn có thể kiểm tra thông tin trên daotao.ai, gọi số điện thoại công bố hoặc gửi câu hỏi ẩn danh trên HUST Lab Finder.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-edtech-1",
        question: "Trung tâm EdTech có hợp tác doanh nghiệp nào không?",
        answer:
          "Trung tâm được xây dựng theo mô hình trung tâm nghiên cứu quốc tế hỗn hợp giữa ĐHBK Hà Nội và đối tác Sun* Inc. (Nhật Bản).",
        answeredBy: "Thông tin công bố tại trang EdTech SoICT",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "innovation-soict",
    name: "Trung tâm Đổi mới sáng tạo SoICT (Innovation Center)",
    faculty: "Trường CNTT & Truyền thông (SoICT)",
    category: "AI & dữ liệu",
    summary:
      "Đầu mối kết nối nghiên cứu, phát triển sản phẩm R&D gắn với doanh nghiệp, hỗ trợ sinh viên khởi nghiệp sáng tạo, sở hữu trí tuệ và tìm nguồn tài trợ đề tài.",
    topics: [
      "Nghiên cứu & phát triển sản phẩm (R&D)",
      "Chuyển giao công nghệ & Hợp tác doanh nghiệp",
      "Khởi nghiệp sáng tạo (Spin-off / Startup)",
      "Sở hữu trí tuệ trong CNTT",
    ],
    initials: "IN",
    labHead: "TS. Phạm Ngọc Hưng (Giám đốc), TS. Nguyễn An Hưng (Phó Giám đốc)",
    location: "Phòng 407, Nhà B1, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên có ý tưởng sản phẩm công nghệ, muốn ghép nhóm làm đề tài R&D cùng doanh nghiệp hoặc tham gia các cuộc thi sáng tạo kỹ thuật.",
    recruitment:
      "Mở kết nối thường xuyên với các nhóm sinh viên có sản phẩm hoặc nhu cầu tìm bài toán đặt hàng từ doanh nghiệp.",
    rhythm:
      "Tổ chức các đợt kết nối doanh nghiệp, tư vấn cố vấn kỹ thuật và quản lý không gian chia sẻ phòng thí nghiệm tại nhà B1.",
    story:
      "Thành lập từ tháng 3/2019, Trung tâm Đổi mới sáng tạo giúp cầu nối giữa các đề tài sinh viên trong SoICT với bài toán thực tế, học bổng tài trợ và quy trình bảo hộ sản phẩm.",
    source: "Cổng thông tin Trường CNTT & Truyền thông (SoICT)",
    sourceUrl: "https://soict.hust.edu.vn/bo-phan/trung-tam-doi-moi-sang-tao",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Xây dựng bản mẫu MVP giải quyết một bài toán đặt hàng từ doanh nghiệp đối tác",
        duration: "4 tuần",
        skills: ["Phát triển Web/Mobile", "Thiết kế hệ thống", "Thuyết trình kỹ thuật"],
        output: "Bản demo hoạt động thực tế và tài liệu kiến trúc sản phẩm.",
      },
      {
        title: "Khảo sát người dùng và lập hồ sơ kỹ thuật đăng ký cuộc thi sáng tạo sinh viên",
        duration: "3 tuần",
        skills: ["Phân tích yêu cầu", "Viết tài liệu sản phẩm"],
        output: "Bộ tài liệu đặc tả tính năng, phản hồi người thử nghiệm và bản trình bày sản phẩm.",
      },
    ],
    contactChannel: "Email info@soict.hust.edu.vn hoặc Phòng 407 Nhà B1",
    contactEmail: "info@soict.hust.edu.vn",
    faq: [
      {
        question: "Chưa có sẵn nhóm khởi nghiệp thì có thể tìm hiểu hoạt động của trung tâm không?",
        answer:
          "Có. Trung tâm thường chia sẻ thông tin học bổng, đề tài đặt hàng từ doanh nghiệp và các chương trình kết nối sinh viên SoICT.",
      },
      {
        question: "Trung tâm có hỗ trợ tư vấn bản quyền phần mềm hoặc sở hữu trí tuệ không?",
        answer:
          "Có. Đây là một trong các nhiệm vụ chính được công bố của Innovation Center nhằm hỗ trợ cán bộ và sinh viên đưa sản phẩm ra thị trường.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-innov-1",
        question: "Địa điểm làm việc của Innovation Center nằm ở đâu?",
        answer:
          "Văn phòng trung tâm đặt tại Phòng 407, Nhà B1, Đại học Bách khoa Hà Nội.",
        answeredBy: "Thông tin công bố tại trang Innovation Center SoICT",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 2. Trường Điện - Điện tử (SEEE) - 10 PTN NC ====================
  {
    slug: "sensor-lab",
    name: "PTN NC Cảm biến (Sensor Lab)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Tự động hóa",
    category: "Hệ thống nhúng & IoT",
    summary:
      "Nghiên cứu cảm biến thông minh và ứng dụng xử lý tín hiệu, AI trong nhà thông minh, đô thị thông minh, nông nghiệp chính xác và nhà máy thông minh (47 công bố).",
    topics: [
      "Cảm biến thông minh (Smart Sensors)",
      "Hệ thống thông minh & IoT",
      "AI và Công nghệ dữ liệu cảm biến",
      "Nông nghiệp chính xác & Nhà máy thông minh",
    ],
    initials: "SL",
    labHead: "PGS.TS Nguyễn Quốc Cường (Trưởng phòng)",
    location: "Khoa Tự động hóa, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Tự động hóa, Điện tử hoặc KTMT quan tâm tới đọc dữ liệu cảm biến, xử lý tín hiệu và học máy ứng dụng.",
    recruitment:
      "Trang giới thiệu SEEE chưa công bố email trực tiếp của lab và lịch tuyển mới; liên hệ qua văn phòng SEEE hoặc hỏi ẩn danh.",
    rhythm:
      "Nhóm gồm 5 giảng viên nghiên cứu với 6 đề tài và 47 công bố quốc tế về nhận dạng hoạt động, xử lý tín hiệu âm thanh và cảm biến.",
    story:
      "Thành lập năm 2023 thuộc Khoa Tự động hóa SEEE, Sensor Lab có nhiều công bố Q1 kết hợp giữa dữ liệu cảm biến thực tế và mạng học sâu.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/sensor-lab/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Thu thập dữ liệu cảm biến gia tốc và huấn luyện mô hình nhận dạng hoạt động cơ bản",
        duration: "4 tuần",
        skills: ["Python", "Cảm biến IMU", "Học máy cơ bản"],
        output: "Tập dữ liệu đã lọc nhiễu và báo cáo độ chính xác phân loại 4 trạng thái vận động.",
      },
      {
        title: "Thiết kế mạch đọc cảm biến môi trường truyền dữ liệu không dây theo chu kỳ",
        duration: "3 tuần",
        skills: ["C nhúng", "ESP32/STM32", "Giao tiếp I2C/SPI"],
        output: "Firmware thu nhận ổn định kèm biểu đồ dữ liệu ghi trong 24 giờ.",
      },
    ],
    contactChannel:
      "Trang SEEE Sensor Lab hoặc văn phòng Trường SEEE (seee-office@hust.edu.vn, 024 3869 6211)",
    contactEmail: "",
    faq: [
      {
        question: "Sensor Lab làm thiên về phần cứng cảm biến hay xử lý dữ liệu bằng AI?",
        answer:
          "Lab kết hợp cả hai: vừa làm cảm biến thông minh cho nhà máy và nông nghiệp, vừa ứng dụng học sâu xử lý tín hiệu âm thanh và hoạt động người dùng.",
      },
      {
        question: "Làm sao để xin gặp giảng viên phụ trách khi chưa có email trực tiếp trên trang lab?",
        answer:
          "Bạn có thể gửi câu hỏi ẩn danh trên trang này hoặc liên hệ văn phòng Trường SEEE để nhận đầu mối trao đổi với Khoa Tự động hóa.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-sensor-1",
        question: "Trưởng phòng thí nghiệm Sensor Lab hiện tại là ai?",
        answer:
          "Theo cổng thông tin SEEE, Sensor Lab do PGS.TS Nguyễn Quốc Cường làm Trưởng phòng cùng 4 giảng viên thành viên.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "smart-grid",
    name: "PTN NC Hệ thống điện thông minh (Smart Power System Lab)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Điện",
    category: "Năng lượng & Môi trường",
    summary:
      "Nghiên cứu vận hành lưới điện phân phối thông minh, tích hợp hệ thống lưu trữ năng lượng lai, tối ưu hóa lưới điện và chuyển đổi số ngành điện.",
    topics: [
      "Lưới điện thông minh (Smart Grid)",
      "Vận hành lưới điện tích hợp lưu trữ năng lượng",
      "AI & Công nghệ dữ liệu cho hệ thống điện",
      "Tối ưu hóa mạng phân phối điện",
    ],
    initials: "SG",
    labHead: "PGS.TS Nguyễn Quốc Minh (Trưởng phòng)",
    location: "Khoa Điện, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Kỹ thuật điện, Hệ thống điện hoặc Điều khiển tự động hóa biết MATLAB/Python và phân tích mạng điện.",
    recruitment:
      "Trang SEEE chưa đăng email trực tiếp và lịch tuyển mới; sinh viên liên hệ Khoa Điện hoặc gửi câu hỏi ẩn danh.",
    rhythm:
      "Quy tụ 9 giảng viên Khoa Điện với 30 công bố khoa học về tối ưu lưới điện phân phối và hệ thống năng lượng.",
    story:
      "Các công bố gần đây của nhóm giải quyết trực tiếp bài toán vận hành lưới phân phối tích hợp lưu trữ lai và tối ưu tiết diện dây dẫn theo đồ thị phụ tải ngày.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/smart-grid/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Mô phỏng trào lưu công suất trên lưới phân phối mẫu IEEE 33 nút",
        duration: "3 tuần",
        skills: ["Python (pandapower) hoặc MATLAB", "Giải tích mạch điện"],
        output: "Biểu đồ phân bố điện áp nút và tính toán tổn thất công suất theo giờ.",
      },
      {
        title: "Lập mô hình tối ưu lịch sạc xả pin lưu trữ để cắt đỉnh phụ tải ngày",
        duration: "4 tuần",
        skills: ["Python", "Tối ưu hóa tuyến tính"],
        output: "Báo cáo so sánh đường cong phụ tải trước và sau khi tích hợp pin lưu trữ.",
      },
    ],
    contactChannel:
      "Trang SEEE Smart Grid hoặc văn phòng Trường SEEE (seee-office@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "Chưa học sâu về tối ưu hóa toán học có làm đề tài lưới điện thông minh được không?",
        answer:
          "Được. Bạn có thể bắt đầu từ mô phỏng lưới phân phối cơ bản bằng pandapower hoặc MATLAB rồi học dần phần tối ưu.",
      },
      {
        question: "Smart Grid Lab khác gì với PGRE Lab trong cùng Khoa Điện?",
        answer:
          "Cả hai đều thuộc Khoa Điện SEEE và có sự phối hợp; bạn có thể dùng tính năng So sánh lab để đối chiếu trưởng phòng, sản phẩm và hướng đề tài cụ thể.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-sgrid-1",
        question: "Phòng thí nghiệm Smart Grid hiện có bao nhiêu giảng viên tham gia?",
        answer:
          "Theo trang SEEE, phòng thí nghiệm có 9 thành viên do PGS.TS Nguyễn Quốc Minh làm Trưởng phòng.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "wicom-lab",
    name: "PTN NC Truyền thông vô tuyến (WicomLab)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Kỹ thuật Truyền thông",
    category: "An toàn thông tin",
    summary:
      "Nghiên cứu truyền thông vô tuyến 5G/6G, Massive MIMO, an toàn an ninh mạng truyền thông, giao diện não - máy tính không dây và hệ thu phát OFDM.",
    topics: [
      "Massive MIMO hướng tới 6G & OFDM",
      "An toàn & An ninh mạng vô tuyến",
      "Digital twin điều khiển robot bay",
      "Giao diện não - máy tính (BCI) EEG không dây",
    ],
    initials: "WC",
    labHead: "GS.TS Nguyễn Văn Đức (Trưởng phòng)",
    location: "Phòng 715-717, Tòa nhà C7, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Điện tử viễn thông, Kỹ thuật truyền thông hoặc CNTT nắm xử lý tín hiệu số, mạng truyền thông và lập trình MATLAB/Python/C++.",
    recruitment:
      "Trang SEEE chưa công bố email riêng của lab và lịch tuyển kỳ mới; sinh viên có thể ghé khu vực C7-715/717 hoặc liên hệ qua văn phòng SEEE.",
    rhythm:
      "Hoạt động tại Phòng 715-717 Tòa nhà C7 với 8 giảng viên, 7 sản phẩm nghiên cứu, 8 đề tài, 30 công bố và 3 văn bằng SHTT.",
    story:
      "WicomLab nổi bật với các sản phẩm thực nghiệm đa dạng từ hệ thu phát OFDM, hệ sonar 3D, thông tin thủy âm số đến BCI bằng EEG không dây.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/wicom/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Mô phỏng chuỗi thu phát OFDM trên kênh pha-đinh đa đường bằng MATLAB/Python",
        duration: "3 tuần",
        skills: ["MATLAB hoặc Python", "Xử lý tín hiệu số"],
        output: "Đường cong tỷ lệ lỗi bit BER theo SNR với 2 sơ đồ điều chế QPSK và 16-QAM.",
      },
      {
        title: "Phân tích nhiễu và tách đặc trưng cơ bản trên tín hiệu EEG không dây",
        duration: "4 tuần",
        skills: ["Python", "Biến đổi Fourier/Lọc số"],
        output: "Script tiền xử lý tín hiệu và biểu đồ phổ công suất theo dải tần.",
      },
    ],
    contactChannel:
      "Phòng 715-717 Tòa nhà C7 hoặc văn phòng Trường SEEE (seee-office@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "WicomLab có thiết bị phần cứng vô tuyến để thực hành ngoài mô phỏng không?",
        answer:
          "Có. Lab đặt tại phòng 715-717 Tòa nhà C7 và đã xây dựng 7 sản phẩm thực tế như hệ thu phát OFDM và hệ thông tin thủy âm số.",
      },
      {
        question: "Sinh viên quan tâm tới an ninh mạng truyền thông có phù hợp với WicomLab không?",
        answer:
          "Phù hợp. An toàn và an ninh mạng cho truyền thông số là một trong các hướng nghiên cứu chính được SEEE công bố cho WicomLab.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-wicom-1",
        question: "Phòng thí nghiệm WicomLab nằm ở tòa nhà nào trong trường?",
        answer:
          "WicomLab đặt tại Phòng 715-717, Tòa nhà C7, Đại học Bách khoa Hà Nội.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "bkic",
    name: "PTN NC Thiết kế vi mạch và hệ thống nhúng (BKIC)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Điện tử",
    category: "Bán dẫn & Vi mạch",
    summary:
      "Phòng thí nghiệm chủ lực về thiết kế vi mạch tương tự, vi mạch số và hệ thống nhúng (kết hợp nhóm nghiên cứu Thiết kế IC tương tự và nhóm EDABK) với 20 sản phẩm.",
    topics: [
      "Thiết kế vi mạch tương tự (Analog IC)",
      "Thiết kế vi mạch số & EDABK",
      "Công nghệ bán dẫn & Thiết kế RTL/FPGA",
      "Hệ thống nhúng & AI phần cứng",
    ],
    initials: "IC",
    labHead: "PGS.TS Phạm Nguyễn Thanh Loan (Trưởng PTN), PGS.TS Nguyễn Đức Minh (Trưởng nhóm EDABK)",
    location: "Khoa Điện tử, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Kỹ thuật điện tử, Thiết kế vi mạch hoặc KTMT nắm vững Mạch điện tử, Kỹ thuật số và kiến trúc máy tính.",
    recruitment:
      "Trang giới thiệu SEEE chưa đăng email trực tiếp của lab; sinh viên liên hệ Khoa Điện tử SEEE hoặc hỏi ẩn danh để biết đợt tuyển nhóm EDABK/Analog IC.",
    rhythm:
      "Gồm 10 giảng viên giàu kinh nghiệm với 20 sản phẩm nghiên cứu, 30 công bố và 1 bằng SHTT trong lĩnh vực bán dẫn và hệ thống nhúng.",
    story:
      "BKIC quy tụ hai hướng cốt lõi của ngành vi mạch tại Bách Khoa: thiết kế IC tương tự do PGS.TS Phạm Nguyễn Thanh Loan phụ trách và nhóm thiết kế vi mạch số EDABK do PGS.TS Nguyễn Đức Minh dẫn dắt.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/ic-design/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Thiết kế và kiểm thử khối giao tiếp UART hoặc FIFO bằng Verilog kèm testbench",
        duration: "3 tuần",
        skills: ["Verilog", "Kỹ thuật số", "GTKWave/Verilator"],
        output: "Mã RTL tổng hợp được và dạng sóng mô phỏng vượt qua toàn bộ ca kiểm thử.",
      },
      {
        title: "Mô phỏng mạch khuếch đại vi sai CMOS cơ bản và phân tích độ lợi - băng thông",
        duration: "4 tuần",
        skills: ["SPICE/LTspice", "Linh kiện điện tử"],
        output: "Đồ thị đáp ứng tần số AC và bảng thông số độ lợi, biên pha.",
      },
    ],
    contactChannel:
      "Trang SEEE BKIC hoặc văn phòng Trường SEEE (seee-office@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "BKIC có cả nhánh thiết kế vi mạch tương tự lẫn vi mạch số không?",
        answer:
          "Có. Trang chính thức SEEE nêu rõ BKIC gồm nhóm Thiết kế IC tương tự và nhóm nghiên cứu EDABK.",
      },
      {
        question: "Sinh viên năm 2 nên tự luyện công cụ gì trước khi xin vào hướng vi mạch?",
        answer:
          "Nếu theo hướng số, bạn nên luyện Verilog với Icarus Verilog/GTKWave; nếu theo hướng tương tự, hãy làm quen mô phỏng mạch trên LTspice.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-bkic-1",
        question: "Ai phụ trách các nhóm nghiên cứu trong BKIC?",
        answer:
          "PGS.TS Phạm Nguyễn Thanh Loan là Trưởng PTN và trưởng nhóm Thiết kế IC tương tự; PGS.TS Nguyễn Đức Minh phụ trách nhóm nghiên cứu EDABK.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "mocar",
    name: "PTN NC Điều khiển chuyển động và Robot ứng dụng (MoCaR)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Tự động hóa",
    category: "Robot & Tự động hóa",
    summary:
      "Nghiên cứu điều khiển chuyển động chính xác, điều khiển bền vững phi tuyến (ADRC, LQR, mờ loại 2) cho robot song song, con lắc ngược và robot ứng dụng công nghiệp.",
    topics: [
      "Điều khiển chuyển động chính xác",
      "Robot song song & Tay máy công nghiệp",
      "Điều khiển phi tuyến bền vững (ADRC/LQR)",
      "Hệ thống thông minh & Tự động hóa",
    ],
    initials: "MC",
    labHead: "PGS.TS Nguyễn Tùng Lâm (Trưởng phòng)",
    location: "Khoa Tự động hóa, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Điều khiển tự động hóa, Cơ điện tử hoặc Robot có nền tảng toán điều khiển, MATLAB/Simulink và C++/ROS cơ bản.",
    recruitment:
      "Liên hệ trực tiếp qua email chính thức của Trưởng phòng thí nghiệm để hỏi lịch tiếp nhận sinh viên nghiên cứu và làm đồ án.",
    rhythm:
      "Nhóm 10 giảng viên Khoa Tự động hóa triển khai 5 đề tài và 30 công bố quốc tế về điều khiển robot và hệ cơ điện.",
    story:
      "Các công trình mới của MoCaR tập trung vào thuật toán điều khiển kháng nhiễu ADRC cho robot song song Biglide và hệ thống tự động có tham số bất định.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/mocar/",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Thiết kế bộ điều khiển LQR cân bằng mô hình xe - con lắc ngược trên Simulink",
        duration: "3 tuần",
        skills: ["MATLAB/Simulink", "Lý thuyết điều khiển tự động"],
        output: "Mô hình mô phỏng và đồ thị đáp ứng góc lệch khi có nhiễu xung tác động.",
      },
      {
        title: "Lập trình điều khiển bám quỹ đạo cho cánh tay robot 2 bậc tự do",
        duration: "4 tuần",
        skills: ["C++ hoặc Python", "Động học robot cơ bản"],
        output: "Mã mô phỏng quỹ đạo và phân tích sai số bám theo tốc độ chuyển động.",
      },
    ],
    contactChannel: "Email Trưởng phòng PGS.TS Nguyễn Tùng Lâm: lam.nguyentung@hust.edu.vn",
    contactEmail: "lam.nguyentung@hust.edu.vn",
    faq: [
      {
        question: "Cần học xong môn Điều khiển phi tuyến mới vào MoCaR được không?",
        answer:
          "Không bắt buộc. Bạn chỉ cần nắm chắc Lý thuyết điều khiển tự động cơ bản và biết dùng MATLAB/Simulink để bắt đầu bài tập mô phỏng.",
      },
      {
        question: "MoCaR có hướng dẫn Đồ án tốt nghiệp mảng điều khiển robot không?",
        answer:
          "Có. Lab có 10 giảng viên Khoa Tự động hóa hướng dẫn cả đề tài NCKH sinh viên và Đồ án tốt nghiệp.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-mocar-1",
        question: "Liên hệ với PTN MoCaR qua địa chỉ email nào?",
        answer:
          "Trang chính thức SEEE công bố email liên hệ trực tiếp là lam.nguyentung@hust.edu.vn (PGS.TS Nguyễn Tùng Lâm).",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "cti-lab4evs",
    name: "PTN NC Xe điện (CTI Lab4EVs)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Tự động hóa",
    category: "Năng lượng & Môi trường",
    summary:
      "Nghiên cứu quản lý năng lượng thông minh cho xe điện, bộ sạc hai chiều kết nối lưới (V2G), chẩn đoán lỗi động cơ bằng AI và kỹ thuật điều khiển xe điện.",
    topics: [
      "Quản lý năng lượng xe điện (EV)",
      "Bộ sạc hai chiều Vehicle-to-Grid (V2G)",
      "Chẩn đoán lỗi hệ truyền động bằng AI",
      "Điều khiển thông minh & Năng lượng bền vững",
    ],
    initials: "EV",
    labHead: "PGS.TS Võ Duy Thành (Trưởng phòng)",
    location: "Khoa Tự động hóa, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Tự động hóa, Kỹ thuật điện hoặc Kỹ thuật ô tô yêu thích xe điện, điện tử công suất và lập trình mô phỏng.",
    recruitment:
      "Trang SEEE chưa công bố email riêng của lab và lịch tuyển kỳ tới; liên hệ qua văn phòng SEEE hoặc gửi câu hỏi ẩn danh.",
    rhythm:
      "Nhóm nghiên cứu tinh gọn gồm 4 giảng viên (cùng GS.TSKH Trần Hoài Linh) với 30 công bố về quản lý năng lượng xe điện và chẩn đoán lỗi.",
    story:
      "CTI Lab4EVs tập trung vào những bài toán sát thị trường xe điện hiện nay như tối ưu quản lý năng lượng trên xe, sạc hai chiều V2G và chẩn đoán rung động bằng mạng học sâu.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/cti-lab4evs/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Mô phỏng chu trình tiêu thụ năng lượng xe điện trên đường chạy đô thị",
        duration: "3 tuần",
        skills: ["MATLAB/Simulink hoặc Python", "Động lực học cơ bản"],
        output: "Biểu đồ mức tiêu hao pin theo chu trình vận tốc chuẩn và quãng đường ước tính.",
      },
      {
        title: "Phân loại trạng thái lỗi động cơ từ dữ liệu cảm biến rung bằng học máy",
        duration: "4 tuần",
        skills: ["Python", "Xử lý tín hiệu FFT", "Scikit-learn/PyTorch"],
        output: "Pipeline trích xuất đặc trưng phổ tần và báo cáo độ chính xác chẩn đoán.",
      },
    ],
    contactChannel:
      "Trang SEEE CTI Lab4EVs hoặc văn phòng Trường SEEE (seee-office@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "Sinh viên ngành Kỹ thuật ô tô có thể tìm hiểu hướng xe điện ở lab này không?",
        answer:
          "Được. Đề tài quản lý năng lượng và truyền động xe điện mang tính liên ngành giữa Tự động hóa, Điện tử công suất và Ô tô.",
      },
      {
        question: "Lab có làm mảng chẩn đoán lỗi bằng AI không?",
        answer:
          "Có. Một trong các công bố gần nhất của lab là mạng chú ý đa phương thức chẩn đoán lỗi động cơ từ dữ liệu rung.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-ev-1",
        question: "Ai là Trưởng phòng thí nghiệm Xe điện CTI Lab4EVs?",
        answer:
          "PTN NC Xe điện thành lập năm 2023 do PGS.TS Võ Duy Thành làm Trưởng phòng.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "biomed-seee",
    name: "PTN NC Kỹ thuật y sinh (BioMed SEEE)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Điện tử",
    category: "Y sinh & Thực phẩm",
    summary:
      "Nghiên cứu công nghệ sức khỏe, xử lý tín hiệu và hình ảnh y sinh, hệ thống hỗ trợ người khiếm thính (WeSign) và ứng dụng AI trong thiết bị y tế.",
    topics: [
      "Khoa học & Công nghệ sức khỏe",
      "Xử lý tín hiệu y sinh & Thiết bị y tế",
      "AI hỗ trợ giáo dục & chăm sóc sức khỏe",
      "Công nghệ sinh học & Dữ liệu y sinh",
    ],
    initials: "BM",
    labHead: "TS. Nguyễn Việt Dũng (Trưởng phòng)",
    location: "Khoa Điện tử, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Kỹ thuật y sinh, Kỹ thuật điện tử hoặc CNTT quan tâm tới thiết bị y tế, tín hiệu sinh học và phần mềm chăm sóc sức khỏe.",
    recruitment:
      "Trang SEEE chưa đăng email trực tiếp và lịch nhận sinh viên mới; liên hệ văn phòng SEEE hoặc gửi câu hỏi ẩn danh trên trang này.",
    rhythm:
      "Một trong những lab đông thành viên nhất SEEE với 14 giảng viên, 30 công bố khoa học và 1 bằng sở hữu trí tuệ.",
    story:
      "BioMed SEEE theo đuổi các đề tài gắn trực tiếp với cộng đồng như hệ thống phần mềm WeSign hỗ trợ học ngôn ngữ ký hiệu Việt Nam cho người khiếm thính và các bài toán tín hiệu y sinh.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/biomedical/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Lọc nhiễu đường nền và phát hiện đỉnh R trên tín hiệu điện tim ECG công khai",
        duration: "3 tuần",
        skills: ["Python", "SciPy/Xử lý tín hiệu số"],
        output: "Mã nguồn xử lý tập MIT-BIH kèm biểu đồ so sánh tín hiệu trước và sau lọc.",
      },
      {
        title: "Xây dựng module nhận dạng cử chỉ ngôn ngữ ký hiệu cơ bản qua webcam",
        duration: "4 tuần",
        skills: ["Python", "OpenCV", "MediaPipe/PyTorch"],
        output: "Demo nhận diện 10 ký hiệu cơ bản kèm độ chính xác thử nghiệm.",
      },
    ],
    contactChannel:
      "Trang SEEE BioMed hoặc văn phòng Trường SEEE (seee-office@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "Sinh viên CNTT không học chuyên ngành Kỹ thuật y sinh có theo được không?",
        answer:
          "Được. Nhiều đề tài của lab cần kỹ năng lập trình phần mềm, AI và xử lý dữ liệu y sinh.",
      },
      {
        question: "BioMed SEEE khác gì với PTN Vật liệu Y sinh của SMSE?",
        answer:
          "BioMed SEEE tập trung vào điện tử y sinh, tín hiệu, phần mềm và thiết bị y tế; PTN Vật liệu Y sinh của SMSE tập trung vào chế tạo vật liệu cấy ghép, màng mỏng và hạt nano y sinh.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-biomed-1",
        question: "Quy mô đội ngũ giảng viên của PTN Kỹ thuật y sinh SEEE như thế nào?",
        answer:
          "Lab thành lập năm 2023 do TS. Nguyễn Việt Dũng làm Trưởng phòng với tổng cộng 14 giảng viên thành viên.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "hipems",
    name: "PTN NC Máy điện hiệu năng cao (HiPEMS)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Điện",
    category: "Năng lượng & Môi trường",
    summary:
      "Thiết kế và tối ưu máy điện hiệu suất cao, hệ truyền động điện cho xe điện và UAV, bảo trì dự báo bằng AI và tích hợp điện tử công suất.",
    topics: [
      "Thiết kế & tối ưu máy điện hiệu năng cao",
      "Hệ truyền động cho xe điện & UAV",
      "Điện tử công suất & Điều khiển chuyển động",
      "Giám sát & bảo trì dự báo bằng AI",
    ],
    initials: "HP",
    labHead: "TS. Phùng Anh Tuấn (Trưởng phòng)",
    location: "Khoa Điện, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Kỹ thuật điện, Cơ điện tử hoặc Tự động hóa quan tâm tới máy điện, truyền động điện và mô phỏng điện từ.",
    recruitment:
      "Trang SEEE chưa công bố email trực tiếp của lab và lịch tuyển mới; liên hệ văn phòng SEEE hoặc gửi câu hỏi ẩn danh.",
    rhythm:
      "Quy tụ 11 giảng viên, nghiên cứu viên và học viên cao học với 4 đề tài, 30 công bố và 1 sáng chế.",
    story:
      "HiPEMS kết hợp mô phỏng trường điện từ thiết kế động cơ với xu hướng điện khí hóa giao thông (EV, UAV) và chẩn đoán tình trạng thiết bị điện bằng trí tuệ nhân tạo.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/hipems/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Mô phỏng đặc tính mô-men và hiệu suất động cơ đồng bộ nam châm vĩnh cửu (PMSM)",
        duration: "4 tuần",
        skills: ["MATLAB/Simulink hoặc FEMM", "Máy điện cơ bản"],
        output: "Đường đặc tính tốc độ - mô-men và bản đồ hiệu suất động cơ mẫu.",
      },
      {
        title: "Phân tích dòng điện pha để phát hiện sớm lỗi ngắn mạch cuộn dây stator",
        duration: "3 tuần",
        skills: ["Python/MATLAB", "Phân tích phổ tín hiệu"],
        output: "Script trích xuất đặc trưng hài dòng điện và báo cáo ngưỡng cảnh báo.",
      },
    ],
    contactChannel:
      "Trang SEEE HiPEMS hoặc văn phòng Trường SEEE (seee-office@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "HiPEMS có làm đề tài truyền động cho máy bay không người lái UAV không?",
        answer:
          "Có. Trang giới thiệu SEEE ghi rõ hệ truyền động cho xe điện và UAV là một trong các hướng nghiên cứu chính của HiPEMS.",
      },
      {
        question: "Sinh viên năm 2 chưa học môn Máy điện có bắt đầu tìm hiểu được không?",
        answer:
          "Bạn có thể bắt đầu từ nhánh xử lý dữ liệu giám sát thiết bị bằng Python hoặc mô phỏng mạch truyền động cơ bản trước.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-hipems-1",
        question: "HiPEMS thành lập năm nào và do ai phụ trách?",
        answer:
          "PTN NC Máy điện hiệu năng cao thành lập năm 2023 do TS. Phùng Anh Tuấn phụ trách với 11 thành viên.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "aselab",
    name: "PTN NC Điện tử hàng không - vũ trụ (ASELAB)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Kỹ thuật Truyền thông",
    category: "Robot & Tự động hóa",
    summary:
      "Nghiên cứu điện tử hàng không - vũ trụ, hệ giả lập mô phỏng chuyển động VR 3/6 bậc tự do, UAV cánh bằng cất cánh thẳng đứng (VTOL) và AI chuỗi thời gian.",
    topics: [
      "UAV cánh bằng cất cánh thẳng đứng (VTOL)",
      "Hệ giả lập chuyển động VR 3/6 bậc tự do",
      "Điện tử hàng không - vũ trụ & Dẫn đường",
      "AI dự báo chuỗi thời gian đa biến",
    ],
    initials: "AS",
    labHead: "PGS.TS Nguyễn Hữu Trung (Trưởng phòng)",
    location: "Khoa Kỹ thuật Truyền thông, Trường Điện - Điện tử (SEEE)",
    eligibility:
      "Sinh viên Điện tử, Truyền thông, Tự động hóa hoặc Kỹ thuật hàng không thích làm UAV, hệ thống nhúng và mô phỏng chuyển động.",
    recruitment:
      "Liên hệ trực tiếp Trưởng phòng thí nghiệm qua email công bố trên trang SEEE để hỏi lịch tiếp nhận sinh viên nghiên cứu.",
    rhythm:
      "Gồm 8 thành viên với 2 sản phẩm tiêu biểu (VR 3/6 bậc tự do và UAV VTOL), 21 công bố quốc tế và 1 văn bằng SHTT.",
    story:
      "ASELAB kết hợp phần cứng điện tử hàng không, chế tạo bay thử UAV VTOL và các mô hình học sâu dự báo chuỗi thời gian công bố trên tạp chí Q1.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/aselab/",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Mô phỏng động lực học bay và bộ điều khiển ổn định góc cho UAV trên PX4/Gazebo",
        duration: "4 tuần",
        skills: ["Linux", "PX4/ROS 2 hoặc MATLAB", "Điều khiển PID"],
        output: "Kịch bản cất cánh, bay theo điểm tọa độ và đồ thị sai số độ cao.",
      },
      {
        title: "Đọc dữ liệu cảm biến IMU kết hợp lọc định hướng cho mô phỏng chuyển động",
        duration: "3 tuần",
        skills: ["C/C++ hoặc Python", "Bộ lọc Kalman/Madgwick"],
        output: "Chương trình ước lượng góc roll/pitch/yaw theo thời gian thực.",
      },
    ],
    contactChannel:
      "Email PGS.TS Nguyễn Hữu Trung: trung.nguyenhuu@hust.edu.vn",
    contactEmail: "trung.nguyenhuu@hust.edu.vn",
    faq: [
      {
        question: "ASELAB khác gì với nhóm BK-IAV bên Trường Cơ khí?",
        answer:
          "ASELAB thuộc SEEE tập trung mạnh vào điện tử hàng không, dẫn đường, giả lập VR và AI tín hiệu; BK-IAV thuộc SME tập trung sâu vào kết cấu khí động học, vật liệu composite và hệ thống bay UAV.",
      },
      {
        question: "Sinh viên chưa từng lắp UAV có theo được không?",
        answer:
          "Được. Bạn có thể bắt đầu bằng mô phỏng bay trên máy tính hoặc lập trình xử lý tín hiệu cảm biến.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-aselab-1",
        question: "Hai sản phẩm nghiên cứu nổi bật của ASELAB là gì?",
        answer:
          "Trang SEEE công bố 2 sản phẩm tiêu biểu gồm Hệ giả lập mô phỏng chuyển động VR 3/6 bậc tự do và UAV cánh bằng cất cánh thẳng đứng (VTOL).",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "sigm",
    name: "PTN NC Xử lý tín hiệu, thông tin và nội dung đa phương tiện (SigM)",
    faculty: "Trường Điện - Điện tử (SEEE) · Khoa Kỹ thuật Truyền thông",
    category: "AI & dữ liệu",
    summary:
      "Nghiên cứu thị giác máy tính, xử lý tín hiệu đa phương tiện và AI y tế với các sản phẩm thực tế như tiên lượng chấn thương sọ não (TBI) và phân tích lớp học.",
    topics: [
      "Thị giác máy tính & Nội dung đa phương tiện",
      "AI tiên lượng chấn thương sọ não (TBI)",
      "Nhận dạng hoạt động trong lớp học",
      "Quản lý dữ liệu y tế số an toàn",
    ],
    initials: "SM",
    labHead: "PGS.TS Lê Thị Lan (Trưởng phòng)",
    location: "Phòng E.802, E.804, E.806, E.808 - Nhà C7, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Điện tử truyền thông, CNTT hoặc Khoa học dữ liệu có nền tảng Python, xử lý ảnh và học sâu bằng PyTorch.",
    recruitment:
      "Liên hệ qua email Trưởng phòng thí nghiệm và theo dõi thông tin nhóm tại website sigm-seee.github.io.",
    rhythm:
      "Hoạt động tại cụm 4 phòng E.802-E.808 nhà C7 với 7 giảng viên (nhiều PGS.TS đầu ngành thị giác máy tính), 3 sản phẩm và 30 công bố.",
    story:
      "SigM sở hữu đội ngũ giảng viên mạnh về thị giác máy tính và xử lý đa phương tiện tại nhà C7, nổi tiếng với các đề tài ảnh y tế và phân tích hành vi bằng video.",
    source: "Cổng nghiên cứu Trường Điện - Điện tử (SEEE)",
    sourceUrl: "https://seee.hust.edu.vn/vi/nghien-cuu/sigm/",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Phân đoạn vùng tổn thương trên ảnh cắt lớp y tế công khai bằng U-Net",
        duration: "4 tuần",
        skills: ["Python", "PyTorch", "OpenCV"],
        output: "Mã nguồn huấn luyện và báo cáo chỉ số Dice/IoU trên tập kiểm thử.",
      },
      {
        title: "Nhận dạng tư thế và hành động học tập cơ bản từ chuỗi khung hình video",
        duration: "3 tuần",
        skills: ["Python", "Pose Estimation", "Xử lý video"],
        output: "Demo trích xuất khung xương và phân loại 3 hành động trong lớp học.",
      },
    ],
    contactChannel:
      "Email PGS.TS Lê Thị Lan: lan.lethi1@hust.edu.vn, website https://sigm-seee.github.io, Phòng E.802-E.808 Nhà C7",
    contactEmail: "lan.lethi1@hust.edu.vn",
    faq: [
      {
        question: "SigM có nhận sinh viên SoICT làm mảng thị giác máy tính không?",
        answer:
          "Bạn có thể gửi email giới thiệu kỹ năng Python/PyTorch và định hướng nghiên cứu trực tiếp tới Trưởng phòng để trao đổi cơ hội tham gia.",
      },
      {
        question: "Website giới thiệu các bài báo và dự án của SigM ở đâu?",
        answer:
          "Nhóm công bố thông tin tại https://sigm-seee.github.io và trên cổng nghiên cứu của Trường SEEE.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-sigm-1",
        question: "Phòng thí nghiệm SigM đặt ở đâu tại ĐHBK Hà Nội?",
        answer:
          "SigM đặt tại Phòng E.802, E.804, E.806, E.808, Nhà C7, Đại học Bách khoa Hà Nội.",
        answeredBy: "Thông tin công bố tại trang SEEE",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 3. Trường Cơ khí (SME) - 6 trung tâm & NNC ====================
  {
    slug: "smart-factory-sme",
    name: "Phòng thí nghiệm Nhà máy số thông minh (SME)",
    faculty: "Trường Cơ khí (SME)",
    category: "Robot & Tự động hóa",
    summary:
      "Trung tâm liên ngành công nghệ 4.0 tích hợp thiết kế CAD/CAM/CAE, lập trình PLC tự động hóa công nghiệp, robot công nghiệp, IoT và quản trị sản xuất.",
    topics: [
      "Thiết kế cơ khí CAD/CAM/CAE",
      "PLC & Thiết bị tự động công nghiệp",
      "Robot công nghiệp",
      "IoT công nghiệp & Quản trị sản xuất số",
    ],
    initials: "SF",
    labHead: "Ban điều hành Trung tâm Kỹ thuật Nhà máy số thông minh (SME)",
    location: "Trường Cơ khí (SME), ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Cơ khí, Cơ điện tử, Điều khiển tự động hóa, Điện tử viễn thông, IoT hoặc Quản lý kinh tế quan tâm tới nhà máy thông minh.",
    recruitment:
      "Trang giới thiệu SME chưa công bố email trực tiếp của phòng thí nghiệm; liên hệ văn phòng Trường Cơ khí (P.614M-C7, sme@hust.edu.vn) hoặc hỏi ẩn danh.",
    rhythm:
      "Tổ chức đào tạo thực hành liên ngành 4.0 và triển khai đề tài ứng dụng kết hợp doanh nghiệp sản xuất.",
    story:
      "Phòng thí nghiệm Nhà máy số thông minh là không gian liên ngành hiếm có cho phép sinh viên Cơ khí, Điện tử, Tự động hóa và Kinh tế cùng làm trên một dây chuyền số hoàn chỉnh.",
    source: "Cổng thông tin Trường Cơ khí (SME)",
    sourceUrl:
      "https://sme.hust.edu.vn/vi/khoa-trung-tam/phong-thi-nghiem-nha-may-so-thong-minh/gioi-thieu-chung-phong-thi-nghiem-nha-may-so-thong-minh-30.html",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Lập trình chu trình phân loại sản phẩm trên PLC và kết nối giao diện HMI giám sát",
        duration: "3 tuần",
        skills: ["PLC cơ bản", "Logic điều khiển tuần tự"],
        output: "Chương trình điều khiển mô phỏng ổn định kèm bảng đếm trạng thái dây chuyền.",
      },
      {
        title: "Xây dựng mô hình lắp ráp CAD cho trạm cấp phôi tự động có gắn cảm biến",
        duration: "4 tuần",
        skills: ["SolidWorks/Inventor", "Thiết kế cơ khí cơ bản"],
        output: "Bộ bản vẽ lắp 3D và danh mục chi tiết tiêu chuẩn.",
      },
    ],
    contactChannel:
      "Trang SME Nhà máy số thông minh hoặc Văn phòng Trường Cơ khí P.614M-C7 (sme@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "Sinh viên ngoài Trường Cơ khí có thể tham gia hoạt động tại Nhà máy số thông minh không?",
        answer:
          "Có. Trang giới thiệu nêu rõ đây là trung tâm liên ngành phục vụ cả sinh viên Cơ điện tử, Tự động hóa, Điện tử, IoT và Quản lý kinh tế.",
      },
      {
        question: "Cần biết trước cả CAD lẫn PLC không?",
        answer:
          "Không cần biết hết ngay từ đầu; mỗi sinh viên thường phụ trách một mảng thế mạnh rồi học phối hợp theo nhóm liên ngành.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-sf-1",
        question: "Năm trụ cột nội dung chính của PTN Nhà máy số thông minh là gì?",
        answer:
          "Gồm Thiết kế CAD/CAM/CAE, PLC & thiết bị tự động công nghiệp, Robot công nghiệp, Quản trị doanh nghiệp và Internet vạn vật kết nối.",
        answeredBy: "Thông tin công bố tại trang SME",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "jwri-hust-welding",
    name: "Trung tâm Nghiên cứu Công nghệ Hàn và Ghép nối (JWRI HUST-UOsaka)",
    faculty: "Trường Cơ khí (SME) · Khoa Cơ khí chế tạo máy",
    category: "Vật liệu & Cơ khí",
    summary:
      "Đơn vị đào tạo và nghiên cứu công nghệ hàn, ghép nối vật liệu tiên tiến theo định hướng hợp tác giữa ĐHBK Hà Nội và Viện JWRI Đại học Osaka (Nhật Bản).",
    topics: [
      "Công nghệ hàn và ghép nối vật liệu",
      "Luyện kim mối hàn & Kiểm tra chất lượng",
      "Tự động hóa & Robot hàn công nghiệp",
      "Hợp tác nghiên cứu JWRI Đại học Osaka",
    ],
    initials: "JW",
    labHead: "Nhóm chuyên môn Hàn, Trường Cơ khí (SME)",
    location: "Phòng 103 & 201 Nhà T; Phòng 202 số 3 ngõ 15 Tạ Quang Bửu",
    eligibility:
      "Sinh viên Cơ khí chế tạo máy, Kỹ thuật vật liệu hoặc Cơ điện tử yêu thích công nghệ hàn, chế tạo kết cấu và tự động hóa hàn.",
    recruitment:
      "Trang SME chưa công bố email riêng của trung tâm; sinh viên liên hệ văn phòng Trường Cơ khí P.614M-C7 hoặc hỏi ẩn danh.",
    rhythm:
      "Thực hành và thí nghiệm tại 3 phòng thí nghiệm chuyên dụng ở nhà T và ngõ 15 Tạ Quang Bửu, phục vụ khoảng 1.150 sinh viên mỗi năm.",
    story:
      "Trung tâm gắn kết chặt chẽ với Viện Nghiên cứu Công nghệ Hàn (JWRI) của Đại học Osaka nhằm mở rộng nghiên cứu chuyên sâu và công bố quốc tế về hàn và ghép nối.",
    source: "Cổng thông tin Trường Cơ khí (SME)",
    sourceUrl:
      "https://sme.hust.edu.vn/vi/khoa-trung-tam/trung-tam-nghien-cuu-cong-nghe-han-va-ghep-noi/co-so-vat-chat-jwri-hust-uosaka-94.html",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Phân tích ảnh tổ chức kim tương vùng ảnh hưởng nhiệt (HAZ) của mối hàn thép",
        duration: "3 tuần",
        skills: ["Kỹ thuật vật liệu cơ bản", "ImageJ/Phân tích ảnh"],
        output: "Báo cáo đo bề rộng vùng ảnh hưởng nhiệt và nhận xét thông số dòng hàn.",
      },
      {
        title: "Mô phỏng phân bố nhiệt khi hàn hồ quang trên tấm kim loại bằng phần tử hữu hạn",
        duration: "4 tuần",
        skills: ["ANSYS/Abaqus cơ bản", "Truyền nhiệt"],
        output: "Biểu đồ trường nhiệt độ theo thời gian và ước lượng vùng biến dạng.",
      },
    ],
    contactChannel:
      "Phòng 103 & 201 Nhà T hoặc Văn phòng Trường Cơ khí P.614M-C7 (sme@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "Trung tâm có cơ hội trao đổi hoặc hợp tác với Đại học Osaka không?",
        answer:
          "Có. Trung tâm phát triển trên nền tảng hợp tác lâu dài giữa ĐHBK Hà Nội và Viện JWRI của Đại học Osaka (Nhật Bản).",
      },
      {
        question: "Phòng thí nghiệm hàn nằm ở khu vực nào?",
        answer:
          "Gồm Phòng 103 và Phòng 201 Nhà T cùng Phòng 202 số 3 ngõ 15 Tạ Quang Bửu.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-jwri-1",
        question: "Sinh viên ngành Vật liệu có thể làm đề tài ghép nối vật liệu tại đây không?",
        answer:
          "Phù hợp. Nghiên cứu công nghệ hàn liên quan chặt chẽ tới tổ chức tế vi, cơ tính mối hàn và vật liệu tiên tiến.",
        answeredBy: "Thông tin tổng hợp từ cổng SME",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "bk-iav",
    name: "Nhóm nghiên cứu Phương tiện bay thông minh (BK-IAV)",
    faculty: "Trường Cơ khí (SME) · Khoa Cơ khí động lực",
    category: "Robot & Tự động hóa",
    summary:
      "Phát triển hệ thống máy bay không người lái UAV (thiết bị bay và trạm điều khiển) phục vụ giao hàng, giám sát tài nguyên, khảo sát địa hình và tối ưu kết cấu composite.",
    topics: [
      "Hệ thống máy bay không người lái (UAV)",
      "Tối ưu khí động học & hình dạng UAV",
      "Kết cấu vật liệu composite cho thiết bị bay",
      "Độ ổn định & tin cậy điều khiển bay",
    ],
    initials: "AV",
    labHead: "PGS.TS. Vũ Đình Quý, TS. Hà Mạnh Tuấn, TS. Lê Thị Tuyết Nhung",
    location: "Phòng 805M - C7, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật hàng không, Cơ khí động lực, Cơ điện tử hoặc Điều khiển thích chế tạo, mô phỏng khí động và bay thử UAV.",
    recruitment:
      "Liên hệ qua email PGS.TS. Vũ Đình Quý (quy.vudinh@hust.edu.vn) hoặc trao đổi tại Phòng 805M-C7.",
    rhythm:
      "Kết hợp mô phỏng số khí động/kết cấu với chế tạo mẫu composite và thử nghiệm độ ổn định bay.",
    story:
      "BK-IAV giải quyết trọn chuỗi bài toán của một thiết bị bay không người lái từ tối ưu hình dạng khí động học, vật liệu composite nhẹ đến trạm điều khiển mặt đất.",
    source: "Cổng nghiên cứu Trường Cơ khí (SME)",
    sourceUrl:
      "https://sme.hust.edu.vn/vi/nghien-cuu/nhom-nghien-cuu-khoa-co-khi-dong-luc/nhom-nghien-cuu-phuong-tien-bay-thong-minh-bk-iav-54.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Mô phỏng lực nâng và lực cản của biên dạng cánh UAV ở 3 góc tấn bằng CFD",
        duration: "4 tuần",
        skills: ["ANSYS Fluent/XFLR5", "Cơ học chất lỏng cơ bản"],
        output: "Đồ thị hệ số nâng - cản (Cl/Cd) và khuyến nghị chọn biên dạng cánh.",
      },
      {
        title: "Thiết kế khung thân UAV cỡ nhỏ bằng SolidWorks và kiểm tra độ bền tĩnh FEM",
        duration: "3 tuần",
        skills: ["SolidWorks", "Phân tích bền cơ bản"],
        output: "Mô hình CAD kèm bản đồ phân bố ứng suất và ước tính khối lượng khung.",
      },
    ],
    contactChannel: "Phòng 805M-C7 hoặc email quy.vudinh@hust.edu.vn",
    contactEmail: "quy.vudinh@hust.edu.vn",
    faq: [
      {
        question: "Sinh viên Điện - Điện tử muốn làm phần điều khiển trạm mặt đất có nộp vào BK-IAV được không?",
        answer:
          "Được. Đề tài phát triển hệ thống UAV của nhóm gồm cả thiết bị bay lẫn trạm điều khiển và thực nghiệm độ ổn định điều khiển.",
      },
      {
        question: "Cần biết trước phần mềm mô phỏng nào?",
        answer:
          "Biết cơ bản SolidWorks hoặc MATLAB là lợi thế tốt; các công cụ CFD/FEM chuyên sâu sẽ được hướng dẫn dần theo bài toán.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-bkiav-1",
        question: "Địa chỉ phòng làm việc và email liên hệ chính thức của nhóm BK-IAV là gì?",
        answer:
          "Theo trang SME, nhóm liên hệ tại phòng 805M-C7 và email quy.vudinh@hust.edu.vn (PGS.TS Vũ Đình Quý).",
        answeredBy: "Thông tin công bố tại trang SME",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "in-3d-boi-dap",
    name: "Nhóm nghiên cứu In 3D và Công nghệ bồi đắp (IMS - IVA - Fablab in 3D)",
    faculty: "Trường Cơ khí (SME) · Khoa Cơ khí chế tạo máy",
    category: "Vật liệu & Cơ khí",
    summary:
      "Nghiên cứu công nghệ in 3D đa vật liệu (sinh học, composite, kim loại), ứng dụng y học tái tạo và implant, tối ưu kết cấu FEM và giám sát in 3D bằng học máy.",
    topics: [
      "In 3D đa vật liệu (sinh học, composite, kim loại)",
      "In 3D kỹ thuật mô & cấy ghép (implant)",
      "Tối ưu kết cấu FEM & lập trình đường in",
      "Giám sát in 3D bằng học máy & xử lý ảnh",
    ],
    initials: "3D",
    labHead: "PGS.TS. Phùng Xuân Lan, PGS.TS. Nguyễn Kiên Trung, TS. Tào Ngọc Linh",
    location: "Phòng 411M - C7, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Cơ khí chế tạo máy, Vật liệu, Kỹ thuật y sinh hoặc CNTT thích công nghệ in 3D, mô phỏng FEM và xử lý ảnh giám sát.",
    recruitment:
      "Liên hệ qua email PGS.TS. Phùng Xuân Lan (lan.phungxuan@hust.edu.vn) hoặc Phòng 411M-C7 để hỏi lịch tham gia đề tài.",
    rhythm:
      "Hoạt động gắn với cụm IMS Lab - IVA Lab - Fablab in 3D tại nhà C7, kết hợp mô phỏng số và thực nghiệm in mẫu.",
    story:
      "Nhóm kết nối từ vật liệu in 3D, tối ưu đường chạy đầu in cho đến camera học máy phát hiện lỗi lớp in theo thời gian thực.",
    source: "Cổng nghiên cứu Trường Cơ khí (SME)",
    sourceUrl:
      "https://sme.hust.edu.vn/vi/nghien-cuu/nhom-nghien-cuu-khoa-co-khi-che-tao-may/nhom-nghien-cuu-in-3d-va-cong-nghe-boi-dap-65.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Tối ưu hình học rỗng (lattice) của chi tiết in 3D chịu nén bằng mô phỏng FEM",
        duration: "3 tuần",
        skills: ["CAD 3D", "FEM cơ bản", "Phần mềm cắt lớp Slicer"],
        output: "3 phương án cấu trúc rỗng so sánh tỷ số độ bền trên khối lượng.",
      },
      {
        title: "Phát hiện lỗi bong lớp in 3D từ ảnh camera bằng xử lý ảnh cơ bản",
        duration: "4 tuần",
        skills: ["Python", "OpenCV", "Học máy cơ bản"],
        output: "Script phân loại ảnh bề mặt lớp in đạt/lỗi kèm độ chính xác thử nghiệm.",
      },
    ],
    contactChannel: "Phòng 411M-C7 hoặc email lan.phungxuan@hust.edu.vn",
    contactEmail: "lan.phungxuan@hust.edu.vn",
    faq: [
      {
        question: "Sinh viên CNTT làm mảng học máy giám sát chất lượng in có phù hợp không?",
        answer:
          "Rất phù hợp. Giám sát, dự đoán và điều khiển trực tuyến quá trình in 3D bằng học máy kết hợp xử lý ảnh là một hướng nghiên cứu chính của nhóm.",
      },
      {
        question: "Nhóm có nghiên cứu ứng dụng in 3D trong y học không?",
        answer:
          "Có. Nhóm triển khai hướng in 3D vật liệu sinh học cho kỹ thuật mô, y học tái tạo và sản phẩm cấy ghép (implant).",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-3d-1",
        question: "Cụm phòng thí nghiệm của nhóm In 3D đặt ở phòng nào?",
        answer:
          "Địa chỉ liên hệ chính thức công bố trên trang SME là 411M-C7, email lan.phungxuan@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SME",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "robot-thong-minh-sme",
    name: "Nhóm nghiên cứu Rô-bốt thông minh (Khoa Cơ điện tử SME)",
    faculty: "Trường Cơ khí (SME) · Khoa Cơ điện tử",
    category: "Robot & Tự động hóa",
    summary:
      "Nghiên cứu robot di động kết hợp đa cảm biến, robot thông minh tác hợp, robot dịch vụ, vi robot và xử lý ảnh ứng dụng AI trong điều khiển robot.",
    topics: [
      "Robot di động thông minh đa cảm biến",
      "Robot thông minh tác hợp & Robot dịch vụ",
      "Vi robot",
      "Xử lý ảnh ứng dụng AI trong robot",
    ],
    initials: "RB",
    labHead: "PGS.TS. Nguyễn Xuân Hạ, PGS.TS. Nguyễn Thành Hùng, TS. Bùi Đình Bá, TS. Nguyễn Hải Sơn",
    location: "Phòng 712M - C7, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Cơ điện tử, Kỹ thuật robot hoặc CNTT biết lập trình C++/Python, ROS cơ bản và thích làm cả cơ khí lẫn thuật toán.",
    recruitment:
      "Liên hệ Phòng 712M-C7 hoặc email PGS.TS. Nguyễn Xuân Hạ (ha.nguyenxuan@hust.edu.vn) để trao đổi định hướng đề tài.",
    rhythm:
      "Triển khai theo nhóm đề tài robot di động và robot dịch vụ tại Khoa Cơ điện tử nhà C7.",
    story:
      "Nhóm kết hợp thế mạnh thiết kế cơ điện tử của SME với cảm biến và AI thị giác để tạo ra các nền tảng robot di động và robot hợp tác thực tế.",
    source: "Cổng nghiên cứu Trường Cơ khí (SME)",
    sourceUrl:
      "https://sme.hust.edu.vn/vi/nghien-cuu/nhom-nghien-cuu-khoa-co-dien-tu/nhom-nghien-cuu-ro-bot-thong-minh-68.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Kết hợp dữ liệu camera và cảm biến khoảng cách để robot di động tránh vật cản",
        duration: "4 tuần",
        skills: ["ROS 2/Python", "OpenCV", "Linux"],
        output: "Bản chạy mô phỏng robot tự điều hướng trong bản đồ có vật cản tĩnh.",
      },
      {
        title: "Thiết kế cụm gá cảm biến đa kênh trên khung xe robot di động cỡ nhỏ",
        duration: "3 tuần",
        skills: ["SolidWorks", "Cơ điện tử cơ bản"],
        output: "File lắp ráp 3D sẵn sàng in thử và sơ đồ bố trí dây tín hiệu.",
      },
    ],
    contactChannel: "Phòng 712M-C7 hoặc email ha.nguyenxuan@hust.edu.vn",
    contactEmail: "ha.nguyenxuan@hust.edu.vn",
    faq: [
      {
        question: "Nhóm Rô-bốt thông minh SME khác gì với MoCaR bên SEEE?",
        answer:
          "Nhóm SME tập trung vào robot di động đa cảm biến, robot dịch vụ, vi robot và tích hợp AI thị giác; MoCaR bên SEEE đi sâu vào lý thuyết điều khiển chuyển động và điều khiển phi tuyến.",
      },
      {
        question: "Sinh viên năm 2 Cơ điện tử đã xin tham gia được chưa?",
        answer:
          "Bạn có thể gửi email giới thiệu kỹ năng lập trình hoặc CAD đang có tới PGS.TS Nguyễn Xuân Hạ để hỏi bài tập làm quen.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-robotsme-1",
        question: "Nhóm có làm mảng xử lý ảnh AI cho robot không?",
        answer:
          "Có. Xử lý ảnh ứng dụng AI trong robot là một trong 5 hướng nghiên cứu chính thức của nhóm trên trang SME.",
        answeredBy: "Thông tin công bố tại trang SME",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "hydrogen-amoniac-sme",
    name: "Nhóm nghiên cứu Năng lượng Hydrogen và Amoniac (SME)",
    faculty: "Trường Cơ khí (SME) · Khoa Năng lượng nhiệt",
    category: "Năng lượng & Môi trường",
    summary:
      "Nghiên cứu chuyển đổi nhiên liệu khí phát thải thấp, mô phỏng thiết bị đồng đốt Hydrogen (H2) và Amoniac (NH3) cho công nghiệp, giao thông và phát điện.",
    topics: [
      "Nhiên liệu sạch Hydrogen (H2) & Amoniac (NH3)",
      "Mô phỏng quá trình & thiết bị đồng đốt",
      "Giảm phát thải trong công nghiệp & phát điện",
      "Chính sách chuyển dịch năng lượng sạch",
    ],
    initials: "H2",
    labHead: "PGS.TS. Phạm Hoàng Lương, TS. Nguyễn Tiến Quang, TS. Đỗ Mạnh Hùng",
    location: "Khoa Năng lượng nhiệt, Trường Cơ khí (SME)",
    eligibility:
      "Sinh viên Kỹ thuật nhiệt, Năng lượng hoặc Kỹ thuật hóa học quan tâm tới nhiên liệu sạch H2/NH3 và mô phỏng quá trình cháy.",
    recruitment:
      "Trang nhóm trên SME chưa hiển thị email trực tiếp và lịch tuyển mới; liên hệ văn phòng Trường Cơ khí (sme@hust.edu.vn) hoặc hỏi ẩn danh.",
    rhythm:
      "Thực hiện các đề tài mô phỏng thiết bị cháy đồng đốt, đánh giá giảm phát thải và nghiên cứu chính sách năng lượng sạch.",
    story:
      "Trong lộ trình giảm phát thải carbon của ngành điện và công nghiệp nặng, đồng đốt H2 và NH3 là hướng nghiên cứu mũi nhọn của Khoa Năng lượng nhiệt SME.",
    source: "Cổng nghiên cứu Trường Cơ khí (SME)",
    sourceUrl:
      "https://sme.hust.edu.vn/vi/nghien-cuu/nhom-nghien-cuu-khoa-nang-luong-nhiet/nhom-nghien-cuu-nang-luong-hydrogen-va-amoniac-58.html",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Tính toán cân bằng nhiệt và lượng phát thải CO2 khi đồng đốt 20% NH3 với than",
        duration: "3 tuần",
        skills: ["Nhiệt động lực học", "Excel hoặc Python"],
        output: "Bảng tính cân bằng năng lượng và biểu đồ tỷ lệ giảm phát thải CO2 theo tỷ lệ trộn.",
      },
      {
        title: "Mô phỏng trường nhiệt độ buồng đốt hỗn hợp khí chứa Hydrogen bằng CFD đơn giản",
        duration: "4 tuần",
        skills: ["ANSYS Fluent/OpenFOAM cơ bản", "Truyền nhiệt"],
        output: "Bản đồ phân bố nhiệt độ ngọn lửa và nhận xét nguy cơ tạo NOx.",
      },
    ],
    contactChannel:
      "Trang SME Khoa Năng lượng nhiệt hoặc Văn phòng Trường Cơ khí P.614M-C7 (sme@hust.edu.vn)",
    contactEmail: "",
    faq: [
      {
        question: "Cần học xong môn Quá trình cháy mới tìm hiểu hướng Hydrogen/Amoniac được không?",
        answer:
          "Chưa cần học hết. Bạn chỉ cần nắm vững Nhiệt động lực học và cân bằng hóa học cơ bản để bắt đầu bài toán tính toán nhiệt.",
      },
      {
        question: "Nhóm có nghiên cứu về chính sách và kinh tế năng lượng sạch không?",
        answer:
          "Có. Ngoài mô phỏng thiết bị cháy, nhóm còn đề xuất chính sách hỗ trợ sản xuất và sử dụng năng lượng H2 và NH3.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-h2-1",
        question: "Các giảng viên chính phụ trách nhóm Năng lượng Hydrogen và Amoniac là ai?",
        answer:
          "Trang SME liệt kê PGS.TS Phạm Hoàng Lương, TS. Nguyễn Tiến Quang và TS. Đỗ Mạnh Hùng trong danh sách giảng viên phụ trách.",
        answeredBy: "Thông tin công bố tại trang SME",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 4. Trường Hóa và Khoa học Sự sống (SCLS) - 7 PTN NC ====================
  {
    slug: "mnc-lab",
    name: "PTN Nghiên cứu Hóa Dược, Hợp chất Thiên nhiên, Hương liệu và Mỹ phẩm (MNC Lab)",
    faculty: "Trường Hóa & Khoa học Sự sống (SCLS)",
    category: "Y sinh & Thực phẩm",
    summary:
      "Phát triển hoạt chất tổng hợp và hợp chất thiên nhiên cho hóa dược, hương liệu, mỹ phẩm và thực phẩm chức năng, kết hợp công nghệ nano, mô phỏng phân tử và AI.",
    topics: [
      "Hóa dược & Hợp chất thiên nhiên",
      "Hương liệu, dược mỹ phẩm & thực phẩm chức năng",
      "Công nghệ nano hóa hoạt chất",
      "Mô phỏng phân tử & AI thiết kế thuốc",
    ],
    initials: "MN",
    labHead: "PGS.TS Vũ Đình Hoàng (Người phụ trách)",
    location: "Trường Hóa & Khoa học Sự sống (SCLS), ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật hóa học, Hóa học, Hóa dược hoặc Sinh học nắm cơ bản hóa hữu cơ và muốn làm thí nghiệm chiết tách hoặc mô phỏng phân tử.",
    recruitment:
      "Liên hệ trực tiếp PGS.TS Vũ Đình Hoàng qua email hoang.vudinh@hust.edu.vn để hỏi đợt tiếp nhận sinh viên nghiên cứu.",
    rhythm:
      "Tích hợp thế mạnh hai nhóm Hóa dược - Mỹ phẩm - Hương liệu và Hợp chất thiên nhiên, làm thí nghiệm theo chu kỳ đề tài.",
    story:
      "MNC Lab khai thác nguồn sinh vật và thảo dược nhiệt đới Việt Nam kết hợp công nghệ chiết tách xanh, tổng hợp peptide và mô phỏng phân tử có hỗ trợ AI.",
    source: "Cổng nghiên cứu Trường Hóa & Khoa học Sự sống (SCLS)",
    sourceUrl:
      "https://scls.hust.edu.vn/vi/nghien-cuu/ptn-nghien-cuu/ptn-nghien-cuu-hoa-duoc-hop-chat-thien-nhien-huong-lieu-va-my-pham-mnc-lab-52.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Thực hành mô phỏng gắn kết phân tử (Molecular Docking) cho 5 hoạt chất thiên nhiên",
        duration: "3 tuần",
        skills: ["AutoDock Vina/PyMOL cơ bản", "Hóa hữu cơ"],
        output: "Bảng năng lượng liên kết và hình ảnh vị trí tương tác với protein đích.",
      },
      {
        title: "Tổng hợp quy trình chiết tách xanh polyphenol và đánh giá hiệu suất thu hồi",
        duration: "4 tuần",
        skills: ["Thao tác phòng thí nghiệm hóa", "Đo UV-Vis cơ bản"],
        output: "Báo cáo so sánh hàm lượng hoạt chất theo 3 tỷ lệ dung môi và nhiệt độ.",
      },
    ],
    contactChannel: "Email PGS.TS Vũ Đình Hoàng: hoang.vudinh@hust.edu.vn (ĐT: 0914661299)",
    contactEmail: "hoang.vudinh@hust.edu.vn",
    faq: [
      {
        question: "MNC Lab có hướng nghiên cứu tính toán không cần đứng phòng thí nghiệm hóa 100% thời gian không?",
        answer:
          "Có. Lab kết hợp nhánh mô phỏng phân tử và ứng dụng AI tối ưu hoạt tính sinh học bên cạnh nhánh chiết tách và tổng hợp.",
      },
      {
        question: "Sinh viên ngành Kỹ thuật sinh học có nộp vào MNC Lab được không?",
        answer:
          "Được. MNC Lab là phòng thí nghiệm liên ngành kết nối hóa học, hóa dược, sinh học và công nghệ nano.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-mnc-1",
        question: "Ai phụ trách MNC Lab và địa chỉ email liên hệ là gì?",
        answer:
          "Theo trang SCLS, MNC Lab do PGS.TS Vũ Đình Hoàng phụ trách, email hoang.vudinh@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SCLS",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "envtech-lab",
    name: "PTN Nghiên cứu và Phát triển Công nghệ Môi trường (EnvTech Lab)",
    faculty: "Trường Hóa & Khoa học Sự sống (SCLS)",
    category: "Năng lượng & Môi trường",
    summary:
      "Nghiên cứu công nghệ xử lý nước, nước thải, khí thải và chất thải rắn, mô hình hóa hệ thống môi trường và chuyển hóa chất thải thành năng lượng theo kinh tế tuần hoàn.",
    topics: [
      "Xử lý nước, nước thải & khí thải",
      "Quản lý & tái sử dụng chất thải rắn",
      "Chuyển hóa chất thải thành năng lượng",
      "Mô hình hóa hệ thống môi trường",
    ],
    initials: "ET",
    labHead: "PGS.TS Đỗ Khắc Uẩn (Người phụ trách)",
    location: "Trường Hóa & Khoa học Sự sống (SCLS), ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật môi trường, Quản lý tài nguyên hoặc Kỹ thuật hóa học quan tâm tới xử lý ô nhiễm và tuần hoàn tài nguyên.",
    recruitment:
      "Liên hệ qua email PGS.TS Đỗ Khắc Uẩn (uan.dokhac@hust.edu.vn) để trao đổi cơ hội làm thí nghiệm và đồ án.",
    rhythm:
      "Kết hợp đo phân tích mẫu nước/khí tại phòng thí nghiệm, mô hình hóa hệ thống xử lý và phối hợp đề tài với doanh nghiệp môi trường.",
    story:
      "EnvTech Lab hướng tới các giải pháp công nghệ môi trường thực tiễn tại Việt Nam, không chỉ xử lý đạt chuẩn xả thải mà còn thu hồi tài nguyên và năng lượng từ chất thải.",
    source: "Cổng nghiên cứu Trường Hóa & Khoa học Sự sống (SCLS)",
    sourceUrl:
      "https://scls.hust.edu.vn/vi/nghien-cuu/ptn-nghien-cuu/ten-tieng-viet-ptn-nghien-cuu-va-phat-trien-cong-nghe-moi-truong-envtech-lab-51.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Phân tích chỉ tiêu COD, BOD và hiệu suất xử lý của mô hình bể sinh học hiếu khí",
        duration: "3 tuần",
        skills: ["Phân tích mẫu nước cơ bản", "An toàn phòng thí nghiệm", "Excel"],
        output: "Báo cáo hiệu suất loại bỏ chất hữu cơ qua 5 mốc thời gian lưu nước.",
      },
      {
        title: "Tính toán cân bằng khối lượng và năng lượng cho mô hình thu hồi khí sinh học từ rác hữu cơ",
        duration: "3 tuần",
        skills: ["Cân bằng vật chất", "Xử lý số liệu"],
        output: "Bảng dự báo sản lượng biogas và phương án tái sử dụng nhiệt điện.",
      },
    ],
    contactChannel: "Email PGS.TS Đỗ Khắc Uẩn: uan.dokhac@hust.edu.vn (ĐT: 0975867976)",
    contactEmail: "uan.dokhac@hust.edu.vn",
    faq: [
      {
        question: "EnvTech Lab khác gì với EnvCat Lab trong cùng Trường SCLS?",
        answer:
          "EnvTech Lab làm rộng về công nghệ và hệ thống xử lý nước thải, khí thải, chất thải rắn và năng lượng từ rác; EnvCat Lab đi sâu vào chế tạo vật liệu xúc tác và hấp phụ môi trường.",
      },
      {
        question: "Sinh viên năm 2 đã có thể làm quen phân tích mẫu nước tại lab chưa?",
        answer:
          "Bạn có thể liên hệ qua email để hỏi lịch tham quan phòng thí nghiệm và học quy trình phân tích cơ bản cùng anh chị khóa trên.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-envtech-1",
        question: "Người phụ trách và email liên hệ chính thức của EnvTech Lab là gì?",
        answer:
          "Theo trang SCLS, EnvTech Lab do PGS.TS Đỗ Khắc Uẩn phụ trách, email uan.dokhac@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SCLS",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "fri-lab",
    name: "PTN Khoa học và Công nghệ Thực phẩm (FRILab)",
    faculty: "Trường Hóa & Khoa học Sự sống (SCLS)",
    category: "Y sinh & Thực phẩm",
    summary:
      "Nghiên cứu chế biến sâu nông sản, bảo quản sau thu hoạch, thực phẩm chức năng, protein thực vật và ứng dụng enzyme, vi sinh, AI tối ưu quy trình thực phẩm.",
    topics: [
      "Chế biến sâu nông sản & Bảo quản sau thu hoạch",
      "Thực phẩm chức năng & Protein thực vật",
      "Ứng dụng enzyme & vi sinh trong thực phẩm",
      "AI & Khoa học dữ liệu trong quản lý chất lượng",
    ],
    initials: "FR",
    labHead: "PGS.TS Vũ Thu Trang (Người phụ trách)",
    location: "Trường Hóa & Khoa học Sự sống (SCLS), ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật thực phẩm, Kỹ thuật sinh học hoặc Khoa học dữ liệu quan tâm tới phát triển sản phẩm thực phẩm và tối ưu dây chuyền.",
    recruitment:
      "Liên hệ PGS.TS Vũ Thu Trang qua email trang.vuthu@hust.edu.vn để hỏi đề tài nghiên cứu và đồ án thực phẩm.",
    rhythm:
      "Thực hành chế biến thử nghiệm, đánh giá chỉ tiêu dinh dưỡng/cảm quan và kết nối doanh nghiệp thực phẩm.",
    story:
      "FRILab kết hợp kỹ thuật chế biến thực phẩm truyền thống với xu hướng protein thực vật, hoạt chất tự nhiên và công nghệ số truy xuất nguồn gốc nông sản Việt Nam.",
    source: "Cổng nghiên cứu Trường Hóa & Khoa học Sự sống (SCLS)",
    sourceUrl:
      "https://scls.hust.edu.vn/vi/nghien-cuu/ptn-nghien-cuu/ptn-khoa-hoc-va-cong-nghe-thuc-pham-frilab-48.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Khảo sát ảnh hưởng của nhiệt độ sấy đến hàm lượng dưỡng chất và màu sắc nông sản",
        duration: "3 tuần",
        skills: ["Thí nghiệm chế biến thực phẩm", "Thống kê ANOVA cơ bản"],
        output: "Báo cáo so sánh 3 chế độ sấy kèm thông số giữ màu và độ ẩm bảo quản.",
      },
      {
        title: "Tối ưu công thức phối trộn đồ uống giàu protein thực vật bằng thiết kế thí nghiệm",
        duration: "4 tuần",
        skills: ["Thiết kế thí nghiệm (RSM/Excel)", "Đánh giá cảm quan"],
        output: "Công thức tối ưu kèm bảng đánh giá độ ổn định và cảm quan mẫu thử.",
      },
    ],
    contactChannel: "Email PGS.TS Vũ Thu Trang: trang.vuthu@hust.edu.vn (ĐT: 0934668283)",
    contactEmail: "trang.vuthu@hust.edu.vn",
    faq: [
      {
        question: "FRILab có ứng dụng AI và khoa học dữ liệu trong thực phẩm không?",
        answer:
          "Có. Trang giới thiệu SCLS nêu rõ FRILab đẩy mạnh ứng dụng AI, khoa học dữ liệu và công nghệ số để tối ưu sản xuất và truy xuất nguồn gốc thực phẩm.",
      },
      {
        question: "Sinh viên có được tự phát triển sản phẩm mẫu tham gia cuộc thi sáng tạo thực phẩm không?",
        answer:
          "Định hướng phát triển sản phẩm giá trị gia tăng từ nông sản của FRILab rất phù hợp cho các cuộc thi đổi mới sáng tạo thực phẩm và NCKH sinh viên.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-fri-1",
        question: "Ai phụ trách FRILab tại Trường Hóa và Khoa học Sự sống?",
        answer:
          "FRILab do PGS.TS Vũ Thu Trang phụ trách, email trang.vuthu@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SCLS",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "dpso-lab",
    name: "PTN Mô phỏng số, Tối ưu hóa và Thiết kế quá trình (DPSO Lab)",
    faculty: "Trường Hóa & Khoa học Sự sống (SCLS)",
    category: "AI & dữ liệu",
    summary:
      "Phát triển mô hình số, Digital Twin và tích hợp học máy với mô hình vật lý nhằm tối ưu hóa quy trình sản xuất xanh, nhiên liệu sinh học, năng lượng và môi trường.",
    topics: [
      "Mô phỏng số & Thiết kế quá trình hóa học",
      "Digital Twin cho nhà máy & dây chuyền xanh",
      "Tích hợp mô hình vật lý với Học máy (ML)",
      "Tối ưu hóa năng lượng, sinh khối & môi trường",
    ],
    initials: "DP",
    labHead: "PGS.TS Đỗ Xuân Trường (Người phụ trách)",
    location: "Trường Hóa & Khoa học Sự sống (SCLS), ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật hóa học, Kỹ thuật quá trình, Toán - Tin hoặc CNTT thích mô phỏng động, lập trình Python/MATLAB và tối ưu hóa.",
    recruitment:
      "Liên hệ PGS.TS Đỗ Xuân Trường (truong.doxuan@hust.edu.vn) để trao đổi về bài toán mô phỏng và Digital Twin.",
    rhythm:
      "Làm việc chuyên sâu về mô hình hóa hệ phi tuyến nhiều biến, xây dựng thuật toán tối ưu và mô phỏng thời gian thực.",
    story:
      "DPSO Lab là cầu nối lý tưởng cho sinh viên SCLS thích lập trình hoặc sinh viên CNTT muốn áp dụng Machine Learning và Digital Twin vào công nghiệp hóa chất, năng lượng và thực phẩm.",
    source: "Cổng nghiên cứu Trường Hóa & Khoa học Sự sống (SCLS)",
    sourceUrl:
      "https://scls.hust.edu.vn/vi/nghien-cuu/ptn-nghien-cuu/ptn-mo-phong-so-toi-uu-hoa-va-thiet-ke-qua-trinh-dpso-lab-40.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Mô phỏng cân bằng năng lượng tháp chưng cất và tối ưu tỷ số hồi lưu",
        duration: "3 tuần",
        skills: ["Aspen/DWSIM hoặc Python", "Quá trình và thiết bị cơ bản"],
        output: "Sơ đồ quy trình mô phỏng và biểu đồ giảm tiêu thụ nhiệt ở đáy tháp.",
      },
      {
        title: "Huấn luyện mô hình thay thế (surrogate model) bằng học máy dự đoán hiệu suất phản ứng",
        duration: "4 tuần",
        skills: ["Python", "Scikit-learn/PyTorch", "Tối ưu hóa"],
        output: "Mô hình dự đoán độ chuyển hóa theo nhiệt độ/áp suất với sai số dưới 5%.",
      },
    ],
    contactChannel: "Email PGS.TS Đỗ Xuân Trường: truong.doxuan@hust.edu.vn (ĐT: 0904136432)",
    contactEmail: "truong.doxuan@hust.edu.vn",
    faq: [
      {
        question: "Tham gia DPSO Lab có bắt buộc phải làm thí nghiệm hóa chất nhiều không?",
        answer:
          "Trọng tâm của DPSO Lab là mô hình hóa, mô phỏng số, học máy và tối ưu hóa quá trình trên máy tính, rất phù hợp với sinh viên thiên về lập trình và toán kỹ thuật.",
      },
      {
        question: "Sinh viên CNTT hoặc Toán - Tin có thể làm Digital Twin tại DPSO Lab không?",
        answer:
          "Được. DPSO Lab tích hợp mô hình vật lý với học máy và dữ liệu lớn nên rất cần nền tảng thuật toán và lập trình.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-dpso-1",
        question: "Địa chỉ email liên hệ của DPSO Lab là gì?",
        answer:
          "Theo trang SCLS, DPSO Lab do PGS.TS Đỗ Xuân Trường phụ trách, email truong.doxuan@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SCLS",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "envcat-lab",
    name: "PTN Nghiên cứu Vật liệu Xúc tác Môi trường (EnvCat Lab)",
    faculty: "Trường Hóa & Khoa học Sự sống (SCLS)",
    category: "Năng lượng & Môi trường",
    summary:
      "Chế tạo vật liệu xúc tác và hấp phụ tiên tiến để xử lý ô nhiễm không khí, nước thải công nghiệp, chuyển hóa CO2 và ứng dụng trong lọc hóa dầu, năng lượng sạch.",
    topics: [
      "Vật liệu xúc tác xử lý khí thải & nước thải",
      "Chuyển hóa CO2 & Giảm phát thải khí nhà kính",
      "Vật liệu hấp phụ tiên tiến",
      "Xúc tác cho công nghiệp hóa chất & năng lượng sạch",
    ],
    initials: "EC",
    labHead: "GS.TS Lê Minh Thắng (Người phụ trách)",
    location: "C5-10-201, C5-10-301, C4-311, C4-310, C4-306B, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật hóa học, Hóa học hoặc Khoa học vật liệu thích tổng hợp vật liệu xúc tác và thử nghiệm hoạt tính hóa lý.",
    recruitment:
      "Liên hệ GS.TS Lê Minh Thắng qua email thang.leminh@hust.edu.vn để trao đổi lịch tham gia nghiên cứu.",
    rhythm:
      "Có hệ thống phòng thí nghiệm quy mô lớn tại nhà C4 và C5-10 với trang thiết bị tổng hợp và đánh giá hoạt tính xúc tác.",
    story:
      "EnvCat Lab do GS.TS Lê Minh Thắng dẫn dắt là phòng thí nghiệm giàu kinh nghiệm hợp tác quốc tế và chuyển giao các hệ xúc tác xử lý khí thải, chuyển hóa CO2 thành sản phẩm có giá trị.",
    source: "Cổng nghiên cứu Trường Hóa & Khoa học Sự sống (SCLS)",
    sourceUrl:
      "https://scls.hust.edu.vn/vi/nghien-cuu/ptn-nghien-cuu/ten-tieng-viet-nghien-cuu-vat-lieu-xuc-tac-moi-truong-envcat-lab-39.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Xử lý số liệu phổ hấp phụ - giải hấp N2 (BET) để xác định diện tích bề mặt xúc tác",
        duration: "2 tuần",
        skills: ["Hóa lý cơ bản", "Origin hoặc Python"],
        output: "Biểu đồ đường đẳng nhiệt hấp phụ và bảng so sánh diện tích bề mặt riêng của 3 mẫu.",
      },
      {
        title: "Đánh giá hiệu suất phân hủy chất màu hữu cơ trong nước bằng xúc tác quang dưới đèn UV",
        duration: "4 tuần",
        skills: ["Thao tác phòng thí nghiệm", "Đo quang phổ UV-Vis"],
        output: "Đường cong động học phân hủy theo thời gian và nhận xét độ bền tái sử dụng xúc tác.",
      },
    ],
    contactChannel:
      "Email GS.TS Lê Minh Thắng: thang.leminh@hust.edu.vn (ĐT: 0989861975); Phòng C4-311 / C5-10-201",
    contactEmail: "thang.leminh@hust.edu.vn",
    faq: [
      {
        question: "Hệ thống phòng thí nghiệm của EnvCat Lab nằm ở đâu?",
        answer:
          "Trang SCLS công bố các phòng gồm C5-10-201, C5-10-301, C4-311, C4-310 và C4-306B.",
      },
      {
        question: "Sinh viên Trường Vật liệu có sang làm đề tài xúc tác tại EnvCat Lab được không?",
        answer:
          "Được. EnvCat Lab phục vụ nghiên cứu giao thoa giữa kỹ thuật hóa học, môi trường và khoa học vật liệu.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-envcat-1",
        question: "Ai là người phụ trách PTN EnvCat Lab?",
        answer:
          "EnvCat Lab do GS.TS Lê Minh Thắng phụ trách, email thang.leminh@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SCLS",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "lls-scls",
    name: "PTN Khoa học Sự sống và Bảo tồn Nguồn gen (LLS)",
    faculty: "Trường Hóa & Khoa học Sự sống (SCLS)",
    category: "Y sinh & Thực phẩm",
    summary:
      "Xây dựng ngân hàng nguồn gene và cơ sở dữ liệu số hóa, nghiên cứu công nghệ lõi OMICS, sinh học tổng hợp, chỉnh sửa gene, tin sinh học và chẩn đoán phân tử.",
    topics: [
      "Ngân hàng nguồn gene & Cơ sở dữ liệu số hóa",
      "Công nghệ OMICS & Chỉnh sửa gene",
      "Sinh học tổng hợp & Lên men chính xác",
      "Tin sinh học & Chẩn đoán phân tử (Biosensor)",
    ],
    initials: "LL",
    labHead: "TS. Nguyễn Tiến Thành (Người phụ trách)",
    location: "Tầng 3, Nhà B1, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật sinh học, Sinh học phân tử hoặc CNTT quan tâm tới tin sinh học (Bioinformatics), OMICS và chẩn đoán phân tử.",
    recruitment:
      "Liên hệ TS. Nguyễn Tiến Thành qua email thanh.nguyentien@hust.edu.vn hoặc Tầng 3 Nhà B1.",
    rhythm:
      "Thực nghiệm sinh học phân tử tại Tầng 3 nhà B1 kết hợp phân tích dữ liệu trình tự gene và hợp tác liên ngành y sinh - môi trường.",
    story:
      "Đặt ngay tại Tầng 3 nhà B1, LLS kết nối công nghệ sinh học ướt (gene, vi sinh, lên men chính xác) với số hóa dữ liệu nguồn gene và tin sinh học.",
    source: "Cổng nghiên cứu Trường Hóa & Khoa học Sự sống (SCLS)",
    sourceUrl:
      "https://scls.hust.edu.vn/vi/nghien-cuu/ptn-nghien-cuu/ten-tieng-viet-phong-thi-nghiem-khoa-hoc-su-song-va-bao-ton-nguon-gen-lls-44.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "So khớp trình tự DNA công khai (BLAST/Biopython) để định danh chủng vi sinh vật",
        duration: "3 tuần",
        skills: ["Python/Biopython cơ bản", "Sinh học phân tử nhập môn"],
        output: "Cây phát sinh loài đơn giản và báo cáo mức độ tương đồng trình tự.",
      },
      {
        title: "Thiết kế cặp mồi PCR kiểm tra gene mục tiêu bằng công cụ tin sinh học mở",
        duration: "2 tuần",
        skills: ["Primer3/NCBI", "Đọc tài liệu tiếng Anh"],
        output: "Bảng thông số nhiệt độ gắn mồi (Tm), tỷ lệ GC và kiểm tra độ đặc hiệu.",
      },
    ],
    contactChannel:
      "Email TS. Nguyễn Tiến Thành: thanh.nguyentien@hust.edu.vn (ĐT: 0943459843); Tầng 3 Nhà B1",
    contactEmail: "thanh.nguyentien@hust.edu.vn",
    faq: [
      {
        question: "Sinh viên CNTT thích Tin sinh học (Bioinformatics) có thể tham gia LLS không?",
        answer:
          "Rất phù hợp. LLS có mảng số hóa cơ sở dữ liệu nguồn gene, phân tích dữ liệu OMICS và tin sinh học.",
      },
      {
        question: "Phòng thí nghiệm LLS nằm ở tòa nhà nào?",
        answer:
          "Trang SCLS công bố địa chỉ của LLS tại Tầng 3, Nhà B1, Đại học Bách khoa Hà Nội.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-lls-1",
        question: "Ai là người phụ trách PTN Khoa học Sự sống và Bảo tồn Nguồn gen?",
        answer:
          "LLS do TS. Nguyễn Tiến Thành phụ trách, email thanh.nguyentien@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SCLS",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "prosep-lab",
    name: "PTN Các Quá trình Phân tách Tiên tiến (PROSEP Lab)",
    faculty: "Trường Hóa & Khoa học Sự sống (SCLS)",
    category: "Năng lượng & Môi trường",
    summary:
      "Nghiên cứu công nghệ phân tách và tinh chế tiên tiến, hệ thống màng RO-NF, cô đặc nhiệt độ thấp quy mô pilot và quá trình oxy hóa tiên tiến tái sử dụng nước.",
    topics: [
      "Quá trình phân tách & tinh chế tiên tiến",
      "Công nghệ màng RO-NF tái sử dụng nước",
      "Cô đặc nhiệt độ thấp quy mô Pilot",
      "Thu hồi tài nguyên & Kinh tế tuần hoàn",
    ],
    initials: "PS",
    labHead: "PGS.TS Nguyễn Minh Tân (Người phụ trách)",
    location: "Trường Hóa & Khoa học Sự sống (SCLS), ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Kỹ thuật quá trình, Kỹ thuật hóa học, Thực phẩm hoặc Môi trường thích thực nghiệm thiết bị quy mô pilot.",
    recruitment:
      "Liên hệ PGS.TS Nguyễn Minh Tân qua email tan.nguyenminh@hust.edu.vn để hỏi đợt tiếp nhận sinh viên từ năm 3.",
    rhythm:
      "Sinh viên trực tiếp vận hành thiết bị cô đặc nhiệt độ thấp và hệ thống màng RO-NF quy mô pilot để thu thập số liệu thực nghiệm.",
    story:
      "PROSEP Lab nổi tiếng với mô hình đào tạo gắn thiết bị pilot thật, giúp sinh viên năm 3 chuyên ngành Kỹ thuật quá trình sớm quen với quy trình phân tách và tái sử dụng nước công nghiệp.",
    source: "Cổng nghiên cứu Trường Hóa & Khoa học Sự sống (SCLS)",
    sourceUrl:
      "https://scls.hust.edu.vn/vi/nghien-cuu/ptn-nghien-cuu/ptn-cac-qua-trinh-phan-tach-tien-tien-prosep-lab-38.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Đo thông lượng lọc và mức độ tắc màng (fouling) trên hệ thống màng lọc RO-NF",
        duration: "3 tuần",
        skills: ["Vận hành thiết bị quá trình", "Xử lý số liệu thực nghiệm"],
        output: "Đồ thị thông lượng theo áp suất và khuyến nghị chu kỳ rửa màng.",
      },
      {
        title: "Đánh giá tiêu hao năng lượng riêng của quá trình cô đặc dịch quả ở nhiệt độ thấp",
        duration: "4 tuần",
        skills: ["Cân bằng nhiệt - vật chất", "Đo độ Brix/chỉ tiêu mẫu"],
        output: "Báo cáo hiệu suất cô đặc và giữ hương vị sản phẩm so với phương pháp nhiệt thường.",
      },
    ],
    contactChannel: "Email PGS.TS Nguyễn Minh Tân: tan.nguyenminh@hust.edu.vn (ĐT: 0982404936)",
    contactEmail: "tan.nguyenminh@hust.edu.vn",
    faq: [
      {
        question: "Sinh viên năm 3 có được trực tiếp thực nghiệm trên thiết bị pilot của PROSEP Lab không?",
        answer:
          "Có. Trang giới thiệu SCLS đăng trực tiếp hoạt động sinh viên năm 3 Kỹ thuật Quá trình thực nghiệm trên thiết bị cô đặc và hệ thống màng RO-NF tại lab.",
      },
      {
        question: "PROSEP Lab ứng dụng vào những ngành nào?",
        answer:
          "Các quá trình phân tách tiên tiến của lab phục vụ nông - lâm - thủy sản, thực phẩm, dược phẩm, năng lượng và xử lý tái sử dụng nước.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-prosep-1",
        question: "Email liên hệ chính thức của PROSEP Lab là gì?",
        answer:
          "PROSEP Lab do PGS.TS Nguyễn Minh Tân phụ trách, email tan.nguyenminh@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang SCLS",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 5. Trường Vật liệu (SMSE) - 4 PTN thuộc TT NC Sáng tạo về Vật liệu ====================
  {
    slug: "cam-bien-thong-minh-smse",
    name: "PTN Cảm biến và Thiết bị thông minh (SMSE)",
    faculty: "Trường Vật liệu (SMSE) · TT Nghiên cứu Sáng tạo về Vật liệu",
    category: "Hệ thống nhúng & IoT",
    summary:
      "Nghiên cứu vật liệu nano và cảm biến nano ứng dụng trong quan trắc môi trường, cảnh báo thiên tai, kiểm định an toàn giao thông, thực phẩm và công nghiệp.",
    topics: [
      "Vật liệu nano cho cảm biến",
      "Cảm biến khí & quan trắc môi trường",
      "Linh kiện cấu trúc micro-nano",
      "Thiết bị thông minh cảnh báo thiên tai & thực phẩm",
    ],
    initials: "CB",
    labHead: "Trung tâm Nghiên cứu Sáng tạo về Vật liệu (GĐ: GS.TS Nguyễn Phúc Dương)",
    location: "Trường Vật liệu (SMSE), Nhà C10, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Khoa học vật liệu, Vật lý kỹ thuật, Điện tử hoặc Hóa học quan tâm tới chế tạo và đo đặc tính cảm biến nano.",
    recruitment:
      "Trang PTN chưa đăng email riêng của phòng; liên hệ Trung tâm Nghiên cứu Sáng tạo về Vật liệu hoặc gửi câu hỏi ẩn danh.",
    rhythm:
      "Nghiên cứu liên ngành giữa vật liệu micro-nano, điện tử, hóa học và môi trường cùng mạng lưới đối tác quốc tế.",
    story:
      "PTN Cảm biến và Thiết bị thông minh là một trong 4 phòng thí nghiệm nòng cốt của Trung tâm Nghiên cứu Sáng tạo về Vật liệu (SMSE), nơi vật liệu nano được hoàn thiện thành linh kiện cảm biến ứng dụng.",
    source: "Cổng thông tin Trường Vật liệu (SMSE)",
    sourceUrl:
      "https://smse.hust.edu.vn/vi/khoa-trung-tam/cac-phong-thi-nghiem/phong-thi-nghiem-cam-bien-va-thiet-bi-thong-minh-45.html",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Phân tích đường cong đáp ứng điện trở và thời gian hồi phục của cảm biến khí nano",
        duration: "3 tuần",
        skills: ["Origin hoặc Python", "Vật liệu cảm biến cơ bản"],
        output: "Đồ thị độ nhạy cảm biến theo nồng độ khí và thời gian đáp ứng/hồi phục.",
      },
      {
        title: "Xây dựng mạch cầu đo tín hiệu cảm biến điện trở gửi số liệu qua cổng nối tiếp",
        duration: "3 tuần",
        skills: ["Điện tử cơ bản", "Arduino/ESP32"],
        output: "Bản mẫu đọc tín hiệu ổn định và bảng hiệu chuẩn sai số đo.",
      },
    ],
    contactChannel:
      "Trung tâm NC Sáng tạo về Vật liệu SMSE (P.101-C10, văn phòng smse@hust.edu.vn; Ban lãnh đạo TT công bố tại trang Liên hệ trung tâm)",
    contactEmail: "",
    faq: [
      {
        question: "PTN này khác gì với Sensor Lab của SEEE?",
        answer:
          "PTN Cảm biến và Thiết bị thông minh thuộc SMSE tập trung từ gốc vật liệu nano và chế tạo phần tử cảm biến micro-nano; Sensor Lab của SEEE thiên về tích hợp hệ thống cảm biến và xử lý dữ liệu bằng AI.",
      },
      {
        question: "Sinh viên Điện tử có thể sang làm phần mạch đọc cảm biến không?",
        answer:
          "Có. Mô tả chính thức của PTN nhấn mạnh tính liên ngành giữa Vật liệu, Điện tử, Vật lý, Hóa học và CNTT.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-smse-cb-1",
        question: "PTN Cảm biến và Thiết bị thông minh trực thuộc đơn vị nào?",
        answer:
          "Phòng thí nghiệm trực thuộc Trung tâm Nghiên cứu Sáng tạo về Vật liệu, Trường Vật liệu (SMSE).",
        answeredBy: "Thông tin công bố tại trang SMSE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "vat-lieu-tinh-toan-smse",
    name: "PTN Khoa học Vật liệu tính toán (SMSE)",
    faculty: "Trường Vật liệu (SMSE) · TT Nghiên cứu Sáng tạo về Vật liệu",
    category: "Vật liệu & Cơ khí",
    summary:
      "Ứng dụng mô phỏng số để nghiên cứu nhiệt động lực học, động học chuyển pha và tiến hóa cấu trúc vi mô quyết định tính chất cơ, điện, từ, quang của vật liệu.",
    topics: [
      "Khoa học vật liệu tính toán",
      "Nhiệt động lực học & Động học chuyển pha",
      "Mô phỏng tiến hóa cấu trúc vi mô",
      "Thiết kế màng mỏng & vật liệu khối mới",
    ],
    initials: "VT",
    labHead: "Trung tâm Nghiên cứu Sáng tạo về Vật liệu (SMSE)",
    location: "Trường Vật liệu (SMSE), Nhà C10, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Khoa học vật liệu, Vật lý kỹ thuật hoặc Toán - Tin yêu thích lập trình mô phỏng số và cấu trúc tinh thể.",
    recruitment:
      "Trang PTN chưa đăng email riêng và lịch tuyển kỳ tới; liên hệ Trung tâm NC Sáng tạo về Vật liệu SMSE hoặc hỏi ẩn danh.",
    rhythm:
      "Làm việc chuyên sâu với các phương pháp mô phỏng số đa tỷ lệ để dự đoán cấu trúc pha và tính chất vật liệu trước khi thực nghiệm.",
    story:
      "Thay vì thử sai tốn kém trong phòng thí nghiệm, PTN Khoa học Vật liệu tính toán dùng mô phỏng tiến hóa vi cấu trúc để định hướng thiết kế hợp kim, màng mỏng và vật liệu chức năng.",
    source: "Cổng thông tin Trường Vật liệu (SMSE)",
    sourceUrl:
      "https://smse.hust.edu.vn/vi/khoa-trung-tam/cac-phong-thi-nghiem/phong-thi-nghiem-khoa-hoc-vat-lieu-tinh-toan-44.html",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Viết chương trình mô phỏng tiến hóa biên hạt 2D bằng phương pháp trường pha đơn giản",
        duration: "4 tuần",
        skills: ["Python/NumPy hoặc C++", "Phương trình vi phân cơ bản"],
        output: "Chuỗi ảnh tiến hóa kích thước hạt theo bước thời gian và đồ thị tăng trưởng hạt.",
      },
      {
        title: "Phân tích giản đồ pha hai cấu tử và lập script tính thành phần pha theo quy tắc đòn bẩy",
        duration: "2 tuần",
        skills: ["Python", "Nhiệt động lực học vật liệu"],
        output: "Công cụ tính tỷ lệ pha theo nhiệt độ và thành phần hợp kim mẫu.",
      },
    ],
    contactChannel:
      "Trung tâm NC Sáng tạo về Vật liệu SMSE (P.101-C10, smse@hust.edu.vn) hoặc hỏi ẩn danh",
    contactEmail: "",
    faq: [
      {
        question: "Làm ở PTN Khoa học Vật liệu tính toán có cần mạnh lập trình không?",
        answer:
          "Biết Python hoặc C++ cơ bản là lợi thế rất lớn vì công việc chính là tính toán mô phỏng số và phân tích dữ liệu vi cấu trúc.",
      },
      {
        question: "Sinh viên ngành Vật lý hoặc Toán - Tin có thể làm nghiên cứu ở đây không?",
        answer:
          "Phù hợp. Bài toán chuyển pha và tiến hóa vi cấu trúc kết hợp trực tiếp vật lý chất rắn, phương pháp số và khoa học vật liệu.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-smse-vt-1",
        question: "Trọng tâm nghiên cứu của PTN Khoa học Vật liệu tính toán là gì?",
        answer:
          "Theo trang SMSE, PTN tập trung vào nhiệt động lực học, động học chuyển pha và tiến hóa vi cấu trúc trong màng mỏng và vật liệu khối bằng mô phỏng số.",
        answeredBy: "Thông tin công bố tại trang SMSE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "vat-lieu-y-sinh-smse",
    name: "PTN Vật liệu Y sinh (SMSE)",
    faculty: "Trường Vật liệu (SMSE) · TT Nghiên cứu Sáng tạo về Vật liệu",
    category: "Y sinh & Thực phẩm",
    summary:
      "Chế tạo vật liệu xốp, màng mỏng, khung định dạng (scaffold), hạt nano và điện cực từ kim loại, vô cơ, polymer và composite phục vụ ứng dụng y sinh.",
    topics: [
      "Vật liệu xốp & Khung định dạng y sinh (Scaffold)",
      "Hạt nano & Màng mỏng y sinh",
      "Điện cực y sinh từ kim loại & composite",
      "Chế tạo bằng phương pháp hóa ướt & vật lý",
    ],
    initials: "VY",
    labHead: "Trung tâm Nghiên cứu Sáng tạo về Vật liệu (SMSE)",
    location: "Trường Vật liệu (SMSE), Nhà C10, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Khoa học vật liệu, Hóa học hoặc Kỹ thuật y sinh quan tâm tới vật liệu tương thích sinh học và chế tạo nano y sinh.",
    recruitment:
      "Trang PTN chưa công bố email riêng và lịch tuyển kỳ tới; liên hệ văn phòng SMSE hoặc gửi câu hỏi ẩn danh.",
    rhythm:
      "Thực hành tổng hợp vật liệu bằng phương pháp hóa ướt, phủ màng vật lý và phối hợp đánh giá cấu trúc vật liệu tại SMSE.",
    story:
      "PTN Vật liệu Y sinh kết hợp nhiều họ vật liệu khác nhau (kim loại, gốm sinh học, polymer, composite) để tạo ra khung giá thể mô, điện cực và hạt nano dẫn truyền phục vụ chăm sóc sức khỏe.",
    source: "Cổng thông tin Trường Vật liệu (SMSE)",
    sourceUrl:
      "https://smse.hust.edu.vn/vi/khoa-trung-tam/cac-phong-thi-nghiem/phong-thi-nghiem-vat-lieu-y-sinh-43.html",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Đo phân bố kích thước lỗ xốp của khung giá thể y sinh từ ảnh hiển vi SEM",
        duration: "2 tuần",
        skills: ["ImageJ/Fiji", "Thống kê mô tả"],
        output: "Biểu đồ phân bố đường kính lỗ xốp và tỷ lệ độ xốp bề mặt mẫu.",
      },
      {
        title: "Tổng hợp hạt nano vô cơ mẫu bằng phương pháp hóa ướt và đo phổ hấp thụ quang",
        duration: "4 tuần",
        skills: ["An toàn phòng thí nghiệm hóa", "Đo UV-Vis"],
        output: "Báo cáo ảnh hưởng của nồng độ tiền chất tới kích thước hạt đặc trưng.",
      },
    ],
    contactChannel:
      "Trung tâm NC Sáng tạo về Vật liệu SMSE (P.101-C10, smse@hust.edu.vn) hoặc hỏi ẩn danh",
    contactEmail: "",
    faq: [
      {
        question: "PTN Vật liệu Y sinh chế tạo những dạng vật liệu nào?",
        answer:
          "Trang SMSE công bố 5 dạng chính: vật liệu xốp, màng mỏng, khung định dạng, hạt nano và điện cực y sinh.",
      },
      {
        question: "Cần học xong sinh học tế bào mới tham gia được không?",
        answer:
          "Không bắt buộc. Nền tảng chính là hóa vật liệu, chế tạo mẫu và phân tích cấu trúc; các tiêu chí tương thích sinh học sẽ được hướng dẫn theo đề tài.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-smse-vy-1",
        question: "PTN Vật liệu Y sinh thuộc khoa hay trung tâm nào của SMSE?",
        answer:
          "Phòng thí nghiệm trực thuộc Trung tâm Nghiên cứu Sáng tạo về Vật liệu của Trường Vật liệu (SMSE).",
        answeredBy: "Thông tin công bố tại trang SMSE",
        answeredAt: "2026-12-12",
      },
    ],
  },
  {
    slug: "vi-he-thong-nano-quang-tu-smse",
    name: "PTN Công nghệ Vi hệ thống và Nano quang tử (SMSE)",
    faculty: "Trường Vật liệu (SMSE) · TT Nghiên cứu Sáng tạo về Vật liệu",
    category: "Bán dẫn & Vi mạch",
    summary:
      "Nghiên cứu công nghệ vi hệ thống (MEMS), cấu trúc nano quang tử và vật liệu điện tử - linh kiện thế hệ mới thuộc Trung tâm Nghiên cứu Sáng tạo về Vật liệu.",
    topics: [
      "Công nghệ vi hệ thống (MEMS)",
      "Vật liệu & linh kiện nano quang tử",
      "Vật liệu điện tử & bán dẫn",
      "Chế tạo & đặc trưng cấu trúc micro-nano",
    ],
    initials: "NQ",
    labHead: "Trung tâm Nghiên cứu Sáng tạo về Vật liệu (SMSE)",
    location: "Trường Vật liệu (SMSE), Nhà C10, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Khoa học vật liệu, Vật liệu điện tử, Vật lý kỹ thuật hoặc Kỹ thuật điện tử quan tâm tới công nghệ vi chế tạo và quang tử.",
    recruitment:
      "Trang PTN chưa công bố email riêng và lịch tuyển kỳ tới; liên hệ Trung tâm NC Sáng tạo về Vật liệu SMSE hoặc hỏi ẩn danh.",
    rhythm:
      "Triển khai đề tài chế tạo, mô phỏng linh kiện vi hệ thống và đo đạc đặc tính quang - điện cấu trúc nano.",
    story:
      "Nằm trong nhóm 4 phòng thí nghiệm lõi của Trung tâm Nghiên cứu Sáng tạo về Vật liệu, PTN kết nối vật lý quang tử với công nghệ chế tạo vi hệ thống kích thước micro-nano.",
    source: "Cổng thông tin Trường Vật liệu (SMSE)",
    sourceUrl:
      "https://smse.hust.edu.vn/vi/khoa-trung-tam/cac-phong-thi-nghiem/ptn-cong-nghe-vi-he-thong-va-nano-quang-tu-46.html",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Chưa xác minh",
    sampleTasks: [
      {
        title: "Xử lý phổ truyền qua và phản xạ quang của cấu trúc màng mỏng đa lớp",
        duration: "3 tuần",
        skills: ["Python hoặc MATLAB", "Quang học sóng cơ bản"],
        output: "Đồ thị phổ truyền qua theo bước sóng và ước lượng độ dày quang học.",
      },
      {
        title: "Mô phỏng tần số dao động riêng của thanh dầm vi cơ (MEMS cantilever)",
        duration: "3 tuần",
        skills: ["Mô phỏng phần tử hữu hạn cơ bản", "Cơ học vật rắn"],
        output: "Bảng tần số cộng hưởng theo kích thước dầm và phân tích độ nhạy khối lượng.",
      },
    ],
    contactChannel:
      "Trung tâm NC Sáng tạo về Vật liệu SMSE (P.101-C10, smse@hust.edu.vn) hoặc hỏi ẩn danh",
    contactEmail: "",
    faq: [
      {
        question: "Hướng vi hệ thống và nano quang tử có liên quan tới ngành bán dẫn không?",
        answer:
          "Có. Quy trình chế tạo micro-nano, màng mỏng và linh kiện quang tử chia sẻ nhiều nền tảng trực tiếp với công nghệ bán dẫn.",
      },
      {
        question: "Sinh viên Vật lý kỹ thuật có thể tìm hiểu đề tài tại PTN này không?",
        answer:
          "Phù hợp. Quang tử và vi hệ thống là mảng giao thoa chặt giữa Vật liệu điện tử và Vật lý kỹ thuật.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-smse-nq-1",
        question: "PTN Công nghệ Vi hệ thống và Nano quang tử nằm trong đơn vị nào của HUST?",
        answer:
          "Phòng thí nghiệm trực thuộc Trung tâm Nghiên cứu Sáng tạo về Vật liệu, Trường Vật liệu (SMSE).",
        answeredBy: "Thông tin công bố tại trang SMSE",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 6. Khoa Toán - Tin (FaMI) - 1 NCM tiêu biểu ====================
  {
    slug: "fami-toi-uu-tinh-toan",
    name: "Nhóm chuyên môn Tối ưu hóa và Tính toán khoa học (FaMI)",
    faculty: "Khoa Toán - Tin (FaMI)",
    category: "Toán, Vật lý & Kinh tế",
    summary:
      "Đơn vị nghiên cứu của Khoa Toán - Tin về tối ưu hóa toán học, phương pháp số, tính toán khoa học và ứng dụng thuật toán giải bài toán quy mô lớn.",
    topics: [
      "Tối ưu hóa toán học (Optimization)",
      "Tính toán khoa học & Phương pháp số",
      "Thuật toán cho bài toán quy mô lớn",
      "Seminar học thuật & Nghiên cứu Toán - Tin",
    ],
    initials: "FM",
    labHead: "Nhóm chuyên môn Tối ưu hóa và Tính toán khoa học (FaMI)",
    location: "Khoa Toán - Tin (FaMI), Nhà D3, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Toán - Tin, Hệ thống thông tin quản lý hoặc CNTT vững đại số tuyến tính, giải tích và lập trình Python/C++.",
    recruitment:
      "Trang đơn vị FaMI chưa công bố email trực tiếp riêng của nhóm; sinh viên theo dõi lịch seminar của Khoa Toán - Tin hoặc gửi câu hỏi ẩn danh.",
    rhythm:
      "Tổ chức seminar khoa học định kỳ cho giảng viên, nghiên cứu sinh và sinh viên quan tâm tới tối ưu hóa và phương pháp số.",
    story:
      "Là một trong các nhóm chuyên môn chủ lực của Khoa Toán - Tin với truyền thống 70 năm, nhóm kết hợp nền tảng chứng minh toán học chặt chẽ với cài đặt thuật toán hiệu năng cao.",
    source: "Cổng thông tin Khoa Toán - Tin (FaMI)",
    sourceUrl:
      "https://fami.hust.edu.vn/don-vi/toi-uu-hoa-va-tinh-toan-khoa-hoc/gioi-thieu/",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Mô hình hóa và giải bài toán định tuyến giao hàng bằng quy hoạch tuyến tính nguyên",
        duration: "3 tuần",
        skills: ["Python", "OR-Tools/PuLP", "Quy hoạch tuyến tính"],
        output: "Mã nguồn giải bộ dữ liệu mẫu 40 nút và so sánh thời gian chạy với thuật toán heuristic.",
      },
      {
        title: "Cài đặt phương pháp sai phân hữu hạn giải bài toán truyền nhiệt 2D và kiểm tra hội tụ",
        duration: "3 tuần",
        skills: ["Python/NumPy hoặc C++", "Phương pháp số"],
        output: "Biểu đồ tốc độ hội tụ sai số khi chia nhỏ kích thước lưới.",
      },
    ],
    contactChannel:
      "Cổng thông tin Khoa Toán - Tin (fami.hust.edu.vn/lien-he/) hoặc văn phòng FaMI Nhà D3",
    contactEmail: "",
    faq: [
      {
        question: "Sinh viên đại học có được tham dự seminar nghiên cứu của Khoa Toán - Tin không?",
        answer:
          "Có. Khoa Toán - Tin thường xuyên tổ chức các nhóm nghiên cứu và seminar mở cho nghiên cứu sinh và sinh viên có định hướng nghiên cứu.",
      },
      {
        question: "Cần biết ngôn ngữ lập trình nào để làm bài toán tối ưu và tính toán khoa học?",
        answer:
          "Python (NumPy, SciPy, OR-Tools) là đủ để khởi đầu nhanh; C++ hoặc MATLAB hữu ích khi tối ưu tốc độ tính toán.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-fami-1",
        question: "Khoa Toán - Tin còn những nhóm chuyên môn nào gần với Khoa học dữ liệu?",
        answer:
          "Ngoài Tối ưu hóa và Tính toán khoa học, trang FaMI còn công bố Nhóm chuyên môn Khoa học dữ liệu và Ứng dụng cùng Xác suất thống kê và Ứng dụng.",
        answeredBy: "Thông tin công bố tại trang FaMI",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 7. Khoa Vật lý Kỹ thuật (SEP) - 1 NCM tiêu biểu ====================
  {
    slug: "sep-quang-hoc-quang-dien-tu",
    name: "Nhóm chuyên môn Quang học và Quang điện tử (SEP)",
    faculty: "Khoa Vật lý Kỹ thuật (SEP)",
    category: "Bán dẫn & Vi mạch",
    summary:
      "Nghiên cứu và đào tạo chuyên sâu về quang học, quang điện tử, cảm biến quang phổ và công nghệ nano gắn với chương trình Cử nhân Tài năng Công nghệ nano và quang điện tử.",
    topics: [
      "Quang học & Quang điện tử",
      "Công nghệ nano & Vật liệu quang học",
      "Cảm biến quang phổ & Laser ứng dụng",
      "Đo lường quang học chính xác",
    ],
    initials: "QH",
    labHead: "Nhóm chuyên môn Quang học và Quang điện tử (SEP)",
    location: "P.116, Nhà C10, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Vật lý kỹ thuật (PH1), Công nghệ nano & quang điện tử, Vật liệu hoặc Điện tử yêu thích thí nghiệm quang học và bán dẫn quang.",
    recruitment:
      "Liên hệ văn phòng Khoa Vật lý Kỹ thuật tại P.116 nhà C10 (sep@hust.edu.vn) để hỏi giảng viên hướng dẫn đề tài quang học và quang điện tử.",
    rhythm:
      "Kết hợp học tập nghiên cứu cùng Trung tâm Thí nghiệm Thực hành Vật lý Kỹ thuật tại nhà C10.",
    story:
      "Là đơn vị chuyên môn gắn với chương trình tài năng Công nghệ nano và quang điện tử của HUST, nhóm giúp sinh viên tiếp cận sớm với thực nghiệm quang học, laser và linh kiện quang điện tử.",
    source: "Cổng thông tin Khoa Vật lý Kỹ thuật (SEP)",
    sourceUrl: "https://sep.hust.edu.vn/bo-mon/bo-mon-trung-tam/quang-hoc-va-quang-dien-tu",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Phân tích phổ phát quang (PL) và xác định năng lượng vùng cấm của mẫu màng bán dẫn",
        duration: "3 tuần",
        skills: ["Origin hoặc Python", "Quang học & Vật lý đại cương"],
        output: "Đồ thị khớp đỉnh phổ phát quang và báo cáo độ rộng vùng cấm quang.",
      },
      {
        title: "Mô phỏng hiện tượng giao thoa và nhiễu xạ laser qua khe hẹp bằng Python",
        duration: "2 tuần",
        skills: ["Python/Matplotlib", "Quang học sóng"],
        output: "Script mô phỏng vân nhiễu xạ so sánh với kết quả đo thực hành tại phòng thí nghiệm.",
      },
    ],
    contactChannel:
      "Văn phòng Khoa Vật lý Kỹ thuật P.116 Nhà C10 (sep@hust.edu.vn, ĐT: 024 3869 3350)",
    contactEmail: "",
    faq: [
      {
        question: "Sinh viên chương trình Vật lý kỹ thuật PH1 có thể xin làm nghiên cứu tại nhóm từ năm 2 không?",
        answer:
          "Được. Bạn có thể liên hệ văn phòng Khoa tại P.116 nhà C10 để được giới thiệu giảng viên hướng dẫn theo đúng chuyên đề quang học quan tâm.",
      },
      {
        question: "Khoa Vật lý Kỹ thuật còn các hướng nghiên cứu nào khác?",
        answer:
          "Trang SEP còn công bố các nhóm chuyên môn Vật lý tin học và ứng dụng, Vật lý và Vật liệu điện tử, Kỹ thuật hạt nhân và Vật lý y khoa.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-sep-1",
        question: "Địa chỉ văn phòng Khoa Vật lý Kỹ thuật ở đâu?",
        answer:
          "Văn phòng SEP đặt tại P.116, Nhà C10, Đại học Bách khoa Hà Nội, điện thoại (024) 3869 3350.",
        answeredBy: "Thông tin công bố tại trang SEP",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 8. Trường Kinh tế (SEM) - 1 NCM tiêu biểu ====================
  {
    slug: "sem-fintech-doi-moi",
    name: "Nhóm nghiên cứu Tài chính Ngân hàng, Fintech & Quản trị Đổi mới (SEM)",
    faculty: "Trường Kinh tế (SEM)",
    category: "Toán, Vật lý & Kinh tế",
    summary:
      "Nghiên cứu công nghệ tài chính (Fintech), chuyển đổi số thương mại, quản trị dự án đổi mới sáng tạo, rủi ro chuỗi cung ứng và phát triển bền vững.",
    topics: [
      "Tài chính ngân hàng & Công nghệ tài chính (Fintech)",
      "Quản trị dự án & Đổi mới sáng tạo",
      "Rủi ro chuỗi cung ứng & Thương mại số",
      "Năng lượng & Phát triển bền vững (CSR/ESG)",
    ],
    initials: "SE",
    labHead: "Các nhóm chuyên môn Nghiên cứu, Trường Kinh tế (SEM)",
    location: "Trường Kinh tế (SEM), ĐHBK Hà Nội",
    eligibility:
      "Sinh viên Trường Kinh tế, Phân tích kinh doanh, Toán - Tin hoặc CNTT quan tâm tới Fintech, phân tích dữ liệu thị trường và quản trị đổi mới.",
    recruitment:
      "Trang nghiên cứu SEM chưa công bố email trực tiếp từng nhóm; sinh viên theo dõi lịch seminar của SEM hoặc đặt câu hỏi ẩn danh.",
    rhythm:
      "Tổ chức các buổi seminar học thuật, hội thảo quốc tế ICECH và nghiên cứu định lượng dữ liệu kinh tế - tài chính.",
    story:
      "Trường Kinh tế (SEM) quy tụ các nhóm chuyên môn nghiên cứu sâu về hành vi người tiêu dùng số, Fintech, quản trị chuỗi cung ứng và phát triển bền vững gắn với bối cảnh doanh nghiệp Việt Nam.",
    source: "Cổng nghiên cứu Trường Kinh tế (SEM)",
    sourceUrl: "https://sem.hust.edu.vn/nghien-cuu",
    updatedAt: "2026-12-13",
    verificationStatus: "partial",
    unverifiedFields: ["Email liên hệ trực tiếp", "Lịch tuyển đợt tới"],
    recruitmentStatus: "Liên hệ hỏi lịch",
    sampleTasks: [
      {
        title: "Phân tích dữ liệu khảo sát hành vi chuyển đổi mua sắm trực tuyến bằng mô hình hồi quy",
        duration: "3 tuần",
        skills: ["Python/R hoặc SPSS", "Kinh tế lượng cơ bản"],
        output: "Báo cáo kiểm định giả thuyết và trực quan hóa các nhân tố tác động chính.",
      },
      {
        title: "Tổng quan tài liệu có hệ thống về rủi ro chuỗi cung ứng và ứng dụng Fintech",
        duration: "3 tuần",
        skills: ["Tìm kiếm tài liệu Scopus/Google Scholar", "Viết tổng quan học thuật"],
        output: "Bảng tổng hợp 15 nghiên cứu gần nhất theo phương pháp, dữ liệu và khoảng trống nghiên cứu.",
      },
    ],
    contactChannel: "Cổng thông tin nghiên cứu Trường Kinh tế (sem.hust.edu.vn/nghien-cuu)",
    contactEmail: "",
    faq: [
      {
        question: "Sinh viên kỹ thuật muốn làm đề tài Fintech hoặc thương mại điện tử cùng SEM có được không?",
        answer:
          "Rất phù hợp. Các đề tài Fintech và chuyển đổi số kinh doanh thường kết hợp mô hình kinh tế định lượng với phân tích dữ liệu.",
      },
      {
        question: "SEM có hội thảo nghiên cứu định kỳ cho sinh viên tham gia không?",
        answer:
          "Trường Kinh tế tổ chức thường xuyên các buổi Seminar nghiên cứu và hội thảo quốc tế thường niên ICECH.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-sem-1",
        question: "Các hướng nghiên cứu chính công bố trên trang Trường Kinh tế gồm những mảng nào?",
        answer:
          "Trang SEM công bố các nhóm chuyên môn về Năng lượng & phát triển bền vững, Quản trị dự án & đổi mới, Marketing, Kế toán - kiểm toán, Tài chính ngân hàng & Công nghệ tài chính.",
        answeredBy: "Thông tin công bố tại trang SEM",
        answeredAt: "2026-12-12",
      },
    ],
  },

  // ==================== 9. Viện nghiên cứu trực thuộc ĐHBK Hà Nội - 1 Viện tiêu biểu ====================
  {
    slug: "ai4life-hust",
    name: "Viện Nghiên cứu và Ứng dụng Trí tuệ nhân tạo (AI4LIFE)",
    faculty: "Viện nghiên cứu trực thuộc ĐHBK Hà Nội",
    category: "AI & dữ liệu",
    summary:
      "Viện nghiên cứu cấp Đại học (Institute for AI Innovation and Societal Impact) tập trung vào đổi mới sáng tạo AI liên ngành và các ứng dụng trí tuệ nhân tạo tạo tác động xã hội.",
    topics: [
      "Trí tuệ nhân tạo liên ngành (AI4LIFE)",
      "AI tạo tác động xã hội & giáo dục",
      "AI cho y tế, môi trường & đô thị",
      "Chuyển giao giải pháp AI ứng dụng",
    ],
    initials: "A4",
    labHead: "Viện Nghiên cứu và Ứng dụng Trí tuệ nhân tạo (AI4LIFE)",
    location: "Phòng 618, Tầng 6 Thư viện Tạ Quang Bửu, ĐHBK Hà Nội",
    eligibility:
      "Sinh viên các trường thuộc HUST có nền tảng lập trình Python, học máy và muốn làm bài toán AI liên ngành gắn với đời sống.",
    recruitment:
      "Liên hệ qua email chính thức ai4life@hust.edu.vn hoặc Phòng 618 Thư viện Tạ Quang Bửu để hỏi các dự án đang tuyển cộng tác viên.",
    rhythm:
      "Kết nối các nhà khoa học và sinh viên nhiều trường/khoa trong ĐHBK Hà Nội tại tầng 6 Thư viện Tạ Quang Bửu.",
    story:
      "Là một trong các viện nghiên cứu trọng điểm trực thuộc ĐHBK Hà Nội, AI4LIFE thúc đẩy các dự án trí tuệ nhân tạo giải quyết bài toán thực tiễn của cộng đồng và doanh nghiệp.",
    source: "Cổng thông tin Đại học Bách khoa Hà Nội (Các Viện nghiên cứu)",
    sourceUrl:
      "https://hust.edu.vn/vi/nghien-cuu/cac-don-vi-nghien-cuu/thong-tin-ve-cac-vien-nghien-cuu-650370.html",
    updatedAt: "2026-12-13",
    verificationStatus: "verified",
    unverifiedFields: [],
    recruitmentStatus: "Đang mở",
    sampleTasks: [
      {
        title: "Xây dựng bản mẫu ứng dụng AI hỗ trợ phân loại dữ liệu văn bản hoặc ảnh phục vụ cộng đồng",
        duration: "4 tuần",
        skills: ["Python", "PyTorch/Hugging Face", "API Web cơ bản"],
        output: "Bản demo tương tác kèm báo cáo đánh giá độ chính xác và độ trễ suy luận.",
      },
      {
        title: "Thu thập, làm sạch và kiểm tra thiên lệch dữ liệu cho bộ dữ liệu tiếng Việt mở",
        duration: "3 tuần",
        skills: ["Python", "Pandas", "Phân tích dữ liệu"],
        output: "Tập dữ liệu đã chuẩn hóa kèm tài liệu mô tả phân bố nhãn và giới hạn sử dụng.",
      },
    ],
    contactChannel:
      "Email ai4life@hust.edu.vn, website https://ai4life.hust.edu.vn/, ĐT: 0865488436, Phòng 618 Thư viện Tạ Quang Bửu",
    contactEmail: "ai4life@hust.edu.vn",
    faq: [
      {
        question: "AI4LIFE khác gì với trung tâm BK.AI của SoICT?",
        answer:
          "BK.AI là trung tâm nghiên cứu quốc tế trực thuộc Trường CNTT & Truyền thông (SoICT) đặt tại Nhà B1; AI4LIFE là Viện nghiên cứu cấp Đại học đặt tại Thư viện Tạ Quang Bửu hướng mạnh tới ứng dụng AI liên ngành tạo tác động xã hội.",
      },
      {
        question: "Sinh viên ngoài SoICT có thể tham gia đề tài tại AI4LIFE không?",
        answer:
          "Có. Là viện nghiên cứu trực thuộc ĐHBK Hà Nội, AI4LIFE hướng tới các bài toán AI liên ngành kết nối nhiều lĩnh vực khác nhau.",
      },
    ],
    verifiedQa: [
      {
        id: "vqa-ai4life-1",
        question: "Trụ sở và email liên hệ chính thức của Viện AI4LIFE là gì?",
        answer:
          "Cổng thông tin HUST công bố trụ sở tại Phòng 618, tầng 6 Thư viện Tạ Quang Bửu, website ai4life.hust.edu.vn và email ai4life@hust.edu.vn.",
        answeredBy: "Thông tin công bố tại trang chủ HUST",
        answeredAt: "2026-12-12",
      },
    ],
  },
];
