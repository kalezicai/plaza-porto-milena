import { useParams, Link } from 'react-router-dom';
import { SeoHead, siteUrl } from '../hooks/useSeo';
import { blogPosts } from '../data/blog';
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { useBooking } from '../App';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openBooking } = useBooking();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <main className="min-h-screen pt-28 pb-24 bg-[#FCFBF9]">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
          <h1 className="serif-heading text-4xl text-stone-900">Post Not Found</h1>
          <p className="text-stone-500 font-sans">The article you are looking for does not exist.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 text-gold-600 text-sm font-bold uppercase tracking-wider">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  const related = blogPosts.filter(p => p.category === post.category && p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <SeoHead
        title={`${post.title} | Plaza Porto Milena Blog`}
        description={post.description}
        keywords={post.keywords}
        ogImage={post.image}
        ogType="article"
        canonical={`${siteUrl}/blog/${post.slug}`}
      />

      <article className="min-h-screen pt-28 pb-24 bg-[#FCFBF9]">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-stone-500 hover:text-gold-600 text-xs font-bold uppercase tracking-wider transition-colors mb-10">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
          </Link>

          <div className="space-y-6 mb-10">
            <div className="flex items-center gap-4 text-[10px] text-stone-500 font-sans uppercase tracking-wider">
              <span className="px-3 py-1 bg-gold-50 border border-gold-100 text-gold-700 font-extrabold">{post.category}</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3 h-3" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                {post.readTime}
              </span>
            </div>

            <h1 className="serif-heading text-3xl sm:text-5xl text-stone-900 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-2 text-xs text-stone-500 font-sans">
              <User className="w-3.5 h-3.5" />
              <span>By <strong className="text-stone-700">{post.author}</strong></span>
            </div>

            <p className="text-stone-500 font-sans text-base leading-relaxed italic border-l-2 border-gold-300 pl-4">
              {post.description}
            </p>
          </div>

          <div className="aspect-[16/9] rounded-md overflow-hidden mb-12 border border-stone-200/40">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-stone max-w-none space-y-6">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-stone-700 font-sans text-base sm:text-lg leading-[1.9]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-stone-200/60 text-center space-y-4">
            <h3 className="serif-heading text-2xl text-stone-900">Experience the Story Firsthand</h3>
            <p className="text-stone-500 font-sans text-sm max-w-lg mx-auto">
              Book a table at Plaza Porto Milena and taste the dishes that inspired this story.
            </p>
            <button onClick={openBooking} className="inline-flex items-center gap-2 bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-3.5 rounded-sm text-xs font-bold tracking-[0.15em] uppercase transition-all duration-500 cursor-pointer">
              Reserve Your Table <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {related.length > 0 && (
            <div className="mt-20">
              <h3 className="serif-heading text-2xl text-stone-900 mb-8 text-center">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map(r => (
                  <Link
                    key={r.slug}
                    to={`/blog/${r.slug}`}
                    className="group bg-white rounded-md overflow-hidden border border-stone-200/60 hover:border-gold-300/60 shadow-sm hover:shadow-lg transition-all duration-500"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-stone-100">
                      <img src={r.image} alt={r.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                    </div>
                    <div className="p-4 space-y-2">
                      <span className="text-[9px] uppercase tracking-wider text-gold-600 font-extrabold">{r.category}</span>
                      <h4 className="serif-heading text-sm font-bold text-stone-900 group-hover:text-gold-600 transition-colors leading-snug">{r.title}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
