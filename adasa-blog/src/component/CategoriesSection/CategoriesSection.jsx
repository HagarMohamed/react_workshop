import { Link } from 'react-router';
import { Sun, User, Mountain, SlidersHorizontal, Settings } from 'lucide-react';

const CATEGORY_ICONS = {
  'إضاءة': <Sun className="w-5 h-5 text-[#EE600F]" />,
  'بورتريه': <User className="w-5 h-5 text-[#EE600F] fill-[#EE600F]" />,
  'مناظر طبيعية': <Mountain className="w-5 h-5 text-[#EE600F] fill-[#EE600F]" />,
  'تقنيات': <SlidersHorizontal className="w-5 h-5 text-[#EE600F]" />,
  'معدات': <Settings className="w-5 h-5 text-[#EE600F]" />,
};

export const CategoriesSection = ({ categories = [] }) => {
  return (
    <section className="w-full bg-[#0e0d0c] pt-24 pb-20 px-6 sm:px-10 lg:px-16 border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1a130e] border border-[#EE600F]/30 text-xs font-bold text-[#EE600F] mb-5">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EE600F]/50" />
              <span className="w-2 h-2 rounded-full bg-[#EE600F]" />
            </span>
            <span>التصنيفات</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            استكشف حسب الموضوع
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-3">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/blog?category=${encodeURIComponent(cat.name)}`}
              className="group bg-[#161514] hover:bg-[#1c1a18] border border-zinc-800/80 hover:border-[#EE600F]/50 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col items-start text-right"
            >
              <div className="w-12 h-12 rounded-xl bg-[#24160e] border border-[#EE600F]/25 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                {CATEGORY_ICONS[cat.name] || (
                  <Settings className="w-5 h-5 text-[#EE600F]" />
                )}
              </div>

              <h3 className="text-lg font-extrabold text-white group-hover:text-[#EE600F] transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-zinc-500 mt-1.5 font-medium">
                {cat.count} مقالة
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
