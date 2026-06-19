'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { SaveIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/posts/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
        setInitialLoading(false);
      })
      .catch(() => {
        toast.error('Failed to load post');
        setInitialLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const loadingToast = toast.loading('Saving changes...');

    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });

      if (res.ok) {
        toast.success('Post updated successfully!', { id: loadingToast });
        router.push('/dashboard/posts');
        router.refresh();
      } else {
        const data = await res.json();
        toast.error(data.message || 'Error updating post', { id: loadingToast });
      }
    } catch (err) {
      toast.error('Internal server error', { id: loadingToast });
    }
    setLoading(false);
  };

  if (initialLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-6">
        <div className="h-10 w-48 bg-white/10 animate-pulse rounded-xl" />
        <div className="w-full min-h-[500px] border border-white/5 bg-white/[0.02] rounded-2xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Post</h1>
        <p className="text-gray-400 mt-2">Modify your existing article configurations.</p>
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
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-white/5">
          <button 
            type="submit" 
            disabled={loading} 
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.2)] disabled:opacity-50"
          >
            {loading ? 'Saving...' : (
              <>
                <SaveIcon className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
