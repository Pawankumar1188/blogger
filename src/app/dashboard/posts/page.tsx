import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import DeleteButton from '@/components/DeleteButton';
import { FileText } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getUserPosts(userId: string) {
  await connectDB();
  const posts = await Post.find({ author: userId }).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(posts));
}

export default async function MyPostsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const posts = await getUserPosts((session.user as any).id);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Posts</h1>
          <p className="text-gray-400 mt-1">Manage all your published articles and drafts.</p>
        </div>
        <Link 
          href="/dashboard/create" 
          className="px-6 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all"
        >
          Create Post
        </Link>
      </div>

      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        {posts.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No posts found</h3>
            <p className="text-gray-400 mb-6 max-w-sm">You haven't authored any content. Write your first blog post to get started!</p>
            <Link 
              href="/dashboard/create" 
              className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-all"
            >
              Start Writing
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {posts.map((post: any) => (
              <div key={post._id.toString()} className="p-6 flex flex-col lg:flex-row justify-between lg:items-center gap-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-gray-100 mb-1 truncate">{post.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span>{new Date(post.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    <span>•</span>
                    <span className={post.isPublished ? "text-emerald-400/90 font-medium bg-emerald-400/10 px-2.5 py-0.5 rounded-full text-xs" : "text-amber-400/90 font-medium bg-amber-400/10 px-2.5 py-0.5 rounded-full text-xs"}>
                      {post.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mt-4 lg:mt-0 shrink-0">
                  <Link 
                    href={`/posts/${post.slug}`} 
                    className="px-4 py-2 rounded-lg border border-white/10 text-sm font-medium hover:bg-white/5 transition-colors"
                  >
                    View
                  </Link>
                  <Link 
                    href={`/dashboard/edit/${post._id}`} 
                    className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
                  >
                    Edit
                  </Link>
                  <DeleteButton id={post._id.toString()} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
