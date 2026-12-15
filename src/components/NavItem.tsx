import React from 'react';

export function NavItem({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`min-w-[64px] min-h-[48px] flex flex-col items-center justify-center gap-1 transition-all ${
        active ? 'text-cobalt-500' : 'text-gray-700 dark:text-slate-500 hover:text-ink dark:hover:text-slate-300'
      }`}
    >
      <div className="transition-transform active:scale-90">{icon}</div>
      <span className={`text-[11px] font-medium ${active ? 'opacity-100' : 'opacity-80'}`}>
        {label}
      </span>
    </button>
  );
}
