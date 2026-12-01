import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { ArticleCard } from '../ArticleCard/ArticleCard';

export  const LatestArticles = ({ articles = [] }) => {
  return (
    <section className="w-full bg-[#0a0a0a] pt-24 pb-20 px-6 sm:px-10 lg:px-16 border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto">
        
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1a130e] border border-[#EE600F]/30 text-xs font-bold text-[#EE600F] mb-4">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EE600F]/50" />
                <span className="w-2 h-2 rounded-full bg-[#EE600F]" />
              </span>
              <span>الأحدث</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              أحدث المقالات
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2">
              محتوى جديد طازج من المطبعة
            </p>
          </div>

          <Link
            to="/blog"
            className="self-start sm:self-auto inline-flex items-center gap-2 text-[#EE600F] hover:text-[#ff7324] font-bold text-sm transition group"
          >
            <span>عرض جميع المقالات</span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} variant="vertical" />
          ))}
        </div>

      </div>
    </section>
  );
}
