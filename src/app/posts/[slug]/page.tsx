import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';

export const dynamic = 'force-dynamic';

async function getPost(slug: string) {
  await connectDB();
  const post = await Post.findOne({ slug }).lean();
  if (!post) return null;
  return JSON.parse(JSON.stringify(post));
}

export default async function PostDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="card" style={{ maxWidth: '800px', margin: '0 auto', border: 'none', background: 'transparent' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>{post.title}</h1>
      <div className="card-meta mb-8" style={{ fontSize: '1rem' }}>
        By <strong>{post.authorName || 'Unknown'}</strong> • {new Date(post.createdAt).toLocaleDateString()}
      </div>
      
      <div className="markdown-body">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
