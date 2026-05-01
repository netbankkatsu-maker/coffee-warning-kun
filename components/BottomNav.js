'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  { href: '/',          icon: '☕', label: 'ホーム' },
  { href: '/history',   icon: '📋', label: '履歴' },
  { href: '/settings',  icon: '⚙️',  label: '設定' },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-gray-100 safe-area-bottom">
      <div className="flex max-w-md mx-auto">
        {NAV.map(n => {
          const active = pathname === n.href;
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`flex-1 flex flex-col items-center py-2.5 gap-0.5 text-xs transition-colors ${
                active ? 'text-coffee-600' : 'text-gray-400'
              }`}
            >
              <span className="text-xl leading-none">{n.icon}</span>
              <span className={active ? 'font-semibold' : ''}>{n.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
