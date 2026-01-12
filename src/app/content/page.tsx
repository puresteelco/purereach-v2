'use client';

import React, { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    FileText,
    Twitter,
    Mail,
    Megaphone,
    Layout,
    Sparkles,
    MoreVertical,
    Edit,
    Copy,
    Trash2,
    Eye,
    CheckCircle,
    Clock,
    Send
} from 'lucide-react';
import styles from './page.module.css';

interface ContentItem {
    id: string;
    type: 'tweet' | 'thread' | 'email' | 'ad' | 'landing';
    title: string;
    preview: string;
    status: 'draft' | 'ready' | 'published';
    campaign?: string;
    createdAt: string;
    aiGenerated: boolean;
}

const mockContent: ContentItem[] = [
    {
        id: '1',
        type: 'tweet',
        title: 'Q1 Product Launch Tweet #1',
        preview: '🚀 Big news! We\'ve just launched our most powerful feature yet. Experience 10x faster workflows with our new AI-powered automation. Try it free today →',
        status: 'published',
        campaign: 'Q1 Product Launch',
        createdAt: '2026-01-10',
        aiGenerated: true
    },
    {
        id: '2',
        type: 'thread',
        title: 'Why AI Marketing is the Future',
        preview: '1/ The marketing landscape is changing faster than ever. Here\'s why AI-powered marketing isn\'t just a trend—it\'s the future of how brands connect with audiences...',
        status: 'ready',
        campaign: 'Brand Awareness',
        createdAt: '2026-01-09',
        aiGenerated: true
    },
    {
        id: '3',
        type: 'email',
        title: 'Welcome Email Sequence - Day 1',
        preview: 'Subject: Welcome to the future of marketing 🎉\n\nHi {{first_name}}, \n\nWe\'re thrilled to have you on board...',
        status: 'ready',
        campaign: 'Onboarding',
        createdAt: '2026-01-08',
        aiGenerated: true
    },
    {
        id: '4',
        type: 'ad',
        title: 'Facebook Ad - Product Demo',
        preview: 'Stop wasting time on manual marketing tasks. Our AI handles content creation, scheduling, and optimization—so you can focus on strategy.',
        status: 'draft',
        campaign: 'Q1 Product Launch',
        createdAt: '2026-01-07',
        aiGenerated: true
    },
    {
        id: '5',
        type: 'landing',
        title: 'Product Launch Landing Page',
        preview: 'Hero: "Marketing on Autopilot"\nCTA: Start Your Free Trial\nFeatures: AI Content, Smart Scheduling, Analytics',
        status: 'published',
        campaign: 'Q1 Product Launch',
        createdAt: '2026-01-05',
        aiGenerated: false
    },
    {
        id: '6',
        type: 'tweet',
        title: 'Engagement Tweet - Poll',
        preview: 'What\'s your biggest marketing challenge in 2026? 🤔\n\n📊 Creating enough content\n⏰ Finding the right timing\n📈 Tracking ROI\n🎯 Reaching the right audience',
        status: 'draft',
        createdAt: '2026-01-11',
        aiGenerated: true
    }
];

const typeConfig = {
    tweet: { icon: <Twitter size={16} />, label: 'Tweet', color: '#1DA1F2' },
    thread: { icon: <FileText size={16} />, label: 'Thread', color: '#8B5CF6' },
    email: { icon: <Mail size={16} />, label: 'Email', color: '#10B981' },
    ad: { icon: <Megaphone size={16} />, label: 'Ad Copy', color: '#F59E0B' },
    landing: { icon: <Layout size={16} />, label: 'Landing Page', color: '#EC4899' }
};

const statusConfig = {
    draft: { icon: <Clock size={14} />, label: 'Draft', class: 'statusDraft' },
    ready: { icon: <CheckCircle size={14} />, label: 'Ready', class: 'statusReady' },
    published: { icon: <Send size={14} />, label: 'Published', class: 'statusPublished' }
};

