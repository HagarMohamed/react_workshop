import React from 'react'
import { Link } from 'react-router';
import { Clock, Star, ArrowLeft, ChevronLeft } from 'lucide-react';

export const ArticleCard = ({ article, variant = 'horizontal' }) => {

  const articleLink = `/blog/${article.slug || article.id}`;
  const authorName = article.author?.name || article.author;
  const authorAvatar =
    article.author?.avatar ||
    'https://unsplash.com';

  
  const formattedDate = new Date(article.date).toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });


   if (variant === 'horizontal') {
  return (
    
    <article className="group grid grid-cols-1 lg:grid-cols-2 bg-[#161514] border border-zinc-800/80 hover:border-[#EE600F]/40 rounded-3xl overflow-hidden transition-all duration-300">
      {/* Right Half (50% in RTL): Cover Image */}
      <Link
        to={articleLink}
        className="relative h-64 sm:h-80 lg:h-[360px] overflow-hidden block"
      >
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top-Right Featured Pill */}
        {article.featured && (
          <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 bg-gradient-to-r from-[#EE600F] to-amber-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md">
            <Star className="w-3.5 h-3.5 fill-white" />
            <span>مميز</span>
          </span>
        )}
      </Link>

      {/* Left Half (50% in RTL): Content & Metadata */}
      <div className="p-7 sm:p-10 flex flex-col justify-between">
        <div>
          {/* Category Badge & Reading Time */}
          <div className="flex items-center gap-3 text-xs mb-4">
            <span className="px-3.5 py-1 rounded-full bg-[#2a1911] border border-[#EE600F]/30 text-[#EE600F] font-bold">
              {article.category}
            </span>
            <span className="flex items-center gap-1.5 text-zinc-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
          </div>

          {/* Article Title */}
          <Link to={articleLink}>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug mb-4 group-hover:text-[#EE600F] transition-colors duration-200">
              {article.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
        </div>

        {/* Bottom Author & Read Link Row */}
        <div className="pt-6 mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar with Orange Dot */}
            <div className="relative">
              <img
                src={authorAvatar}
                alt={authorName}
                className="w-11 h-11 rounded-full object-cover border border-zinc-700"
              />
              <span className="absolute bottom-0 left-0 w-3 h-3 rounded-full bg-[#EE600F] border-2 border-[#161514]" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">{authorName}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{formattedDate}</p>
            </div>
          </div>

          <Link
            to={articleLink}
            className="inline-flex items-center gap-2 text-[#EE600F] hover:text-[#ff7324] font-bold text-sm transition"
          >
            <span>اقرأ المقال</span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  
  )
  
}


 
  return (
    <article className="group bg-[#161514] border border-zinc-800/80 hover:border-[#EE600F]/40 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col">
      
      <Link to={articleLink} className="relative h-56 overflow-hidden block">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-zinc-950/85 backdrop-blur-sm border border-zinc-800 text-xs font-bold text-white">
          {article.category}
        </span>
      </Link>

      
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          
          <div className="flex items-center gap-2 text-xs text-zinc-400 mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>{article.readTime}</span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>

          
          <Link to={articleLink}>
            <h3 className="text-xl font-extrabold text-white leading-snug mb-3 group-hover:text-[#EE600F] transition-colors">
              {article.title}
            </h3>
          </Link>

         
          <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2 mb-6">
            {article.excerpt}
          </p>
        </div>

        
        <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={authorAvatar}
              alt={authorName}
              className="w-9 h-9 rounded-full object-cover border border-zinc-700"
            />
            <div>
              <p className="text-xs font-bold text-white">{authorName}</p>
              {/* <p className="text-[11px] text-zinc-500">{authorRole}</p> */}
            </div>
          </div>

          <Link
            to={articleLink}
            className="w-9 h-9 rounded-full bg-[#24160e] group-hover:bg-[#EE600F] text-[#EE600F] group-hover:text-white flex items-center justify-center transition-colors"
            aria-label="اقرأ المقال"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
 
