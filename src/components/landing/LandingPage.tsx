'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ShieldCheck, 
  PenBox, 
  FileText, 
  LayoutDashboard, 
  Search, 
  Smartphone,
  ChevronRight,
  Clock
} from 'lucide-react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const STAGGER = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function LandingPage({ posts }: { posts: any[] }) {
  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={STAGGER} className="space-y-8">
            <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Bloger v2.0 is Live
            </motion.div>
            
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
              Share Your Ideas <br className="hidden md:block"/> With The <span className="gradient-text">World</span>
            </motion.h1>
            
            <motion.p variants={FADE_UP} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              Write, publish, and manage blogs with a modern, powerful platform designed for creators, developers, and thinkers.
            </motion.p>
            
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link href="/signup" className="w-full sm:w-auto px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 group">
                Start Writing 
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#blogs" className="w-full sm:w-auto px-8 py-3 rounded-full border border-white/10 glass text-white font-semibold hover:bg-white/5 transition-colors text-center">
                Explore Blogs
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section id="features" className="py-24 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need to write</h2>
            <p className="text-gray-400 max-w-xl mx-auto">From secure authentication to ultra-fast rendering, we handle the heavy lifting so you can focus on building your audience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: 'Secure Auth', desc: 'Bank-grade security and standard credentials to keep your identity safe.' },
              { icon: PenBox, title: 'Create & Publish', desc: 'Seamlessly draft and publish articles with our intuitive interface.' },
              { icon: FileText, title: 'Markdown Support', desc: 'Full GitHub-flavored markdown support out of the box.' },
              { icon: LayoutDashboard, title: 'Personal Dashboard', desc: 'Manage your posts, track analytics, and adjust settings.' },
              { icon: Search, title: 'Fast Search', desc: 'Lightning-fast article discovery sorted intelligently.' },
              { icon: Smartphone, title: 'Responsive Design', desc: 'Looks gorgeous on everything from mobile devices to 4K monitors.' }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all group hover:-translate-y-1 premium-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STATISTICS SECTION */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
            {[
              { number: '1,000+', label: 'Articles Published' },
              { number: '500+', label: 'Active Writers' },
              { number: '50K+', label: 'Monthly Readers' },
              { number: '99.9%', label: 'Uptime SLA' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center px-4"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LATEST BLOGS SECTION */}
      <section id="blogs" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Latest Insights</h2>
            <p className="text-gray-400">Discover what our community is talking about.</p>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20 glass rounded-2xl border border-dashed border-white/10">
            <h3 className="text-xl font-medium text-gray-300">No posts just yet.</h3>
            <p className="text-gray-500 mt-2">Become the first writer to publish here!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any, i: number) => {
              const readTime = Math.ceil((post.content?.length || 0) / 1000) || 1;
              return (
                <Link href={`/posts/${post.slug}`} key={post._id.toString()}>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-[#121217] rounded-2xl border border-white/5 overflow-hidden hover:-translate-y-2 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:border-white/10 flex flex-col h-[380px]"
                  >
                    <div className="h-48 w-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 relative" />
                    
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white shadow-inner">
                          {post.authorName?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <span className="text-xs text-gray-400 font-medium">{post.authorName || 'Unknown'}</span>
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-400 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-sm text-gray-400 line-clamp-2 mb-4 flex-1">
                        {post.content.substring(0, 120)}...
                      </p>
                      
                      <div className="flex items-center text-xs text-gray-500 gap-4 mt-auto pt-4 border-t border-white/5">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {readTime} min read
                        </div>
                        <div>•</div>
                        <div>{new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-500/10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to share your voice?</h2>
          <p className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto">Join hundreds of writers who have already discovered the best platform to share their ideas.</p>
          <Link href="/signup" className="inline-block px-8 py-4 rounded-full bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-all hover:scale-105 shadow-[0_0_20px_rgba(99,102,241,0.5)]">
            Create Your Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
