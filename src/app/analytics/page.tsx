'use client';

import React, { useState } from 'react';
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    Eye,
    MousePointer,
    Share2,
    Heart,
    MessageCircle,
    Target,
    Calendar,
    ArrowUpRight,
    Sparkles
} from 'lucide-react';
import styles from './page.module.css';

interface PlatformMetrics {
    platform: string;
    impressions: number;
    engagement: number;
    clicks: number;
    followers: number;
    followerChange: number;
}

const platformData: PlatformMetrics[] = [
    { platform: 'Twitter', impressions: 1240000, engagement: 4.8, clicks: 28400, followers: 45200, followerChange: 12.3 },
    { platform: 'LinkedIn', impressions: 680000, engagement: 5.2, clicks: 15800, followers: 28900, followerChange: 8.7 },
    { platform: 'Instagram', impressions: 920000, engagement: 6.1, clicks: 12100, followers: 67400, followerChange: 15.2 },
    { platform: 'Facebook', impressions: 450000, engagement: 3.4, clicks: 9800, followers: 32100, followerChange: 4.5 },
];

interface TopPost {
    id: string;
    platform: string;
    content: string;
    impressions: number;
    engagement: number;
    date: string;
}

const topPosts: TopPost[] = [
    {
        id: '1',
        platform: 'Twitter',
        content: '🚀 Big news! We\'ve just launched our most powerful feature yet...',
        impressions: 245000,
        engagement: 8.2,
        date: '2026-01-10'
    },
    {
        id: '2',
        platform: 'LinkedIn',
        content: 'The future of marketing isn\'t about doing more—it\'s about doing smarter...',
        impressions: 189000,
        engagement: 7.5,
        date: '2026-01-08'
    },
    {
        id: '3',
        platform: 'Instagram',
        content: 'Behind the scenes of our product launch 📸✨',
        impressions: 156000,
        engagement: 9.1,
        date: '2026-01-07'
    },
];

function formatNumber(num: number): string {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}

