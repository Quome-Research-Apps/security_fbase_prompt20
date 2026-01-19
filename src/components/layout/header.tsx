'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';

const pathToTitle: { [key: string]: string } = {
  '/dashboard': 'Dashboard',
  '/audit': 'Degree Audit',
  '/planner': 'Course Planner',
};

export default function Header() {
  const pathname = usePathname();
  const title = pathToTitle[pathname] || 'Academic Compass';

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Toggle notifications</span>
        </Button>
      </div>
    </header>
  );
}
