import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { usePostsStore } from '../store/usePostsStore';
import SEO from '../components/SEO';
import { ArrowRight, Search, X } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import Skeleton from '../components/Skeleton';

const BlogSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="w-full aspect-video bg-zinc-100" />
    <div className="space-y-4">
      <Skeleton className="h-4 w-1/4 bg-zinc-100" />
      <Skeleton className="h-8 w-full bg-zinc-100" />
      <Skeleton className="h-20 w-full bg-zinc-100" />
    </div>
  </div>
);

export default function Blog() {
  const { posts: blogPosts, isLoading: isPostsLoading } = usePostsStore();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    if (!isPostsLoading) {
      const timer = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isPostsLoading]);

  const filteredPosts = useMemo(() => {
    let result = [...blogPosts];

    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (activeFilter !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());
    }

    return result;
  }, [blogPosts, searchQuery, activeFilter]);

  const categories = ['all', 'Rituals', 'Science', 'Grooming', 'Ambassador', 'Recovery'];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO 
        title="The Touchline Journal" 
        description="Insights, grooming tips, and stories from the Clubhouse. Designed for the modern rugby gentleman."
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <header className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-gold text-[10px] tracking-[0.5em] uppercase font-bold mb-4 block"
          >
            The Touchline Journal
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl text-brand-black mb-6"
          >
            Clubhouse <span className="italic">Stories</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 max-w-2xl mx-auto font-light leading-relaxed text-lg"
          >
            Insights into the rugby lifestyle, the science of apothecary, and rituals of the Third Half.
          </motion.p>
        </header>

        {/* Search & Filter Bar */}
        <div className="mb-16 border-t border-b border-zinc-100 py-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input 
              type="text" 
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-100 pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-all rounded-sm"
              aria-label="Search articles"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-brand-black"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <nav className="flex items-center gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar" aria-label="Blog categories">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
                className={`text-[10px] uppercase tracking-widest font-bold transition-colors whitespace-nowrap ${activeFilter === cat ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-zinc-400 hover:text-brand-black'}`}
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {[...Array(3)].map((_, i) => (
              <BlogSkeleton key={i} />
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl text-zinc-400 mb-4">No stories match your search.</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}
              className="text-[10px] uppercase tracking-widest font-bold border-b border-brand-black pb-1 hover:text-brand-gold transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {filteredPosts.map((post, index) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.1, 0.5) }}
                className="group"
              >
                <Link to={`/blog/${post.slug}`} className="block overflow-hidden rounded-sm mb-6 bg-zinc-50 aspect-video relative border border-zinc-100">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80"
                  />
                  <div className="absolute inset-0 bg-brand-green-deep/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </Link>
                
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[10px] tracking-widest uppercase font-bold text-brand-gold">{post.category}</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-200"></span>
                  <span className="text-[10px] tracking-widest uppercase text-zinc-400">{post.date}</span>
                </div>

                <h2 className="font-serif text-2xl text-brand-black mb-4 group-hover:text-brand-gold transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                
                <p className="text-zinc-500 text-sm font-light leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                <Link 
                  to={`/blog/${post.slug}`} 
                  className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-bold text-brand-black group/link hover:text-brand-gold transition-colors"
                >
                  Read Article <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
