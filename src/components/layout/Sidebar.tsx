"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid, Workflow, BarChart2, Settings, User,
  ChevronDown, Clock, Zap, Mail,
  Calendar, FileText, Hash, Box
} from 'lucide-react';
import styles from './Sidebar.module.css';

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoArea}>WIQ</div>

      <nav className={styles.nav}>
        <NavItem href="/dashboard" icon={<LayoutGrid size={18} />} label="Dashboard" pathname={pathname} />
        <NavItem href="/workflows" icon={<Workflow size={18} />} label="Workflows" pathname={pathname} />
        <NavItem href="/runs" icon={<BarChart2 size={18} />} label="Analytics" pathname={pathname} />
        <NavItem href="/settings" icon={<Settings size={18} />} label="Settings" pathname={pathname} />
        <NavItem href="/settings" icon={<User size={18} />} label="Profile" pathname={pathname} />
      </nav>

      <div className={styles.toolboxHeader}>TOOLBOX</div>

      {/* Triggers Group */}
      <div className={styles.toolboxGroup}>
        <div className={styles.toolboxGroupTitle}>
          <span>Triggers</span>
          <ChevronDown size={14} className="text-zinc-500" />
        </div>
        <div className={styles.toolboxList}>
          <div className={styles.toolboxItem}>
            <div className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded text-zinc-400">
              <Clock size={12} />
            </div>
            Schedule
          </div>
          <div className={styles.toolboxItem}>
            <div className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded text-zinc-400">
              <Zap size={12} />
            </div>
            Webhook
          </div>
          <div className={styles.toolboxItem}>
            <div className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded text-zinc-400">
              <Mail size={12} />
            </div>
            Email
          </div>
        </div>
      </div>

      {/* Connectors Group */}
      <div className={styles.toolboxGroup}>
        <div className={styles.toolboxGroupTitle}>
          <span>Connectors</span>
          <ChevronDown size={14} className="text-zinc-500" />
        </div>
        <div className={styles.toolboxList}>
          <div className={styles.toolboxItem}>
            <div className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded text-blue-500">
              <Calendar size={12} />
            </div>
            Google Calendar
          </div>
          <div className={styles.toolboxItem}>
            <div className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded text-white">
              <FileText size={12} />
            </div>
            Notion
          </div>
          <div className={styles.toolboxItem}>
            <div className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded text-purple-400">
              <Hash size={12} />
            </div>
            Slack
          </div>
          <div className={styles.toolboxItem}>
            <div className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded text-blue-400">
              <Box size={12} />
            </div>
            Salesforce
          </div>
        </div>
      </div>

    </aside>
  );
}

function NavItem({
  href,
  icon,
  label,
  pathname
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  pathname: string;
}) {
  const isActive = pathname.startsWith(href);
  return (
    <Link
      href={href}
      className={`${styles.navItem} ${isActive ? styles.active : ''}`}
    >
      {icon}
      <span>{label}</span>
      {isActive && <div className="ml-auto w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />}
    </Link>
  );
}
