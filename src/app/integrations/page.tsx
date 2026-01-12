'use client';

import React, { useState } from 'react';
import {
    Link2,
    Twitter,
    Linkedin,
    Instagram,
    Facebook,
    CheckCircle,
    XCircle,
    RefreshCw,
    ExternalLink,
    Settings,
    Trash2,
    Plus,
    Shield,
    Zap
} from 'lucide-react';
import styles from './page.module.css';

interface Integration {
    id: string;
    platform: string;
    icon: React.ReactNode;
    color: string;
    connected: boolean;
    accountName?: string;
    lastSync?: string;
    features: string[];
}

const integrations: Integration[] = [
    {
        id: 'twitter',
        platform: 'Twitter / X',
        icon: <Twitter size={28} />,
        color: '#1DA1F2',
        connected: true,
        accountName: '@purereach_ai',
        lastSync: '2 minutes ago',
        features: ['Post tweets', 'Post threads', 'Schedule content', 'View analytics', 'Auto-reply']
    },
    {
        id: 'linkedin',
        platform: 'LinkedIn',
        icon: <Linkedin size={28} />,
        color: '#0A66C2',
        connected: true,
        accountName: 'PureReach Marketing',
        lastSync: '15 minutes ago',
        features: ['Post updates', 'Share articles', 'Company page', 'View analytics']
    },
    {
        id: 'instagram',
        platform: 'Instagram',
        icon: <Instagram size={28} />,
        color: '#E4405F',
        connected: false,
        features: ['Post images', 'Post reels', 'Stories', 'View analytics', 'DM automation']
    },
    {
        id: 'facebook',
        platform: 'Facebook',
        icon: <Facebook size={28} />,
        color: '#1877F2',
        connected: false,
        features: ['Page posts', 'Ads manager', 'Messenger', 'View analytics']
    }
];

interface ApiService {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    connected: boolean;
    status: 'active' | 'inactive' | 'error';
}

const apiServices: ApiService[] = [
    {
        id: 'openai',
        name: 'OpenAI GPT-4',
        description: 'AI-powered content generation and analysis',
        icon: <Zap size={20} />,
        connected: true,
        status: 'active'
    },
    {
        id: 'dalle',
        name: 'DALL-E 3',
        description: 'AI image generation for marketing assets',
        icon: <Zap size={20} />,
        connected: true,
        status: 'active'
    }
];

export default function IntegrationsPage() {
    const [refreshing, setRefreshing] = useState<string | null>(null);

    const handleRefresh = (id: string) => {
        setRefreshing(id);
        setTimeout(() => setRefreshing(null), 2000);
    };

    const connectedCount = integrations.filter(i => i.connected).length;

    return (
        <div className={styles.integrationsPage}>
            {/* Page Header */}
            <div className={styles.pageHeader}>
                <div className={styles.headerContent}>
                    <h1 className={styles.pageTitle}>
                        <Link2 size={28} />
                        Integrations
                    </h1>
                    <p className={styles.pageSubtitle}>
                        Connect your marketing platforms and AI services
                    </p>
                </div>
                <div className={styles.connectedBadge}>
                    <CheckCircle size={18} />
                    {connectedCount} of {integrations.length} connected
                </div>
            </div>

            {/* Platform Integrations */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Social Platforms</h2>
                <div className={styles.integrationsGrid}>
                    {integrations.map((integration) => (
                        <div
                            key={integration.id}
                            className={`${styles.integrationCard} ${integration.connected ? styles.connected : ''}`}
                        >
                            <div className={styles.cardHeader}>
                                <div
                                    className={styles.platformIcon}
                                    style={{ background: `${integration.color}15`, color: integration.color }}
                                >
                                    {integration.icon}
                                </div>
                                <div className={styles.platformInfo}>
                                    <h3 className={styles.platformName}>{integration.platform}</h3>
                                    {integration.connected ? (
                                        <span className={styles.accountName}>{integration.accountName}</span>
                                    ) : (
                                        <span className={styles.notConnected}>Not connected</span>
                                    )}
                                </div>
                                <div className={styles.statusIndicator}>
                                    {integration.connected ? (
                                        <span className={styles.statusConnected}>
                                            <CheckCircle size={16} />
                                            Connected
                                        </span>
                                    ) : (
                                        <span className={styles.statusDisconnected}>
                                            <XCircle size={16} />
                                            Disconnected
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className={styles.featuresList}>
                                {integration.features.map((feature, index) => (
                                    <span key={index} className={styles.featureTag}>
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            <div className={styles.cardFooter}>
                                {integration.connected ? (
                                    <>
                                        <span className={styles.lastSync}>
                                            Last sync: {integration.lastSync}
                                        </span>
                                        <div className={styles.cardActions}>
                                            <button
                                                className={styles.actionBtn}
                                                onClick={() => handleRefresh(integration.id)}
                                                disabled={refreshing === integration.id}
                                            >
                                                <RefreshCw size={16} className={refreshing === integration.id ? styles.spinning : ''} />
                                            </button>
                                            <button className={styles.actionBtn}>
                                                <Settings size={16} />
                                            </button>
                                            <button className={`${styles.actionBtn} ${styles.disconnectBtn}`}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <button className="btn btn-primary" style={{ width: '100%' }}>
                                        <Plus size={16} />
                                        Connect {integration.platform}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* AI Services */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>AI Services</h2>
                <div className={styles.servicesGrid}>
                    {apiServices.map((service) => (
                        <div key={service.id} className={styles.serviceCard}>
                            <div className={styles.serviceIcon}>
                                {service.icon}
                            </div>
                            <div className={styles.serviceInfo}>
                                <h3 className={styles.serviceName}>{service.name}</h3>
                                <p className={styles.serviceDesc}>{service.description}</p>
                            </div>
                            <div className={styles.serviceStatus}>
                                <span className={`${styles.statusDot} ${styles[service.status]}`}></span>
                                <span className={styles.statusText}>
                                    {service.status === 'active' ? 'Active' : service.status === 'error' ? 'Error' : 'Inactive'}
                                </span>
                            </div>
                            <button className={styles.configBtn}>
                                <Settings size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Security Notice */}
            <div className={styles.securityNotice}>
                <Shield size={20} />
                <div className={styles.noticeContent}>
                    <strong>Secure Connections</strong>
                    <p>All integrations use OAuth 2.0 or secure API keys. Your credentials are encrypted and never stored in plain text.</p>
                </div>
            </div>
        </div>
    );
}
