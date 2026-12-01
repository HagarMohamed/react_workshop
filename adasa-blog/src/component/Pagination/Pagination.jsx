import { ChevronRight, ChevronLeft } from 'lucide-react';

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  const handlePageClick = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  return (
    <div className="mt-16 flex flex-col items-center justify-center">
      
      <div className="flex items-center gap-2">
        
        <button
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="الصفحة السابقة"
          className={`w-10 h-10 rounded-xl border flex items-center justify-center transition ${
            currentPage === 1
              ? 'bg-[#121110] border-zinc-800/50 text-zinc-600 cursor-not-allowed'
              : 'bg-[#161514] border-zinc-800/90 text-zinc-300 hover:border-[#EE600F]/50 hover:text-white cursor-pointer'
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

       
        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              onClick={() => handlePageClick(page)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-10 h-10 rounded-xl text-sm font-bold transition cursor-pointer ${
                isActive
                  ? 'bg-[#EE600F] text-white shadow-lg shadow-[#EE600F]/25'
                  : 'bg-[#161514] border border-zinc-800/90 text-zinc-400 hover:border-zinc-700 hover:text-white'
              }`}
            >
              {page}
            </button>
          );
        })}

        
        <button
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="الصفحة التالية"
          className={`w-10 h-10 rounded-xl border flex items-center justify-center transition ${
            currentPage === totalPages
              ? 'bg-[#121110] border-zinc-800/50 text-zinc-600 cursor-not-allowed'
              : 'bg-[#161514] border-zinc-800/90 text-zinc-300 hover:border-[#EE600F]/50 hover:text-white cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      
      <p className="text-xs text-zinc-500 mt-4 font-medium">
        صفحة {currentPage} من {totalPages}
      </p>
    </div>
  );
}
