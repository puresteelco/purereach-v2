'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Megaphone,
    FileText,
    Calendar,
    BarChart3,
    Zap,
    Users,
    Settings,
    Link2,
    ChevronLeft,
    LogOut,
    Sparkles
} from 'lucide-react';
import styles from './Sidebar.module.css';

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
    badge?: string;
}

const navItems: NavItem[] = [
    { label: 'Dashboard', href: '/', icon: <LayoutDashboard size={20} /> },
    { label: 'Campaigns', href: '/campaigns', icon: <Megaphone size={20} /> },
    { label: 'Audiences', href: '/audiences', icon: <Users size={20} /> },
    { label: 'Content', href: '/content', icon: <FileText size={20} />, badge: 'AI' },
    { label: 'Schedule', href: '/schedule', icon: <Calendar size={20} /> },
    { label: 'Analytics', href: '/analytics', icon: <BarChart3 size={20} /> },
    { label: 'Optimize', href: '/optimize', icon: <Zap size={20} /> },
];

const bottomNavItems: NavItem[] = [
    { label: 'Integrations', href: '/integrations', icon: <Link2 size={20} /> },
    { label: 'Settings', href: '/settings', icon: <Settings size={20} /> },
];

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname.startsWith(href);
    };

    return (
        <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
            {/* Logo */}
            <div className={styles.logo}>
                <div className={styles.logoIcon}>
                    <Sparkles size={24} />
                </div>
                {!collapsed && (
                    <div className={styles.logoText}>
                        <span className={styles.logoTitle}>PureReach</span>
                        <span className={styles.logoSubtitle}>V2</span>
                    </div>
                )}
            </div>

            {/* Collapse Toggle */}
            <button
                className={styles.collapseBtn}
                onClick={() => setCollapsed(!collapsed)}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
                <ChevronLeft size={18} className={collapsed ? styles.rotated : ''} />
            </button>

            {/* Main Navigation */}
            <nav className={styles.nav}>
                <ul className={styles.navList}>
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`${styles.navItem} ${isActive(item.href) ? styles.active : ''}`}
                            >
                                <span className={styles.navIcon}>{item.icon}</span>
                                {!collapsed && (
                                    <>
                                        <span className={styles.navLabel}>{item.label}</span>
                                        {item.badge && <span className={styles.navBadge}>{item.badge}</span>}
                                    </>
                                )}
                                {collapsed && (
                                    <span className={styles.tooltip}>{item.label}</span>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Bottom Navigation */}
            <div className={styles.bottomNav}>
                <ul className={styles.navList}>
                    {bottomNavItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`${styles.navItem} ${isActive(item.href) ? styles.active : ''}`}
                            >
                                <span className={styles.navIcon}>{item.icon}</span>
                                {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
                                {collapsed && (
                                    <span className={styles.tooltip}>{item.label}</span>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* User / Logout */}
                <div className={styles.userSection}>
                    <button className={styles.logoutBtn}>
                        <LogOut size={18} />
                        {!collapsed && <span>Sign Out</span>}
                    </button>
                </div>
            </div>
        </aside>
    );
}
