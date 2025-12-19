'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/ui.store';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { LayoutDashboard, User, Settings } from 'lucide-react';

const navItems = [
  {
    title: '대시보드',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: '프로필',
    href: '/profile',
    icon: User,
  },
  {
    title: '설정',
    href: '/settings',
    icon: Settings,
  },
];

function SidebarContent() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2 p-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <Icon className="h-5 w-5" />
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const { isSidebarOpen, setSidebarOpen } = useUIStore();

  return (
    <>
      {/* 데스크톱 사이드바 */}
      <aside className="hidden w-64 border-r md:block">
        <SidebarContent />
      </aside>

      {/* 모바일 사이드바 */}
      <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <div className="py-4">
            <h2 className="px-7 text-lg font-semibold">메뉴</h2>
          </div>
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
}
