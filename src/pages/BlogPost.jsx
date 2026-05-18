import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import DOMPurify from 'dompurify';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/posts/${slug}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setPost(data);
        setIsLoading(false);
      });
  }, [slug]);

  if (isLoading) {
    return (
      <div className="pt-40 pb-24 min-h-screen flex items-center justify-center">
        <div className="animate-pulse bg-zinc-200 w-12 h-12 rounded-full"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h1 className="font-serif text-3xl mb-8">Article Not Found</h1>
        <Link to="/blog" className="text-sm tracking-widest uppercase border-b border-zinc-950 pb-1">Back to Journal</Link>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-24 bg-white">
      <SEO 
        title={post.title} 
        description={post.excerpt}
        ogImage={post.image}
        ogType="article"
      />
      
      <div className="max-w-3xl mx-auto px-6">
        <Breadcrumbs />
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[10px] tracking-widest uppercase font-bold text-[#7b9380]">{post.category}</span>
            <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
            <span className="text-[10px] tracking-widest uppercase text-zinc-400">{post.date}</span>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl text-zinc-950 leading-tight mb-8">
            {post.title}
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="aspect-video bg-zinc-100 rounded-sm overflow-hidden mb-16"
        >
          <img src={post.image} alt={post.title} loading="lazy" className="w-full h-full object-cover" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose prose-zinc lg:prose-xl mx-auto text-zinc-600 font-light leading-relaxed space-y-6"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
        />

        <div className="mt-20 pt-10 border-t border-zinc-100 flex flex-col items-center">
          <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-400 mb-6 font-bold">Share the Knowledge</p>
          <div className="flex gap-8">
            <button className="text-[10px] tracking-widest uppercase font-bold hover:text-zinc-500 transition-colors">Twitter</button>
            <button className="text-[10px] tracking-widest uppercase font-bold hover:text-zinc-500 transition-colors">Facebook</button>
            <button className="text-[10px] tracking-widest uppercase font-bold hover:text-zinc-500 transition-colors">Copy Link</button>
          </div>
        </div>
      </div>
    </article>
  );
}
