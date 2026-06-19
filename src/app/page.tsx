export const dynamic = 'force-dynamic';

import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import LandingPage from '@/components/landing/LandingPage';

async function getPosts() {
  await connectDB();
  const posts = await Post.find({ isPublished: { $ne: false } }).sort({ createdAt: -1 }).limit(6).lean();
  return JSON.parse(JSON.stringify(posts));
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <LandingPage posts={posts} />
  );
}
