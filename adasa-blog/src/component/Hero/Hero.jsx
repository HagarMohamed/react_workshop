import { Link } from 'react-router';
import { ArrowLeft, Info, Newspaper, Users, FolderClosed, PenTool } from 'lucide-react';

const STATS = [
  { value: '+50', label: 'مقالة', icon: <Newspaper className="w-5 h-5 text-[#EE600F]" /> },
  { value: '+10ألف', label: 'قارئ', icon: <Users className="w-5 h-5 text-[#EE600F]" /> },
  { value: '4', label: 'تصنيفات', icon: <FolderClosed className="w-5 h-5 text-[#EE600F] fill-[#EE600F]" /> },
  { value: '6', label: 'كاتب', icon: <PenTool className="w-5 h-5 text-[#EE600F]" /> },
];

export const Hero = ({ siteName = 'عدسة' }) => {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] pt-24 pb-20 sm:pt-32 sm:pb-24 px-6 sm:px-10 lg:px-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="pointer-events-none absolute top-1/4 -left-32 w-[450px] h-[450px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EE600F 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-32 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EE600F 0%, transparent 70%)' }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1a130e] border border-[#EE600F]/30 text-xs sm:text-sm font-medium text-zinc-200 mb-8">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EE600F]/50" />
            <span className="w-2 h-2 rounded-full bg-[#EE600F]" />
          </span>
          <span>مرحباً بك في {siteName}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold text-white leading-[1.2] tracking-tight mb-6">
          اكتشف <span className="text-[#EE600F]">فن</span>
          <br />
          التصوير الفوتوغرافي
        </h1>

        <p className="max-w-xl mx-auto text-base sm:text-xl text-zinc-400 leading-relaxed mb-10">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2.5 bg-[#EE600F] hover:bg-[#ff7324] text-white font-bold text-sm sm:text-base px-8 py-4 rounded-full transition shadow-lg shadow-[#EE600F]/25"
          >
            <span>استكشف المقالات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <Link
            to="/about"
            className="inline-flex items-center gap-2.5 bg-[#141414] hover:bg-zinc-800/80 border border-zinc-800 text-zinc-200 font-bold text-sm sm:text-base px-8 py-4 rounded-full transition"
          >
            <Info className="w-4 h-4 text-zinc-400" />
            <span>اعرف المزيد</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {STATS.map((stat, index) => (
            <div
              key={index}
              className="bg-[#141414]/90 border border-zinc-800/90 hover:border-[#EE600F]/40 rounded-2xl py-6 px-4 flex flex-col items-center justify-center transition"
            >
              <div className="mb-2.5">{stat.icon}</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#EE600F] leading-tight" dir="ltr">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
