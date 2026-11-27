import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog";
import { formatBlogDate } from "@/lib/formatBlogDate";

export const metadata: Metadata = {
  title: "Blog Xóa Nền Ảnh | Hướng Dẫn AI, PNG và Chỉnh Sửa Ảnh",
  description:
    "Hướng dẫn xóa nền ảnh online, tạo ảnh PNG trong suốt, sử dụng AI xử lý hình ảnh và các mẹo chỉnh sửa ảnh hữu ích.",
  alternates: {
    canonical: "https://xoanenanh.io.vn/blog",
  },
  openGraph: {
    title: "Blog Xóa Nền Ảnh | Hướng Dẫn AI, PNG và Chỉnh Sửa Ảnh",
    description:
      "Kiến thức và hướng dẫn về xóa nền ảnh, AI, PNG và chỉnh sửa hình ảnh.",
    url: "https://xoanenanh.io.vn/blog",
    siteName: "Xóa Nền Ảnh AI",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/og-xoanenanh.png",
        width: 1734,
        height: 907,
        alt: "Blog xóa nền ảnh AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog Xóa Nền Ảnh | Hướng Dẫn AI, PNG và Chỉnh Sửa Ảnh",
    description:
      "Kiến thức và hướng dẫn về xóa nền ảnh, AI, PNG và chỉnh sửa hình ảnh.",
    images: ["/og-xoanenanh.png"],
  },
};

function getReadTime(post: (typeof blogPosts)[number]): string {
  const articleText = post.content
    .map((block) => (block.type === "list" ? block.items.join(" ") : block.text))
    .join(" ");
  const words = articleText.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} phút đọc`;
}

export default function BlogPage() {
  const newestFirst = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
  const featuredPost = newestFirst[0];
  const otherPosts = newestFirst.slice(1);

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={16} />
              Blog Xóa Nền Ảnh AI
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Kiến thức về{" "}
              <span className="text-blue-600">
                xóa nền ảnh, AI và chỉnh sửa ảnh
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Hướng dẫn đơn giản, dễ hiểu giúp bạn xử lý hình ảnh,
              tạo ảnh PNG trong suốt và tận dụng các công cụ AI trực tuyến.
            </p>
          </div>

        </div>
      </section>

      {/* CONTENT */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        {/* FEATURED */}
        <section>
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Nổi bật
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-slate-950 md:text-3xl">
                Bài viết được quan tâm
              </h2>
            </div>
          </div>

          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
            <div className="grid md:grid-cols-[1.3fr_1fr]">
              <div className="min-h-[240px] bg-slate-100 md:min-h-full">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  width={1200}
                  height={675}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Featured content */}
              <div className="flex flex-col justify-center p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                    {featuredPost.category}
                  </span>

                  <span className="flex items-center gap-1.5 text-slate-500">
                    <CalendarDays size={15} />
                    {formatBlogDate(featuredPost.date)}
                  </span>

                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Clock3 size={15} />
                    {getReadTime(featuredPost)}
                  </span>
                </div>

                <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900">
                  {featuredPost.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  {featuredPost.description}
                </p>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Đọc bài viết
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </article>
        </section>

        {/* LATEST */}
        <section className="mt-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Blog
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-slate-950 md:text-3xl">
                Bài viết mới nhất
              </h2>
            </div>

            <span className="hidden text-sm text-slate-500 md:block">
              {otherPosts.length} bài viết
            </span>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {otherPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
              >
                <div className="-mx-5 -mt-5 mb-5 overflow-hidden bg-slate-100 sm:-mx-6 sm:-mt-6">
                  <Image
                    src={post.image}
                    alt=""
                    width={1200}
                    height={675}
                    unoptimized
                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                {/* Category */}
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 transition group-hover:bg-blue-50 group-hover:text-blue-700">
                    {post.category}
                  </span>

                  <span className="text-xs text-slate-400">
                    {formatBlogDate(post.date)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-5 text-xl font-bold leading-7 text-slate-900 transition group-hover:text-blue-600">
                  {post.title}
                </h3>

                {/* Description */}
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {post.description}
                </p>

                {/* Meta + link */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock3 size={14} />
                    {getReadTime(post)}
                  </span>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition group-hover:gap-2.5"
                  >
                    Đọc tiếp
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16">
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-12 text-center text-white md:px-16">
            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Sparkles size={26} />
              </div>

              <h2 className="mt-5 text-3xl font-bold">
                Xóa nền ảnh ngay trên trình duyệt
              </h2>

              <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-300">
                Không cần cài phần mềm. Tải ảnh lên và để AI tự động
                tách nền ngay trên thiết bị của bạn.
              </p>

              <Link
                href="/"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
              >
                Xóa nền ảnh miễn phí
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* SEO FOOTER NOTE */}
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-sm leading-6 text-slate-500">
            Xóa Nền Ảnh AI chia sẻ các hướng dẫn về xóa background,
            ảnh PNG trong suốt, công nghệ AI và các mẹo xử lý hình ảnh
            hữu ích cho người dùng Việt Nam.
          </p>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
}
