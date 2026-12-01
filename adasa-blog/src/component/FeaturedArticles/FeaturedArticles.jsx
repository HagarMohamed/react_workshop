import { Link } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import { ArticleCard } from '../ArticleCard/ArticleCard';

export const FeaturedArticles = ({ articles = [] }) => {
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
              <span>مميز</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              مقالات مختارة
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2">
              محتوى منتقى لبدء رحلة تعلمك
            </p>
          </div>

          <Link
            to="/blog"
            className="self-start sm:self-auto inline-flex items-center gap-2 bg-[#EE600F] hover:bg-[#ff7324] text-white font-bold text-sm px-6 py-3 rounded-xl transition shadow-lg shadow-[#EE600F]/20"
          >
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} variant="horizontal" />
          ))}
        </div>
      </div>
    </section>
  );
}
