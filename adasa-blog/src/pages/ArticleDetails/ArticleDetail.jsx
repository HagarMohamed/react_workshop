
import { useState } from "react";
import {
  Home,
  ChevronLeft,
  Calendar,
  Clock,
  Tag,
  ArrowRight,
  Camera,
  Share2,
  Check,
  Copy,
  BookOpen,
} from "lucide-react";

import data from "../../data/article";
import { Link, useParams } from "react-router";


const rawData = Array.isArray(data) ? data[0] || {} : data || {};

const posts =
  Array.isArray(data) && data[0]?.title
    ? data
    : rawData.posts || rawData.articles || [];

export const ArticleDetails = () => {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  const article = posts.find(
    (item) =>
      item.slug === id || String(item.id) === String(id)
  );

  if (!article) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center text-center px-4"
      >
        <h2 className="text-3xl font-extrabold mb-3">
          المقال غير موجود
        </h2>

        <p className="text-zinc-400 mb-8">
          عذراً، لم نتمكن من العثور على المقال المطلوب.
        </p>

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 bg-[#EE600F] hover:bg-[#ff7324] text-white font-bold px-7 py-3 rounded-full transition"
        >
          <ArrowRight className="w-4 h-4" />
          العودة إلى المدونة
        </Link>
      </div>
    );
  }

  // Author information
  const authorName =
    article.author?.name || article.author || "سالم أحمد";

  const authorAvatar =
    article.author?.avatar || "";

  const authorRole =
    article.author?.role || "مصور محترف";

  const authorBio =
    article.author?.bio ||
    `${authorRole} شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.`;

  // Dates
  const date = new Date(article.date);

  const fullDate = !isNaN(date)
    ? date.toLocaleDateString("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    : "";

  const shortDate = !isNaN(date)
    ? date.toLocaleDateString("ar-EG", {
      day: "numeric",
      month: "long",
    })
    : "";

  // Article content
  const contentBlocks = (article.content || "")
    .split("\n\n")
    .filter(Boolean);

  const headings = contentBlocks
    .map((block, index) => ({
      id: `section-${index}`,
      title: block.startsWith("## ")
        ? block.replace("## ", "").trim()
        : null,
    }))
    .filter((item) => item.title);

  // Related articles
  const relatedArticles = posts
    .filter(
      (post) =>
        post.category === article.category &&
        post.id !== article.id
    )
    .slice(0, 3);

  // Copy article URL
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  // Share links
  const currentUrl = window.location.href;
  const encodedTitle = encodeURIComponent(article.title);
  const encodedUrl = encodeURIComponent(currentUrl);

  // Table of contents
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#0a0a0a] text-white"
    >


      <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex flex-col justify-between overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.75) 55%, #0a0a0a 100%)",
          }}
        />



        <div className="relative max-w-7xl w-full mx-auto pt-8 px-6 sm:px-10 lg:px-16">
          <nav className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950/70 backdrop-blur-md border border-zinc-800 text-xs text-zinc-300">
            <Link to="/" aria-label="الرئيسية">
              <Home className="w-3.5 h-3.5" />
            </Link>

            <ChevronLeft className="w-3.5 h-3.5 text-zinc-500" />

            <Link to="/blog">
              المدونة
            </Link>

            <ChevronLeft className="w-3.5 h-3.5 text-zinc-500" />

            <Link
              to={`/blog?category=${encodeURIComponent(article.category)}`}
              className="text-[#EE600F] font-bold"
            >
              {article.category}
            </Link>
          </nav>
        </div>



        <div className="relative max-w-7xl w-full mx-auto pb-12 pt-16 px-6 sm:px-10 lg:px-16 text-right">
          <div className="max-w-4xl">

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm mb-5">
              <span className="px-4 py-1.5 rounded-full bg-[#EE600F] text-white font-bold">
                {article.category}
              </span>

              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <Calendar className="w-4 h-4" />
                {fullDate}
              </span>

              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.2] mb-8">
              {article.title}
            </h1>

            <div className="inline-flex items-center gap-3.5 bg-[#161514]/90 backdrop-blur-md border border-zinc-800 rounded-2xl px-4 py-3">

              {authorAvatar ? (
                <img
                  src={authorAvatar}
                  alt={authorName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#EE600F]/60"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#EE600F] flex items-center justify-center font-bold">
                  {authorName.charAt(0)}
                </div>
              )}

              <div>
                <p className="text-sm sm:text-base font-extrabold">
                  {authorName}
                </p>

                <p className="text-xs text-zinc-400">
                  {authorRole}
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>



      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-6 pb-24">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">



          <main className="lg:col-span-8">



            {article.excerpt && (
              <div className="bg-[#21150e] border border-[#EE600F]/30 rounded-2xl p-6 sm:p-7 mb-10 text-zinc-100 text-base sm:text-lg leading-relaxed italic">
                "{article.excerpt}"
              </div>
            )}



            <div className="space-y-6 text-zinc-300 text-base sm:text-lg leading-loose">

              {contentBlocks.map((block, index) => {
                if (block.startsWith("## ")) {
                  return (
                    <h2
                      key={index}
                      id={`section-${index}`}
                      className="scroll-mt-28 text-2xl sm:text-3xl font-extrabold text-white pt-8 pb-2 flex items-center gap-3.5"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#26160c] border border-[#EE600F]/30 text-[#EE600F] flex items-center justify-center shrink-0">
                        <Camera className="w-5 h-5" />
                      </span>

                      {block.replace("## ", "").trim()}
                    </h2>
                  );
                }

                return (
                  <p
                    key={index}
                    className="text-zinc-300 leading-relaxed"
                  >
                    {block}
                  </p>
                );
              })}

            </div>



            {article.tags?.length > 0 && (
              <div className="mt-12 bg-[#141414] border border-zinc-800 rounded-2xl p-6">

                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-[#26160c] border border-[#EE600F]/30 text-[#EE600F] flex items-center justify-center">
                    <Tag className="w-4 h-4" />
                  </div>

                  <h3 className="text-base font-extrabold">
                    الوسوم
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full bg-[#1c1b1a] border border-zinc-800 hover:border-[#EE600F]/40 text-xs text-zinc-300 transition"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

              </div>
            )}



            <div className="mt-6 bg-[#141414] border border-zinc-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#26160c] border border-[#EE600F]/30 text-[#EE600F] flex items-center justify-center">
                  <Share2 className="w-4 h-4" />
                </div>

                <h3 className="text-base font-extrabold">
                  شارك المقال
                </h3>
              </div>

              <div className="flex items-center gap-2.5">

                <a
                  href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على X"
                  className="w-10 h-10 rounded-xl bg-[#1c1b1a] border border-zinc-800 hover:border-[#EE600F]/50 flex items-center justify-center transition"
                >
                  X
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على LinkedIn"
                  className="w-10 h-10 rounded-xl bg-[#1c1b1a] border border-zinc-800 hover:border-[#EE600F]/50 flex items-center justify-center transition"
                >
                  in
                </a>

                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(article.title + " " + currentUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على WhatsApp"
                  className="w-10 h-10 rounded-xl bg-[#1c1b1a] border border-zinc-800 hover:border-[#EE600F]/50 flex items-center justify-center transition"
                >
                  WA
                </a>

                <button
                  onClick={handleCopyLink}
                  aria-label="نسخ الرابط"
                  title={copied ? "تم نسخ الرابط!" : "نسخ الرابط"}
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center transition cursor-pointer ${copied
                      ? "bg-[#EE600F] border-[#EE600F] text-white"
                      : "bg-[#1c1b1a] border-zinc-800 hover:border-[#EE600F]/50 text-zinc-400"
                    }`}
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

              </div>
            </div>



            <div className="mt-6 bg-[#141414] border border-zinc-800 rounded-2xl p-6">

              <div className="flex items-center gap-3 mb-5">
                <BookOpen className="w-5 h-5 text-[#EE600F]" />

                <h3 className="text-base font-extrabold">
                  كاتب المقال
                </h3>
              </div>

              <div className="flex items-start gap-4">

                {authorAvatar ? (
                  <img
                    src={authorAvatar}
                    alt={authorName}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-[#EE600F] flex items-center justify-center font-bold">
                    {authorName.charAt(0)}
                  </div>
                )}

                <div>
                  <h4 className="font-bold text-white">
                    {authorName}
                  </h4>

                  <p className="text-xs text-zinc-400 mt-1">
                    {authorRole}
                  </p>

                  <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                    {authorBio}
                  </p>
                </div>

              </div>
            </div>

          </main>



          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">



            {headings.length > 0 && (
              <div className="bg-[#141414] border border-zinc-800 rounded-2xl p-6">

                <div className="flex items-center gap-3 mb-5">
                  <ListIcon />
                  <h3 className="font-extrabold">
                    محتويات المقال
                  </h3>
                </div>

                <div className="space-y-3">
                  {headings.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="w-full text-right flex items-center gap-3 text-sm text-zinc-400 hover:text-[#EE600F] transition"
                    >
                      <span className="text-[#EE600F] font-bold">
                        {index + 1}.
                      </span>

                      {item.title}
                    </button>
                  ))}
                </div>

              </div>
            )}



            <div className="bg-[#141414] border border-zinc-800 rounded-2xl p-6">

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <Clock className="w-5 h-5 text-[#EE600F] mb-3" />

                  <p className="text-xl font-extrabold">
                    {article.readTime || "5 دقائق"}
                  </p>

                  <p className="text-xs text-zinc-500 mt-1">
                    وقت القراءة
                  </p>
                </div>

                <div>
                  <Calendar className="w-5 h-5 text-[#EE600F] mb-3" />

                  <p className="text-xl font-extrabold">
                    {shortDate || "—"}
                  </p>

                  <p className="text-xs text-zinc-500 mt-1">
                    تاريخ النشر
                  </p>
                </div>

              </div>
            </div>



            <div className="bg-gradient-to-br from-[#EE600F] to-[#9c3508] rounded-2xl p-7 text-white">

              <Camera className="w-8 h-8 mb-5" />

              <h3 className="text-xl font-extrabold mb-3">
                لا تفوّت جديدنا
              </h3>

              <p className="text-sm text-white/80 mb-6">
                اكتشف المزيد من المقالات والنصائح في عالم التصوير الفوتوغرافي.
              </p>

              <Link
                to="/blog"
                className="inline-flex items-center gap-2 bg-white text-[#EE600F] font-bold px-5 py-3 rounded-full hover:bg-zinc-100 transition"
              >
                تصفح المزيد
                <ArrowRight className="w-4 h-4" />
              </Link>

            </div>

          </aside>

        </div>
      </section>



      {relatedArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-24">

          <div className="flex items-center justify-between mb-8">

            <h2 className="text-2xl sm:text-3xl font-extrabold">
              مقالات قد تعجبك
            </h2>

            <Link
              to="/blog"
              className="text-[#EE600F] text-sm font-bold flex items-center gap-2"
            >
              عرض الكل
              <ArrowRight className="w-4 h-4" />
            </Link>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                to={`/blog/${rel.slug || rel.id}`}
                className="group bg-[#141414] border border-zinc-800 rounded-2xl overflow-hidden hover:border-[#EE600F]/50 transition"
              >

                <div className="h-52 overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-5">

                  <span className="text-xs text-[#EE600F] font-bold">
                    {rel.category}
                  </span>

                  <h3 className="text-lg font-extrabold mt-3 mb-3 group-hover:text-[#EE600F] transition">
                    {rel.title}
                  </h3>

                  <p className="text-sm text-zinc-400 line-clamp-2">
                    {rel.excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-5 text-xs text-zinc-500">
                    <span>{rel.readTime}</span>
                    <ArrowRight className="w-4 h-4 text-[#EE600F]" />
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </section>
      )}

    </div>
  );
}

// Small inline icon component
function ListIcon() {
  return <BookOpen className="w-5 h-5 text-[#EE600F]" />;
}
