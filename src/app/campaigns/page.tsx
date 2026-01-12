'use client';

import React, { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Play,
    Pause,
    Eye,
    Edit,
    Trash2,
    Calendar,
    Target,
    TrendingUp,
    Megaphone,
    CheckCircle,
    Clock,
    AlertCircle
} from 'lucide-react';
import styles from './page.module.css';

interface Campaign {
    id: string;
    name: string;
    brief: string;
    status: 'draft' | 'active' | 'paused' | 'completed';
    startDate: string;
    endDate: string;
    budget: number;
    spent: number;
    impressions: number;
    engagement: number;
    conversions: number;
}

const mockCampaigns: Campaign[] = [
    {
        id: '1',
        name: 'Q1 Product Launch',
        brief: 'Launch campaign for our new SaaS feature targeting enterprise CTOs',
        status: 'active',
        startDate: '2026-01-01',
        endDate: '2026-03-31',
        budget: 15000,
        spent: 8420,
        impressions: 892000,
        engagement: 5.2,
        conversions: 1247
    },
    {
        id: '2',
        name: 'Brand Awareness 2026',
        brief: 'Increase brand visibility across social channels with thought leadership content',
        status: 'active',
        startDate: '2026-01-15',
        endDate: '2026-06-30',
        budget: 25000,
        spent: 12800,
        impressions: 1200000,
        engagement: 3.8,
        conversions: 892
    },
    {
        id: '3',
        name: 'Holiday Promo',
        brief: 'Black Friday and holiday season promotional campaign',
        status: 'draft',
        startDate: '2026-11-20',
        endDate: '2026-12-31',
        budget: 10000,
        spent: 0,
        impressions: 0,
        engagement: 0,
        conversions: 0
    },
    {
        id: '4',
        name: 'Summer Sale Campaign',
        brief: 'Mid-year sale promotion with exclusive discounts',
        status: 'completed',
        startDate: '2025-06-01',
        endDate: '2025-08-31',
        budget: 8000,
        spent: 7850,
        impressions: 2100000,
        engagement: 6.1,
        conversions: 3421
    },
    {
        id: '5',
        name: 'Influencer Partnership',
        brief: 'Collaborate with tech influencers to promote product',
        status: 'paused',
        startDate: '2026-02-01',
        endDate: '2026-04-30',
        budget: 20000,
        spent: 5200,
        impressions: 450000,
        engagement: 7.2,
        conversions: 567
    }
];

const statusConfig = {
    draft: { icon: <Clock size={14} />, label: 'Draft', class: 'statusDraft' },
    active: { icon: <Play size={14} />, label: 'Active', class: 'statusActive' },
    paused: { icon: <Pause size={14} />, label: 'Paused', class: 'statusPaused' },
    completed: { icon: <CheckCircle size={14} />, label: 'Completed', class: 'statusCompleted' }
};

function formatNumber(num: number): string {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}

function formatCurrency(num: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
}

export default function CampaignsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const filteredCampaigns = mockCampaigns.filter(campaign => {
        const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            campaign.brief.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className={styles.campaignsPage}>
            {/* Page Header */}
            <div className={styles.pageHeader}>
                <div className={styles.headerContent}>
                    <h1 className={styles.pageTitle}>
                        <Megaphone size={28} />
                        Campaigns
                    </h1>
                    <p className={styles.pageSubtitle}>
                        Manage your marketing campaigns and track their performance
                    </p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} />
                    New Campaign
                </button>
            </div>

            {/* Stats Overview */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                        <Play size={20} />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statValue}>3</span>
                        <span className={styles.statLabel}>Active</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                        <Clock size={20} />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statValue}>1</span>
                        <span className={styles.statLabel}>Drafts</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                        <Target size={20} />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statValue}>{formatCurrency(78000)}</span>
                        <span className={styles.statLabel}>Total Budget</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                        <TrendingUp size={20} />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statValue}>4.6M</span>
                        <span className={styles.statLabel}>Total Reach</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filtersBar}>
                <div className={styles.searchBox}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search campaigns..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <Filter size={18} />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                        <option value="paused">Paused</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>

            {/* Campaigns Grid */}
            <div className={styles.campaignsGrid}>
                {filteredCampaigns.map((campaign) => {
                    const status = statusConfig[campaign.status];
                    const budgetPercent = (campaign.spent / campaign.budget) * 100;

                    return (
                        <div key={campaign.id} className={styles.campaignCard}>
                            <div className={styles.cardHeader}>
                                <span className={`${styles.statusBadge} ${styles[status.class]}`}>
                                    {status.icon}
                                    {status.label}
                                </span>
                                <button className={styles.menuBtn}>
                                    <MoreVertical size={18} />
                                </button>
                            </div>

                            <h3 className={styles.campaignName}>{campaign.name}</h3>
                            <p className={styles.campaignBrief}>{campaign.brief}</p>

                            <div className={styles.dateRange}>
                                <Calendar size={14} />
                                <span>{campaign.startDate} - {campaign.endDate}</span>
                            </div>

                            <div className={styles.budgetSection}>
                                <div className={styles.budgetHeader}>
                                    <span className={styles.budgetLabel}>Budget</span>
                                    <span className={styles.budgetValue}>
                                        {formatCurrency(campaign.spent)} / {formatCurrency(campaign.budget)}
                                    </span>
                                </div>
                                <div className={styles.budgetBar}>
                                    <div
                                        className={styles.budgetProgress}
                                        style={{ width: `${Math.min(budgetPercent, 100)}%` }}
                                    />
                                </div>
                            </div>

                            <div className={styles.metricsRow}>
                                <div className={styles.metric}>
                                    <span className={styles.metricValue}>{formatNumber(campaign.impressions)}</span>
                                    <span className={styles.metricLabel}>Impressions</span>
                                </div>
                                <div className={styles.metric}>
                                    <span className={styles.metricValue}>{campaign.engagement}%</span>
                                    <span className={styles.metricLabel}>Engagement</span>
                                </div>
                                <div className={styles.metric}>
                                    <span className={styles.metricValue}>{formatNumber(campaign.conversions)}</span>
                                    <span className={styles.metricLabel}>Conversions</span>
                                </div>
                            </div>

                            <div className={styles.cardActions}>
                                <button className={styles.actionBtn} title="View">
                                    <Eye size={16} />
                                </button>
                                <button className={styles.actionBtn} title="Edit">
                                    <Edit size={16} />
                                </button>
                                {campaign.status === 'active' ? (
                                    <button className={styles.actionBtn} title="Pause">
                                        <Pause size={16} />
                                    </button>
                                ) : campaign.status === 'paused' || campaign.status === 'draft' ? (
                                    <button className={styles.actionBtn} title="Activate">
                                        <Play size={16} />
                                    </button>
                                ) : null}
                                <button className={`${styles.actionBtn} ${styles.deleteBtn}`} title="Delete">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
