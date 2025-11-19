"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BarChart3, Receipt, Settings, Menu } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: BarChart3 },
  { href: "/transactions", label: "Transactions", icon: Receipt },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`border-r bg-white transition-all duration-200 ${
        collapsed ? "w-16" : "w-64"
      } flex flex-col`}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <Link href="/dashboard" className="font-semibold" aria-label="Finora Home">
          {collapsed ? "F" : "Finora"}
        </Link>
        <button
          aria-label="Toggle sidebar"
          className="rounded p-2 hover:bg-neutral-100"
          onClick={() => setCollapsed((v) => !v)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 p-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-[color:var(--accent)]/40 text-neutral-900"
                  : "hover:bg-neutral-100 text-neutral-700"
              }`}
            >
              <Icon className="h-4 w-4" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 text-xs text-neutral-500">{!collapsed && "v1.0.0"}</div>
    </aside>
  );
}
