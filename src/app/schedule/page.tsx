'use client';

import React, { useState } from 'react';
import {
    Calendar,
    ChevronLeft,
    ChevronRight,
    Plus,
    Twitter,
    Linkedin,
    Instagram,
    Facebook,
    Clock,
    MoreVertical,
    Edit,
    Trash2,
    Eye
} from 'lucide-react';
import styles from './page.module.css';

interface ScheduledPost {
    id: string;
    content: string;
    platform: 'twitter' | 'linkedin' | 'instagram' | 'facebook';
    scheduledFor: Date;
    status: 'scheduled' | 'published' | 'failed';
    campaign?: string;
}

const platformIcons = {
    twitter: <Twitter size={16} />,
    linkedin: <Linkedin size={16} />,
    instagram: <Instagram size={16} />,
    facebook: <Facebook size={16} />
};

const platformColors = {
    twitter: '#1DA1F2',
    linkedin: '#0A66C2',
    instagram: '#E4405F',
    facebook: '#1877F2'
};

// Generate mock scheduled posts
const generateMockPosts = (): ScheduledPost[] => {
    const posts: ScheduledPost[] = [
        {
            id: '1',
            content: '🚀 Big news! We\'ve just launched our most powerful feature yet...',
            platform: 'twitter',
            scheduledFor: new Date(2026, 0, 13, 14, 0),
            status: 'scheduled',
            campaign: 'Q1 Launch'
        },
        {
            id: '2',
            content: 'The future of marketing isn\'t about doing more—it\'s about doing smarter...',
            platform: 'linkedin',
            scheduledFor: new Date(2026, 0, 13, 10, 0),
            status: 'scheduled',
            campaign: 'Thought Leadership'
        },
        {
            id: '3',
            content: 'Behind the scenes of our latest product launch 📸',
            platform: 'instagram',
            scheduledFor: new Date(2026, 0, 14, 12, 0),
            status: 'scheduled'
        },
        {
            id: '4',
            content: 'New blog post: 5 Ways AI is Transforming Marketing in 2026',
            platform: 'twitter',
            scheduledFor: new Date(2026, 0, 15, 9, 0),
            status: 'scheduled',
            campaign: 'Content Marketing'
        },
        {
            id: '5',
            content: 'Join us for our upcoming webinar on AI-first marketing strategies',
            platform: 'linkedin',
            scheduledFor: new Date(2026, 0, 16, 11, 0),
            status: 'scheduled',
            campaign: 'Webinar Promo'
        },
        {
            id: '6',
            content: 'Customer spotlight: How @TechStartup increased engagement by 300%',
            platform: 'twitter',
            scheduledFor: new Date(2026, 0, 11, 15, 0),
            status: 'published',
            campaign: 'Case Studies'
        }
    ];
    return posts;
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

export default function SchedulePage() {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 11)); // Jan 11, 2026
    const [view, setView] = useState<'week' | 'month'>('week');
    const posts = generateMockPosts();

    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

    const weekDays = Array.from({ length: 7 }, (_, i) => {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        return day;
    });

    const getPostsForDay = (date: Date) => {
        return posts.filter(post => {
            const postDate = new Date(post.scheduledFor);
            return postDate.getDate() === date.getDate() &&
                postDate.getMonth() === date.getMonth() &&
                postDate.getFullYear() === date.getFullYear();
        });
    };

    const navigateWeek = (direction: number) => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() + (direction * 7));
        setCurrentDate(newDate);
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    };

    const isToday = (date: Date) => {
        const today = new Date(2026, 0, 11); // Mock "today"
        return date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();
    };

    return (
        <div className={styles.schedulePage}>
            {/* Page Header */}
            <div className={styles.pageHeader}>
                <div className={styles.headerContent}>
                    <h1 className={styles.pageTitle}>
                        <Calendar size={28} />
                        Content Schedule
                    </h1>
                    <p className={styles.pageSubtitle}>
                        Plan and schedule your content across all platforms
                    </p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} />
                    Schedule Post
                </button>
            </div>

            {/* Calendar Controls */}
            <div className={styles.calendarControls}>
                <div className={styles.navigation}>
                    <button
                        className={styles.navBtn}
                        onClick={() => navigateWeek(-1)}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <h2 className={styles.currentPeriod}>
                        {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </h2>
                    <button
                        className={styles.navBtn}
                        onClick={() => navigateWeek(1)}
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

                <div className={styles.viewToggle}>
                    <button
                        className={`${styles.viewBtn} ${view === 'week' ? styles.active : ''}`}
                        onClick={() => setView('week')}
                    >
                        Week
                    </button>
                    <button
                        className={`${styles.viewBtn} ${view === 'month' ? styles.active : ''}`}
                        onClick={() => setView('month')}
                    >
                        Month
                    </button>
                </div>
            </div>

            {/* Week View */}
            <div className={styles.calendarGrid}>
                {weekDays.map((day, index) => {
                    const dayPosts = getPostsForDay(day);
                    const dayIsToday = isToday(day);

                    return (
                        <div
                            key={index}
                            className={`${styles.dayColumn} ${dayIsToday ? styles.today : ''}`}
                        >
                            <div className={styles.dayHeader}>
                                <span className={styles.dayName}>{DAYS[day.getDay()]}</span>
                                <span className={`${styles.dayNumber} ${dayIsToday ? styles.todayNumber : ''}`}>
                                    {day.getDate()}
                                </span>
                            </div>

                            <div className={styles.dayContent}>
                                {dayPosts.length === 0 ? (
                                    <div className={styles.emptyDay}>
                                        <Plus size={16} />
                                        <span>Add post</span>
                                    </div>
                                ) : (
                                    dayPosts
                                        .sort((a, b) => a.scheduledFor.getTime() - b.scheduledFor.getTime())
                                        .map((post) => (
                                            <div
                                                key={post.id}
                                                className={styles.scheduledPost}
                                                style={{ borderLeftColor: platformColors[post.platform] }}
                                            >
                                                <div className={styles.postHeader}>
                                                    <div
                                                        className={styles.platformIcon}
                                                        style={{ color: platformColors[post.platform] }}
                                                    >
                                                        {platformIcons[post.platform]}
                                                    </div>
                                                    <span className={styles.postTime}>
                                                        <Clock size={12} />
                                                        {formatTime(post.scheduledFor)}
                                                    </span>
                                                    <button className={styles.postMenu}>
                                                        <MoreVertical size={14} />
                                                    </button>
                                                </div>
                                                <p className={styles.postContent}>{post.content}</p>
                                                {post.campaign && (
                                                    <span className={styles.campaignTag}>{post.campaign}</span>
                                                )}
                                                <div className={styles.postActions}>
                                                    <button className={styles.actionBtn}><Eye size={12} /></button>
                                                    <button className={styles.actionBtn}><Edit size={12} /></button>
                                                    <button className={styles.actionBtn}><Trash2 size={12} /></button>
                                                </div>
                                            </div>
                                        ))
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Upcoming Posts Summary */}
            <div className={styles.upcomingSummary}>
                <h3 className={styles.summaryTitle}>Upcoming This Week</h3>
                <div className={styles.summaryStats}>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>{posts.filter(p => p.status === 'scheduled').length}</span>
                        <span className={styles.statLabel}>Scheduled</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>{posts.filter(p => p.platform === 'twitter').length}</span>
                        <span className={styles.statLabel}>Twitter</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>{posts.filter(p => p.platform === 'linkedin').length}</span>
                        <span className={styles.statLabel}>LinkedIn</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>{posts.filter(p => p.platform === 'instagram').length}</span>
                        <span className={styles.statLabel}>Instagram</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
