'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SendIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CreatePost() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const loadingToast = toast.loading('Publishing...');

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });

      if (res.ok) {
        toast.success('Post published successfully!', { id: loadingToast });
        router.push('/dashboard/posts');
        router.refresh();
      } else {
        const data = await res.json();
        toast.error(data.message || 'Error creating post', { id: loadingToast });
      }
    } catch (err) {
      toast.error('Internal server error', { id: loadingToast });
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create New Post</h1>
        <p className="text-gray-400 mt-2">Write fully featured Markdown supported articles.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8">
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Article Title</label>
          <input
            type="text"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-lg"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={200}
            placeholder="A catchy title..."
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300 flex justify-between">
            <span>Content</span>
            <span className="text-gray-500 font-normal">Markdown Supported</span>
          </label>
          <textarea
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-mono text-sm leading-relaxed min-h-[400px] resize-y"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            maxLength={10000}
            placeholder="# Introduction&#10;&#10;Write your post content here..."
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-white/5">
          <button 
            type="submit" 
            disabled={loading} 
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.2)] disabled:opacity-50"
          >
            {loading ? 'Publishing...' : (
              <>
                <SendIcon className="w-4 h-4" />
                Publish Post
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
