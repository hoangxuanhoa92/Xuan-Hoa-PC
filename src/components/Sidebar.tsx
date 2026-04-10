import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Monitor, MemoryStick, Database, CircuitBoard, Layout } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CATEGORIES } from '@/src/constants';

const iconMap: Record<string, any> = {
  Cpu,
  Monitor,
  MemoryStick,
  Database,
  CircuitBoard,
  Layout
};

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed top-20 left-0 bottom-0 w-64 bg-surface-lowest border-r border-on-surface/5 hidden xl:flex flex-col py-8">
      <div className="px-6 mb-8">
        <h3 className="font-headline font-medium text-[10px] uppercase tracking-[0.2em] text-primary mb-1">
          LINH KIỆN
        </h3>
        <p className="text-[10px] text-on-surface/40 uppercase tracking-wider">
          Dòng máy lắp ráp cao cấp
        </p>
      </div>

      <nav className="flex-1">
        {CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon];
          return (
            <Link
              key={cat.name}
              to={cat.path}
              className={cn(
                "flex items-center gap-4 px-6 py-3 text-[11px] font-headline font-semibold uppercase tracking-widest transition-all hover:bg-surface-high hover:text-primary",
                location.pathname === cat.path ? "text-primary bg-surface-high border-r-4 border-primary" : "text-on-surface/60"
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
