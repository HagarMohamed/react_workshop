import React, { useState } from 'react'
import { Link } from 'react-router'

export const Footer = () => {

    const [email, setEmail] = useState('');

      const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email) return;
        alert(`شكراً لاشتراكك في نشرة عدسة: ${email}`);
        setEmail('');
      };


  return (
    <>
     <footer className="relative bg-[#0b0a09] border-t border-zinc-900 pt-16 pb-8 mt-auto overflow-hidden">
     
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[550px] h-[250px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EE600F 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          
          
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-xl bg-[#EE600F] text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-[#EE600F]/25">
                ع
              </span>
              <span className="text-2xl font-extrabold text-white">عدسة</span>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>

            
            <div className="flex items-center gap-2.5">
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-[#161514] border border-zinc-800 hover:border-[#EE600F] text-zinc-400 hover:text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-[#161514] border border-zinc-800 hover:border-[#EE600F] text-zinc-400 hover:text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="#github"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-[#161514] border border-zinc-800 hover:border-[#EE600F] text-zinc-400 hover:text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>

              <a
                href="#x"
                aria-label="X"
                className="w-9 h-9 rounded-lg bg-[#161514] border border-zinc-800 hover:border-[#EE600F] text-zinc-400 hover:text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          
          <div>
            <h4 className="flex items-center gap-2.5 text-base font-bold text-white mb-5">
              <span className="w-6 h-[2px] bg-[#EE600F] rounded-full"></span>
              استكشف
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link to="/" className="hover:text-[#EE600F] transition">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#EE600F] transition">
                  المدونة
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#EE600F] transition">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          
          <div>
            <h4 className="flex items-center gap-2.5 text-base font-bold text-white mb-5">
              <span className="w-6 h-[2px] bg-[#EE600F] rounded-full"></span>
              التصنيفات
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link to="/blog?category=إضاءة" className="hover:text-[#EE600F] transition">
                  إضاءة
                </Link>
              </li>
              <li>
                <Link to="/blog?category=بورتريه" className="hover:text-[#EE600F] transition">
                  بورتريه
                </Link>
              </li>
              <li>
                <Link to="/blog?category=مناظر طبيعية" className="hover:text-[#EE600F] transition">
                  مناظر طبيعية
                </Link>
              </li>
              <li>
                <Link to="/blog?category=تقنيات" className="hover:text-[#EE600F] transition">
                  تقنيات
                </Link>
              </li>
            </ul>
          </div>

          
          <div>
            <h4 className="flex items-center gap-2.5 text-base font-bold text-white mb-5">
              <span className="w-6 h-[2px] bg-[#EE600F] rounded-full"></span>
              ابقى على اطلاع
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full bg-[#161514] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#EE600F] transition"
              />
              <button
                type="submit"
                className="w-full bg-[#EE600F] hover:bg-[#ff7324] text-white font-bold text-sm py-3 rounded-full transition shadow-lg shadow-[#EE600F]/20 cursor-pointer"
              >
                اشترك
              </button>
            </form>
          </div>
        </div>

        
        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p className="flex items-center gap-1">
            <span>© 2026 عدسة. صنع بكل</span>
            <span className="text-[#EE600F]">🧡</span>
            <span>جميع الحقوق محفوظة.</span>
          </p>

          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-zinc-300 transition">
              سياسة الخصوصية
            </Link>
            <Link to="/about" className="hover:text-zinc-300 transition">
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>

    </>
  )
}
