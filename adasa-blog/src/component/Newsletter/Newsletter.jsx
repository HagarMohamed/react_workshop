import { useState } from 'react';
import { Mail } from 'lucide-react';

export  const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert(`شكراً لاشتراكك في نشرة عدسة: ${email}`);
    setEmail('');
  };

  return (
    <section className="relative w-full bg-[#0a0a0a] pt-16 pb-24 px-6 sm:px-10 lg:px-16 overflow-hidden">
      
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EE600F 0%, transparent 70%)' }}
      />

      <div className="relative max-w-4xl mx-auto bg-[#141414] border border-zinc-800/90 rounded-3xl p-8 sm:p-14 text-center shadow-2xl">
        
        <div className="w-14 h-14 rounded-2xl bg-[#EE600F] text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#EE600F]/30">
          <Mail className="w-7 h-7" />
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
          اشترك في <span className="text-[#EE600F]">نشرتنا الإخبارية</span>
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
          احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
        </p>

        
        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="أدخل بريدك الإلكتروني"
            className="flex-1 bg-[#0c0c0c] border border-zinc-800 rounded-xl px-5 py-3.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#EE600F] transition"
          />
          <button
            type="submit"
            className="bg-[#EE600F] hover:bg-[#ff7324] text-white font-bold px-8 py-3.5 rounded-xl text-sm transition shadow-lg shadow-[#EE600F]/25 cursor-pointer"
          >
            اشترك الآن
          </button>
        </form>

        
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-500">
          <div className="flex -space-x-2 space-x-reverse">
            <img
              src="https://unsplash.com"
              alt=""
              className="w-7 h-7 rounded-full object-cover border-2 border-[#141414]"
            />
            <img
              src="https://unsplash.com"
              alt=""
              className="w-7 h-7 rounded-full object-cover border-2 border-[#141414]"
            />
            <img
              src="https://unsplash.com"
              alt=""
              className="w-7 h-7 rounded-full object-cover border-2 border-[#141414]"
            />
          </div>
          <span>
            انضم لـ <strong className="text-zinc-300">+10,000</strong> مصور
          </span>
          <span>•</span>
          <span>بدون إزعاج</span>
          <span>•</span>
          <span>إلغاء الاشتراك في أي وقت</span>
        </div>
      </div>
    </section>
  );
}
