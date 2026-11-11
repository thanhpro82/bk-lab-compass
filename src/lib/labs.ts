import { z } from "zod";

export const labCategories = ["Tất cả", "AI & dữ liệu", "Robot", "Vật liệu", "Năng lượng", "Y sinh"] as const;

export type LabCategory = (typeof labCategories)[number];

export type Lab = {
  slug: string;
  name: string;
  faculty: string;
  category: Exclude<LabCategory, "Tất cả">;
  summary: string;
  topics: string[];
  eligibility: string;
  recruitment: string;
  rhythm: string;
  color: "green" | "red" | "blue" | "gold" | "rose";
  initials: string;
  story: string;
  faq: { question: string; answer: string }[];
};

// These sample profiles and answers are illustrative; each lab must confirm its information.
export const labs: Lab[] = [
  {
    slug: "robotics",
    name: "Lab Robot thông minh",
    faculty: "Cơ điện tử · Đại học Bách khoa Hà Nội",
    category: "Robot",
    summary: "Nghiên cứu cách robot nhận biết, di chuyển và tương tác an toàn trong môi trường thực.",
    topics: ["Robot tự hành", "Thị giác máy tính", "Cảm biến"],
    eligibility: "Chưa cần kinh nghiệm nghiên cứu; tò mò về cơ khí hoặc lập trình là điểm bắt đầu tốt.",
    recruitment: "Đang nhận câu hỏi tìm hiểu",
    rhythm: "Họp nhóm mỗi tuần · Có anh chị hướng dẫn",
    color: "green",
    initials: "R",
    story:
      "Hồi mới vào lab, mình cũng tưởng ai cũng phải giỏi lập trình sẵn. Thực ra, mình bắt đầu từ việc học cách nối cảm biến và nhờ anh chị xem từng bước.",
    faq: [
      {
        question: "Chưa biết lập trình có thể tìm hiểu lab không?",
        answer:
          "Có thể. Nhiều bạn bắt đầu từ kiến thức cơ bản, rồi học dần qua bài tập nhỏ cùng anh chị. Quan trọng là sẵn sàng thử và hỏi.",
      },
      {
        question: "Một tuần thường dành bao nhiêu thời gian cho lab?",
        answer:
          "Lịch tùy giai đoạn nghiên cứu và thỏa thuận trong nhóm. Hãy hỏi thành viên lab để biết lịch hiện tại trước khi quyết định.",
      },
    ],
  },
  {
    slug: "ai-data",
    name: "Nhóm AI & Khoa học dữ liệu",
    faculty: "Trường Công nghệ thông tin và Truyền thông · HUST",
    category: "AI & dữ liệu",
    summary: "Từ những câu hỏi thực tế đến mô hình học máy, dữ liệu và trí tuệ nhân tạo có trách nhiệm.",
    topics: ["Học máy", "Xử lý ngôn ngữ", "Phân tích dữ liệu"],
    eligibility: "Nền tảng toán và lập trình cơ bản hữu ích; có thể trao đổi lộ trình nếu bạn mới bắt đầu.",
    recruitment: "Liên hệ để hỏi lịch tuyển",
    rhythm: "Có buổi trao đổi tiến độ định kỳ",
    color: "blue",
    initials: "AI",
    story:
      "Ban đầu mình chưa phân biệt rõ AI với học máy. Một dự án dữ liệu nhỏ giúp mình hiểu hơn nhiều so với đọc danh sách thuật ngữ.",
    faq: [
      {
        question: "Cần học sâu về AI trước khi hỏi lab không?",
        answer:
          "Không cần phải biết hết mọi thứ trước khi đặt câu hỏi. Bạn có thể chia sẻ chủ đề mình quan tâm và hỏi về kiến thức nền cần chuẩn bị.",
      },
      {
        question: "Có thể xem ví dụ công việc trước khi tham gia không?",
        answer:
          "Bạn có thể hỏi về một dự án hoặc nhiệm vụ thực tế. Thành viên lab sẽ chia sẻ những thông tin phù hợp với hoạt động hiện tại.",
      },
    ],
  },
  {
    slug: "materials",
    name: "Lab Vật liệu tiên tiến",
    faculty: "Trường Hóa và Khoa học sự sống · HUST",
    category: "Vật liệu",
    summary: "Tìm hiểu mối liên hệ giữa cấu trúc vật liệu, tính chất và ứng dụng trong đời sống.",
    topics: ["Vật liệu nano", "Màng mỏng", "Phân tích vật liệu"],
    eligibility: "Sinh viên quan tâm đến hóa học, vật lý hoặc kỹ thuật vật liệu đều có thể tìm hiểu.",
    recruitment: "Thông tin tuyển cần xác nhận",
    rhythm: "Hoạt động kết hợp trong phòng thí nghiệm",
    color: "rose",
    initials: "VL",
    story:
      "Mình từng ngại vì nghĩ phòng thí nghiệm chỉ dành cho người đã biết dùng thiết bị. Mình được hướng dẫn an toàn và bắt đầu với những việc rất cơ bản.",
    faq: [
      {
        question: "Người mới có được hướng dẫn khi làm thí nghiệm không?",
        answer:
          "Hãy hỏi lab về quy trình hướng dẫn và an toàn trước khi tham gia. Các công việc trong phòng thí nghiệm thường cần được hướng dẫn phù hợp.",
      },
      {
        question: "Có thể tìm hiểu hướng nghiên cứu mà chưa đăng ký không?",
        answer:
          "Có thể gửi câu hỏi để hiểu thêm về chủ đề, nhịp hoạt động và điều kiện hiện tại trước khi cân nhắc.",
      },
    ],
  },
  {
    slug: "energy",
    name: "Nhóm Năng lượng bền vững",
    faculty: "Trường Điện – Điện tử · HUST",
    category: "Năng lượng",
    summary: "Khám phá các giải pháp lưu trữ và sử dụng năng lượng hiệu quả hơn.",
    topics: ["Pin và lưu trữ", "Điện tử công suất", "Năng lượng tái tạo"],
    eligibility: "Các câu hỏi từ người mới đều được chào đón; nền tảng điện, điện tử là một lợi thế.",
    recruitment: "Đang nhận câu hỏi tìm hiểu",
    rhythm: "Thảo luận chuyên môn theo dự án",
    color: "gold",
    initials: "NL",
    story:
      "Lúc đầu mình chỉ tò mò về xe điện. Từ câu hỏi đơn giản ấy, mình khám phá thêm về pin, cách đo đạc và những bài toán phía sau.",
    faq: [
      {
        question: "Quan tâm đến năng lượng nhưng khác ngành có được hỏi không?",
        answer:
          "Được. Bạn có thể mô tả điều đang tò mò và hỏi lab về kiến thức nền hay hướng dự án phù hợp.",
      },
      {
        question: "Làm nghiên cứu có chủ yếu là học lý thuyết?",
        answer:
          "Điều này phụ thuộc đề tài; bạn nên hỏi về các nhiệm vụ thực tế, chẳng hạn mô phỏng, đo lường hoặc đọc tài liệu.",
      },
    ],
  },
  {
    slug: "biomedical",
    name: "Lab Kỹ thuật y sinh",
    faculty: "Trường Điện – Điện tử · HUST",
    category: "Y sinh",
    summary: "Giao thoa giữa kỹ thuật, thiết bị và những bài toán chăm sóc sức khỏe.",
    topics: ["Xử lý tín hiệu", "Thiết bị y tế", "Ảnh y sinh"],
    eligibility: "Phù hợp với người quan tâm đến kỹ thuật và ứng dụng trong chăm sóc sức khỏe.",
    recruitment: "Liên hệ để hỏi lịch tuyển",
    rhythm: "Hoạt động theo đề tài và nhóm chuyên môn",
    color: "red",
    initials: "YS",
    story:
      "Mình không biết một thiết bị y tế được thiết kế như thế nào. Nhờ hỏi anh chị, mình hiểu được những mảnh ghép kỹ thuật phía sau một vấn đề quen thuộc.",
    faq: [
      {
        question: "Sinh viên kỹ thuật có thể đóng góp gì cho nghiên cứu y sinh?",
        answer:
          "Có nhiều hướng kỹ thuật khác nhau. Hãy hỏi về kỹ năng cần thiết cho từng đề tài và cách sinh viên mới có thể chuẩn bị.",
      },
      {
        question: "Nếu chưa có ý tưởng đề tài thì bắt đầu thế nào?",
        answer:
          "Bạn có thể bắt đầu bằng việc kể điều mình quan tâm và hỏi lab về các vấn đề nhóm đang nghiên cứu.",
      },
    ],
  },
];

export const anonymousQuestionSchema = z
  .string()
  .trim()
  .min(15, "Câu hỏi cần có ít nhất 15 ký tự để lab hiểu bạn đang cần gì.")
  .max(1000, "Câu hỏi có thể dài tối đa 1.000 ký tự.");

export function filterLabs(query: string, category: LabCategory): Lab[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("vi");
  return labs.filter((lab) => {
    const matchesCategory = category === "Tất cả" || lab.category === category;
    const searchText = [lab.name, lab.faculty, lab.summary, ...lab.topics].join(" ").toLocaleLowerCase("vi");
    return matchesCategory && (!normalizedQuery || searchText.includes(normalizedQuery));
  });
}