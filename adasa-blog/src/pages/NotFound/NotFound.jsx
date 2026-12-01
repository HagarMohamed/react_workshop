import { Link } from 'react-router';
import { Home, FileText, Frown } from 'lucide-react';

export const NotFound = () => {
  return (
    <section className="relative min-h-[82vh] bg-[#0a0a0a] text-white flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">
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
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EE600F 0%, transparent 70%)' }}
      />

      <div className="relative max-w-lg mx-auto flex flex-col items-center">
        
        <h1
          dir="ltr"
          className="text-8xl sm:text-[130px] font-black leading-none tracking-tight bg-gradient-to-b from-[#EE600F] to-amber-500 bg-clip-text text-transparent select-none mb-4"
        >
          404
        </h1>

        
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-[#331c0e] to-[#1a110b] border border-[#EE600F]/30 flex items-center justify-center mb-8 shadow-xl shadow-[#EE600F]/10">
          <Frown className="w-10 h-10 text-[#EE600F]" strokeWidth={1.8} />

         
          <span className="absolute -top-1 -left-1 w-3.5 h-3.5 rounded-full bg-[#EE600F]" />
         
          <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400" />
        </div>

        
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
          عفواً! الصفحة غير موجودة
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md mb-10">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 bg-[#EE600F] hover:bg-[#ff7324] text-white font-bold text-sm px-7 py-3.5 rounded-full transition shadow-lg shadow-[#EE600F]/25"
          >
            <Home className="w-4 h-4" />
            <span>الذهاب للرئيسية</span>
          </Link>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2.5 bg-[#141414] hover:bg-zinc-800/80 border border-zinc-800 text-zinc-200 font-bold text-sm px-7 py-3.5 rounded-full transition"
          >
            <FileText className="w-4 h-4 text-zinc-400" />
            <span>تصفح المقالات</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
