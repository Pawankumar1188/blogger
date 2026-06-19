'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { motion } from 'framer-motion';
import { PenTool, LayoutDashboard, LogOut } from 'lucide-react';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 glass border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold tracking-tighter gradient-text">
            Bloger.
          </Link>

          <nav className="hidden md:flex gap-8 items-center font-medium text-sm text-gray-300">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="/#blogs" className="hover:text-white transition-colors">Blogs</Link>
          </nav>

          <div className="flex items-center gap-4">
            {status === 'loading' ? (
              <div className="h-9 w-24 bg-white/10 animate-pulse rounded-full" />
            ) : session ? (
              <>
                <Link href="/dashboard" className="hidden sm:flex px-4 py-2 text-sm font-medium rounded-full bg-white/5 hover:bg-white/10 transition-colors items-center gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 text-sm font-medium rounded-full text-red-400 bg-red-400/10 hover:bg-red-400/20 transition-colors items-center gap-2 flex"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 text-sm font-medium hover:text-white transition-colors">
                  Log in
                </Link>
                <Link href="/signup" className="px-5 py-2 text-sm font-medium rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                  Start Writing
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
}
