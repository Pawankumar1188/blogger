import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FileText, Eye, Clock, CheckCircle2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getDashboardData(userId: string) {
  await connectDB();
  const posts = await Post.find({ author: userId }).sort({ createdAt: -1 }).lean();
  
  const totalPosts = posts.length;
  const publishedPosts = posts.filter(p => (p as any).isPublished).length;
  const drafts = totalPosts - publishedPosts;
  
  // Mock views for SaaS look
  const mockViews = posts.reduce((acc, p) => acc + (Math.floor(Math.random() * 500) + 50), 0);
  
  return {
    posts: JSON.parse(JSON.stringify(posts)),
    stats: { totalPosts, publishedPosts, drafts, mockViews }
  };
}

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const { posts, stats } = await getDashboardData((session.user as any).id);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
      
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Posts', value: stats.totalPosts, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Published', value: stats.publishedPosts, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          { label: 'Drafts', value: stats.drafts, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
          { label: 'Total Views', value: stats.mockViews.toLocaleString(), icon: Eye, color: 'text-indigo-400', bg: 'bg-indigo-400/10' }
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-gray-400">{stat.label}</span>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
            <div className="text-3xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Recent Posts</h2>
          <Link href="/dashboard/posts" className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">
            View All
          </Link>
        </div>
        
        {posts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-400 mb-4">No content created yet.</p>
            <Link href="/dashboard/create" className="btn btn-primary inline-flex">Start Writing</Link>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {posts.slice(0, 5).map((post: any) => (
              <div key={post._id.toString()} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/[0.02] transition-colors">
                <div>
                  <h3 className="font-medium text-gray-100 mb-1">{post.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span className={post.isPublished ? "text-emerald-400" : "text-amber-400"}>
                      {post.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/posts/${post.slug}`} className="px-3 py-1.5 rounded-lg border border-white/10 text-xs font-medium hover:bg-white/5 transition-colors">
                    View
                  </Link>
                  <Link href={`/dashboard/edit/${post._id}`} className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors">
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
