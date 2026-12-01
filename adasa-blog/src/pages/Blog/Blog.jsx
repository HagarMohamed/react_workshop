import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Search, LayoutGrid, List, BookOpen } from 'lucide-react';
import { ArticleCard } from '../../component/ArticleCard/ArticleCard';
import { Pagination } from '../../component/Pagination/Pagination';
import data from '../../data/article';

const rawData = Array.isArray(data[0]) ? data[0] : data[0] || {};
const posts = rawData.posts || rawData.articles || [];
const categories = rawData.categories || [];
const POSTS_PER_PAGE = 3;

export const Blog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'الكل';

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);

  const query = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === 'الكل' || post.category === activeCategory;

    const matchesSearch =
      !query ||
      post.title?.toLowerCase().includes(query) ||
      post.excerpt?.toLowerCase().includes(query) ||
      post.category?.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const startIndex = (safePage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const handleCategoryClick = (categoryName) => {
    setCurrentPage(1);
    if (categoryName === 'الكل') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryName });
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
     
      <section className="relative overflow-hidden bg-[#0a0a0a] pt-20 pb-16 px-6 sm:px-10 lg:px-16 border-b border-zinc-900">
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
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[320px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #EE600F 0%, transparent 70%)' }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1a130e] border border-[#EE600F]/30 text-xs font-bold text-[#EE600F] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EE600F]" />
            <BookOpen className="w-3.5 h-3.5" />
            <span>مدونتنا</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4">
            استكشف <span className="text-[#EE600F]">مقالاتنا</span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      
      <section className="bg-[#0e0d0c] border-b border-zinc-900 py-5 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative w-full lg:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="ابحث في المقالات..."
              className="w-full bg-[#141414] border border-zinc-800/90 rounded-xl pr-4 pl-10 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#EE600F] transition"
            />
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleCategoryClick('الكل')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'الكل'
                  ? 'bg-[#EE600F] text-white shadow-md shadow-[#EE600F]/20'
                  : 'bg-[#141414] border border-zinc-800/90 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              جميع المقالات
            </button>

            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => handleCategoryClick(cat.name)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeCategory === cat.name
                    ? 'bg-[#EE600F] text-white shadow-md shadow-[#EE600F]/20'
                    : 'bg-[#141414] border border-zinc-800/90 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      
      <section className="max-w-7xl mx-auto pt-10 pb-24 px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-zinc-400">
            عرض <strong className="text-white font-extrabold">{filteredPosts.length}</strong> مقالات
          </p>

          <div className="inline-flex items-center bg-[#141414] border border-zinc-800 rounded-xl p-1 gap-1">
            <button
              onClick={() => setViewMode('grid')}
              aria-label="عرض شبكي"
              className={`p-2 rounded-lg transition cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#EE600F] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <button
              onClick={() => setViewMode('list')}
              aria-label="عرض قائمة"
              className={`p-2 rounded-lg transition cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#EE600F] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {paginatedPosts.length > 0 ? (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {paginatedPosts.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="vertical" />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {paginatedPosts.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" />
                ))}
              </div>
            )}

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <div className="text-center py-20 bg-[#141414] border border-zinc-800/80 rounded-3xl">
            <p className="text-lg font-bold text-white mb-2">لا توجد مقالات مطابقة</p>
            <p className="text-sm text-zinc-400 mb-6">
              جرب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSearchParams({});
                setCurrentPage(1);
              }}
              className="bg-[#EE600F] hover:bg-[#ff7324] text-white font-bold text-sm px-6 py-2.5 rounded-xl transition cursor-pointer"
            >
              عرض جميع المقالات
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