export default function AnalyticsPage() {
    const [timeRange, setTimeRange] = useState('7d');

    const totalImpressions = platformData.reduce((sum, p) => sum + p.impressions, 0);
    const avgEngagement = platformData.reduce((sum, p) => sum + p.engagement, 0) / platformData.length;
    const totalClicks = platformData.reduce((sum, p) => sum + p.clicks, 0);
    const totalFollowers = platformData.reduce((sum, p) => sum + p.followers, 0);

    return (
        <div className={styles.analyticsPage}>
            {/* Page Header */}
            <div className={styles.pageHeader}>
                <div className={styles.headerContent}>
                    <h1 className={styles.pageTitle}>
                        <BarChart3 size={28} />
                        Performance Analytics
                    </h1>
                    <p className={styles.pageSubtitle}>
                        Track your marketing performance across all channels
                    </p>
                </div>
                <div className={styles.timeSelector}>
                    {['24h', '7d', '30d', '90d'].map((range) => (
                        <button
                            key={range}
                            className={`${styles.timeBtn} ${timeRange === range ? styles.active : ''}`}
                            onClick={() => setTimeRange(range)}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Overview Metrics */}
            <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <Eye size={22} />
                    </div>
                    <div className={styles.metricContent}>
                        <span className={styles.metricValue}>{formatNumber(totalImpressions)}</span>
                        <span className={styles.metricLabel}>Total Impressions</span>
                    </div>
                    <div className={`${styles.metricChange} ${styles.positive}`}>
                        <TrendingUp size={16} />
                        <span>+14.2%</span>
                    </div>
                </div>

                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <MousePointer size={22} />
                    </div>
                    <div className={styles.metricContent}>
                        <span className={styles.metricValue}>{avgEngagement.toFixed(1)}%</span>
                        <span className={styles.metricLabel}>Avg Engagement</span>
                    </div>
                    <div className={`${styles.metricChange} ${styles.positive}`}>
                        <TrendingUp size={16} />
                        <span>+8.5%</span>
                    </div>
                </div>

                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <Target size={22} />
                    </div>
                    <div className={styles.metricContent}>
                        <span className={styles.metricValue}>{formatNumber(totalClicks)}</span>
                        <span className={styles.metricLabel}>Link Clicks</span>
                    </div>
                    <div className={`${styles.metricChange} ${styles.negative}`}>
                        <TrendingDown size={16} />
                        <span>-2.1%</span>
                    </div>
                </div>

                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <Heart size={22} />
                    </div>
                    <div className={styles.metricContent}>
                        <span className={styles.metricValue}>{formatNumber(totalFollowers)}</span>
                        <span className={styles.metricLabel}>Total Followers</span>
                    </div>
                    <div className={`${styles.metricChange} ${styles.positive}`}>
                        <TrendingUp size={16} />
                        <span>+10.1%</span>
                    </div>
                </div>
            </div>

            {/* Platform Breakdown */}
            <div className={styles.mainGrid}>
                <div className={`card ${styles.platformCard}`}>
                    <div className="card-header">
                        <h2 className="card-title">
                            <Share2 size={20} />
                            Platform Performance
                        </h2>
                    </div>
                    <div className={styles.platformTable}>
                        <div className={styles.tableHeader}>
                            <span>Platform</span>
                            <span>Impressions</span>
                            <span>Engagement</span>
                            <span>Clicks</span>
                            <span>Followers</span>
                            <span>Growth</span>
                        </div>
                        {platformData.map((platform) => (
                            <div key={platform.platform} className={styles.tableRow}>
                                <span className={styles.platformName}>{platform.platform}</span>
                                <span className={styles.metricCell}>{formatNumber(platform.impressions)}</span>
                                <span className={styles.metricCell}>{platform.engagement}%</span>
                                <span className={styles.metricCell}>{formatNumber(platform.clicks)}</span>
                                <span className={styles.metricCell}>{formatNumber(platform.followers)}</span>
                                <span className={`${styles.growthCell} ${platform.followerChange > 0 ? styles.positive : styles.negative}`}>
                                    {platform.followerChange > 0 ? '+' : ''}{platform.followerChange}%
                                    {platform.followerChange > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Performing Posts */}
                <div className={`card ${styles.postsCard}`}>
                    <div className="card-header">
                        <h2 className="card-title">
                            <TrendingUp size={20} />
                            Top Performing Content
                        </h2>
                    </div>
                    <div className={styles.postsList}>
                        {topPosts.map((post, index) => (
                            <div key={post.id} className={styles.postItem}>
                                <div className={styles.postRank}>#{index + 1}</div>
                                <div className={styles.postContent}>
                                    <span className={styles.postPlatform}>{post.platform}</span>
                                    <p className={styles.postText}>{post.content}</p>
                                    <div className={styles.postMeta}>
                                        <span><Eye size={12} /> {formatNumber(post.impressions)}</span>
                                        <span><MousePointer size={12} /> {post.engagement}%</span>
                                        <span><Calendar size={12} /> {post.date}</span>
                                    </div>
                                </div>
                                <button className={styles.viewBtn}>
                                    <ArrowUpRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* AI Insights Banner */}
            <div className={`card ${styles.insightsBanner}`}>
                <div className={styles.insightsIcon}>
                    <Sparkles size={24} />
                </div>
                <div className={styles.insightsContent}>
                    <h3 className={styles.insightsTitle}>AI Performance Insights</h3>
                    <p className={styles.insightsText}>
                        Based on your performance data, <strong>video content</strong> is driving 3.2x more engagement than static images.
                        Consider increasing video content in your Q1 campaigns. <strong>Optimal posting times</strong> are 2-4 PM EST on weekdays.
                    </p>
                </div>
                <button className="btn btn-secondary">
                    View All Insights
                </button>
            </div>
        </div>
    );
}
