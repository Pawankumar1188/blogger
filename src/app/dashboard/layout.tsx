'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Settings, PlusCircle, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Posts', href: '/dashboard/posts', icon: FileText },
    { name: 'Analytics', href: '#', icon: BarChart3 },
    { name: 'Settings', href: '#', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8 min-h-[calc(100vh-200px)]">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="glass rounded-2xl border border-white/5 p-4 sticky top-24">
          <Link href="/dashboard/create" className="w-full bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl py-3 px-4 flex items-center justify-center gap-2 font-medium transition-colors mb-6">
            <PlusCircle className="w-5 h-5" />
            New Post
          </Link>
          
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-white/10 text-white" 
                      : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-indigo-400" : "text-gray-500")} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  );
}
