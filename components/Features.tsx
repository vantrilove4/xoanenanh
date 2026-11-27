import { ArrowUpFromLine, Download, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ArrowUpFromLine,
    title: "Chọn ảnh",
    description: "Tải lên ảnh PNG, JPG hoặc WEBP từ thiết bị của bạn.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Để AI tách nền",
    description: "Mô hình nhận diện chủ thể và xử lý ảnh ngay trong trình duyệt.",
  },
  {
    number: "03",
    icon: Download,
    title: "Tải PNG trong suốt",
    description: "Xem trước kết quả rồi lưu ảnh PNG về máy khi đã sẵn sàng.",
  },
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="steps-title" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Cách sử dụng</p>
          <h2 id="steps-title" className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Xóa nền ảnh trong 3 bước
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Không cần cài phần mềm chỉnh sửa. Tải ảnh lên, xem kết quả và lưu về thiết bị.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <step.icon size={21} strokeWidth={1.9} />
                </span>
                <span className="text-sm font-semibold tabular-nums text-slate-400">{step.number}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-slate-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
            <ShieldCheck size={20} />
          </span>
          <p className="text-sm leading-6 text-emerald-950">
            <strong className="font-semibold">Riêng tư theo thiết kế.</strong>{" "}
            Tệp ảnh được xử lý trên thiết bị và không được gửi tới máy chủ của ứng dụng để xóa nền.
          </p>
        </div>
      </div>
    </section>
  );
}
