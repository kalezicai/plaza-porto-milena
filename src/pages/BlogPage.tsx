import { SeoHead, siteUrl, breadcrumbSchema } from '../hooks/useSeo';
import { blogPosts } from '../data/blog';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import OptimizedImage from '../components/ui/OptimizedImage';

export default function BlogPage() {
  const categories = [...new Set(blogPosts.map(p => p.category))];

  return (
    <>
      <SeoHead
        title="Plaza Porto Milena Blog | Dining Guides & Culinary Stories | Ulcinj"
        description="Discover the stories behind Plaza Porto Milena's cuisine. Explore dining guides, signature dish features, private dining inspiration, and the best of Ulcinj's food scene."
        keywords="Plaza Porto Milena blog, Ulcinj restaurant blog, best steak Ulcinj blog, fine dining Montenegro blog, Porto Milena culinary stories"
        canonical={`${siteUrl}/blog`}
        jsonLd={breadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Blog', url: `${siteUrl}/blog` },
        ])}
      />

      <main className="min-h-screen pt-28 pb-24 bg-[#FCFBF9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">
              Journal
            </div>
            <h1 className="serif-heading text-5xl sm:text-6xl text-stone-900">
              Stories & <span className="serif-italic text-gold-500">Guides</span>
            </h1>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">
              Culinary stories, dining guides, and insider glimpses into the Plaza Porto Milena experience.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map(cat => (
              <span key={cat} className="px-4 py-2 bg-stone-100 border border-stone-200 text-stone-700 text-sm font-bold uppercase tracking-wider rounded-sm">
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map(post => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-md overflow-hidden border border-stone-200/60 hover:border-gold-300/60 shadow-sm hover:shadow-lg transition-all duration-500"
              >
                <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                  <OptimizedImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4 text-[12px] text-stone-500 font-sans uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-gold-600 font-extrabold">
                      {post.category}
                    </span>
                    <h2 className="serif-heading text-xl font-bold text-stone-900 mt-1 group-hover:text-gold-600 transition-colors leading-snug">
                      {post.title}
                    </h2>
                  </div>

                  <p className="text-stone-500 font-sans text-base leading-relaxed line-clamp-2">
                    {post.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-gold-600 text-[12px] font-bold uppercase tracking-wider pt-1 group-hover:gap-2.5 transition-all">
                    Read More <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