export default function ContentPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState<string>('all');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const filteredContent = mockContent.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.preview.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = typeFilter === 'all' || item.type === typeFilter;
        const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
        return matchesSearch && matchesType && matchesStatus;
    });

    const contentCounts = {
        total: mockContent.length,
        draft: mockContent.filter(c => c.status === 'draft').length,
        ready: mockContent.filter(c => c.status === 'ready').length,
        published: mockContent.filter(c => c.status === 'published').length
    };

    return (
        <div className={styles.contentPage}>
            {/* Page Header */}
            <div className={styles.pageHeader}>
                <div className={styles.headerContent}>
                    <h1 className={styles.pageTitle}>
                        <FileText size={28} />
                        Content Factory
                    </h1>
                    <p className={styles.pageSubtitle}>
                        Create, manage, and publish AI-generated marketing content
                    </p>
                </div>
                <button className="btn btn-primary">
                    <Sparkles size={18} />
                    Generate Content
                </button>
            </div>

            {/* Content Type Cards */}
            <div className={styles.typeCards}>
                <button className={styles.typeCard}>
                    <div className={styles.typeIcon} style={{ background: 'rgba(29, 161, 242, 0.1)', color: '#1DA1F2' }}>
                        <Twitter size={24} />
                    </div>
                    <span className={styles.typeLabel}>Tweet</span>
                </button>
                <button className={styles.typeCard}>
                    <div className={styles.typeIcon} style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8B5CF6' }}>
                        <FileText size={24} />
                    </div>
                    <span className={styles.typeLabel}>Thread</span>
                </button>
                <button className={styles.typeCard}>
                    <div className={styles.typeIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}>
                        <Mail size={24} />
                    </div>
                    <span className={styles.typeLabel}>Email</span>
                </button>
                <button className={styles.typeCard}>
                    <div className={styles.typeIcon} style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B' }}>
                        <Megaphone size={24} />
                    </div>
                    <span className={styles.typeLabel}>Ad Copy</span>
                </button>
                <button className={styles.typeCard}>
                    <div className={styles.typeIcon} style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#EC4899' }}>
                        <Layout size={24} />
                    </div>
                    <span className={styles.typeLabel}>Landing</span>
                </button>
            </div>

            {/* Stats Bar */}
            <div className={styles.statsBar}>
                <div className={styles.stat}>
                    <span className={styles.statNumber}>{contentCounts.total}</span>
                    <span className={styles.statLabel}>Total</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                    <span className={styles.statNumber}>{contentCounts.draft}</span>
                    <span className={styles.statLabel}>Drafts</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                    <span className={styles.statNumber}>{contentCounts.ready}</span>
                    <span className={styles.statLabel}>Ready</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                    <span className={styles.statNumber}>{contentCounts.published}</span>
                    <span className={styles.statLabel}>Published</span>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filtersBar}>
                <div className={styles.searchBox}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search content..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <Filter size={18} />
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="all">All Types</option>
                        <option value="tweet">Tweets</option>
                        <option value="thread">Threads</option>
                        <option value="email">Emails</option>
                        <option value="ad">Ad Copy</option>
                        <option value="landing">Landing Pages</option>
                    </select>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="all">All Status</option>
                        <option value="draft">Draft</option>
                        <option value="ready">Ready</option>
                        <option value="published">Published</option>
                    </select>
                </div>
            </div>

            {/* Content Grid */}
            <div className={styles.contentGrid}>
                {filteredContent.map((item) => {
                    const type = typeConfig[item.type];
                    const status = statusConfig[item.status];

                    return (
                        <div key={item.id} className={styles.contentCard}>
                            <div className={styles.cardHeader}>
                                <div className={styles.typeBadge} style={{ background: `${type.color}20`, color: type.color }}>
                                    {type.icon}
                                    {type.label}
                                </div>
                                <div className={styles.cardMeta}>
                                    {item.aiGenerated && (
                                        <span className={styles.aiBadge}>
                                            <Sparkles size={12} />
                                            AI
                                        </span>
                                    )}
                                    <button className={styles.menuBtn}>
                                        <MoreVertical size={16} />
                                    </button>
                                </div>
                            </div>

                            <h3 className={styles.contentTitle}>{item.title}</h3>
                            <p className={styles.contentPreview}>{item.preview}</p>

                            <div className={styles.cardFooter}>
                                <div className={styles.footerMeta}>
                                    <span className={`${styles.statusBadge} ${styles[status.class]}`}>
                                        {status.icon}
                                        {status.label}
                                    </span>
                                    {item.campaign && (
                                        <span className={styles.campaignTag}>{item.campaign}</span>
                                    )}
                                </div>
                                <div className={styles.cardActions}>
                                    <button className={styles.actionBtn} title="View">
                                        <Eye size={14} />
                                    </button>
                                    <button className={styles.actionBtn} title="Edit">
                                        <Edit size={14} />
                                    </button>
                                    <button className={styles.actionBtn} title="Duplicate">
                                        <Copy size={14} />
                                    </button>
                                    <button className={`${styles.actionBtn} ${styles.deleteBtn}`} title="Delete">
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
