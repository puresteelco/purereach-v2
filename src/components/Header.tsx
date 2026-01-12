'use client';

import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import styles from './Header.module.css';

interface HeaderProps {
    title?: string;
}

export default function Header({ title = 'Dashboard' }: HeaderProps) {
    return (
        <header className={styles.header}>
            <div className={styles.left}>
                <h1 className={styles.title}>{title}</h1>
            </div>

            <div className={styles.center}>
                <div className={styles.searchContainer}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search campaigns, content, analytics..."
                        className={styles.searchInput}
                    />
                    <span className={styles.searchShortcut}>⌘K</span>
                </div>
            </div>

            <div className={styles.right}>
                <button className={styles.iconBtn}>
                    <Bell size={20} />
                    <span className={styles.notificationDot}></span>
                </button>

                <div className={styles.userMenu}>
                    <div className={styles.avatar}>
                        <User size={18} />
                    </div>
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>Admin</span>
                        <span className={styles.userRole}>Marketing Lead</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
