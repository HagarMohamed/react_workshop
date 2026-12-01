
import data from '../../data/article';
import { LatestArticles } from '../../component/LatestArticles/LatestArticles';
import { Newsletter } from '../../component/Newsletter/Newsletter';
import { Hero } from '../../component/Hero/Hero';
import { FeaturedArticles } from '../../component/FeaturedArticles/FeaturedArticles';
import { CategoriesSection } from '../../component/CategoriesSection/CategoriesSection';

export const Home = () => {

  const rawData = data[0];
  const categories = rawData.categories;
  const featuredArticles = rawData.posts.filter((post) => post.featured).slice(0, 3);


 const latestArticles = data[0].posts.filter((post) => !post.featured).slice(0, 3);


  return (
    <>
    <div className="bg-[#0a0a0a] text-white">
      <Hero siteName={rawData.siteInfo?.name} />
      <FeaturedArticles articles={featuredArticles} />
      <CategoriesSection categories={categories} />
      <LatestArticles articles={latestArticles} />
      <Newsletter />
    </div>
    

    
    </>
  )
}
