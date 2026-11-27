const questions = [
  {
    question: "Công cụ hỗ trợ những định dạng ảnh nào?",
    answer:
      "Bạn có thể chọn ảnh PNG, JPG hoặc WEBP có dung lượng tối đa 20 MB và độ phân giải tối đa 25 megapixel. Kết quả được tải xuống dưới dạng PNG nền trong suốt.",
  },
  {
    question: "Ảnh của tôi có được tải lên máy chủ không?",
    answer:
      "Không. Tệp ảnh được xử lý trong trình duyệt trên thiết bị của bạn. Google Analytics và Vercel Analytics chỉ được tải nếu bạn đồng ý, và không được dùng để xử lý ảnh.",
  },
  {
    question: "Tôi có thể dùng công cụ trên điện thoại không?",
    answer:
      "Có thể dùng trên trình duyệt điện thoại hiện đại. Tốc độ xử lý phụ thuộc vào thiết bị và kích thước ảnh; ảnh nhỏ hơn thường xử lý thuận tiện hơn.",
  },
  {
    question: "Ảnh sau khi xóa nền được lưu ở đâu?",
    answer:
      "Kết quả được tạo trong trình duyệt. Nhấn Tải ảnh PNG để lưu về thiết bị; ứng dụng không lưu bản sao trên máy chủ.",
  },
];

export default function FAQ() {
  return (
    <section aria-labelledby="faq-title" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Hỏi đáp</p>
          <h2 id="faq-title" className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Câu hỏi thường gặp về xóa nền ảnh
          </h2>
        </div>

        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {questions.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                {item.question}
                <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-lg font-normal text-slate-500 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-3xl pt-3 pr-9 text-sm leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
