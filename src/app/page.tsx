'use client';

import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Eye,
  MousePointer,
  Share2,
  MessageCircle,
  Zap,
  Target,
  Calendar,
  Sparkles
} from 'lucide-react';
import styles from './page.module.css';

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

function MetricCard({ title, value, change, icon }: MetricCardProps) {
  const isPositive = change >= 0;
  return (
    <div className="card">
      <div className={styles.metricHeader}>
        <span className={styles.metricIcon}>{icon}</span>
        <span className={`metric-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {Math.abs(change)}%
        </span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-label">{title}</div>
    </div>
  );
}

interface CampaignRowProps {
  name: string;
  status: 'active' | 'draft' | 'completed';
  impressions: string;
  engagement: string;
  conversions: string;
}

function CampaignRow({ name, status, impressions, engagement, conversions }: CampaignRowProps) {
  const statusClass = status === 'active' ? 'badge-success' : status === 'draft' ? 'badge-warning' : 'badge-primary';
  return (
    <tr className={styles.tableRow}>
      <td className={styles.campaignName}>{name}</td>
      <td><span className={`badge ${statusClass}`}>{status}</span></td>
      <td className={styles.metricCell}>{impressions}</td>
      <td className={styles.metricCell}>{engagement}</td>
      <td className={styles.metricCell}>{conversions}</td>
    </tr>
  );
}

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      {/* Welcome Section */}
      <section className={styles.welcomeSection}>
        <div className={styles.welcomeContent}>
          <h1 className={styles.welcomeTitle}>
            Welcome back! <Sparkles className={styles.sparkle} size={28} />
          </h1>
          <p className={styles.welcomeSubtitle}>
            Here&apos;s what&apos;s happening with your marketing campaigns today.
          </p>
        </div>
        <button className="btn btn-primary">
          <Zap size={18} />
          Create Campaign
        </button>
      </section>

      {/* Metrics Grid */}
      <section className={`grid grid-4 ${styles.metricsGrid}`}>
        <MetricCard
          title="Total Impressions"
          value="2.4M"
          change={12.5}
          icon={<Eye size={20} />}
        />
        <MetricCard
          title="Engagement Rate"
          value="4.8%"
          change={8.2}
          icon={<MousePointer size={20} />}
        />
        <MetricCard
          title="Total Shares"
          value="18.2K"
          change={-2.1}
          icon={<Share2 size={20} />}
        />
        <MetricCard
          title="Conversions"
          value="3,847"
          change={15.3}
          icon={<Target size={20} />}
        />
      </section>

      {/* Main Content Grid */}
      <div className={styles.mainGrid}>
        {/* Active Campaigns */}
        <section className={`card ${styles.campaignsCard}`}>
          <div className="card-header">
            <h2 className="card-title">
              <Calendar size={20} />
              Active Campaigns
            </h2>
            <button className="btn btn-ghost">View All</button>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Status</th>
                  <th>Impressions</th>
                  <th>Engagement</th>
                  <th>Conversions</th>
                </tr>
              </thead>
              <tbody>
                <CampaignRow
                  name="Q1 Product Launch"
                  status="active"
                  impressions="892K"
                  engagement="5.2%"
                  conversions="1,247"
                />
                <CampaignRow
                  name="Brand Awareness"
                  status="active"
                  impressions="1.2M"
                  engagement="3.8%"
                  conversions="892"
                />
                <CampaignRow
                  name="Holiday Promo"
                  status="draft"
                  impressions="-"
                  engagement="-"
                  conversions="-"
                />
                <CampaignRow
                  name="Summer Sale"
                  status="completed"
                  impressions="2.1M"
                  engagement="6.1%"
                  conversions="3,421"
                />
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Actions */}
        <section className={`card ${styles.actionsCard}`}>
          <div className="card-header">
            <h2 className="card-title">
              <Zap size={20} />
              Quick Actions
            </h2>
          </div>
          <div className={styles.actionsList}>
            <button className={styles.actionBtn}>
              <Sparkles size={20} />
              <div className={styles.actionText}>
                <span className={styles.actionTitle}>Generate Content</span>
                <span className={styles.actionDesc}>AI-powered content creation</span>
              </div>
            </button>
            <button className={styles.actionBtn}>
              <Calendar size={20} />
              <div className={styles.actionText}>
                <span className={styles.actionTitle}>Schedule Posts</span>
                <span className={styles.actionDesc}>Plan your content calendar</span>
              </div>
            </button>
            <button className={styles.actionBtn}>
              <Target size={20} />
              <div className={styles.actionText}>
                <span className={styles.actionTitle}>View Analytics</span>
                <span className={styles.actionDesc}>Track performance metrics</span>
              </div>
            </button>
            <button className={styles.actionBtn}>
              <MessageCircle size={20} />
              <div className={styles.actionText}>
                <span className={styles.actionTitle}>Audience Insights</span>
                <span className={styles.actionDesc}>Understand your audience</span>
              </div>
            </button>
          </div>
        </section>
      </div>

      {/* AI Insights */}
      <section className={`card ${styles.insightsCard}`}>
        <div className="card-header">
          <h2 className="card-title">
            <Sparkles size={20} />
            AI Insights
          </h2>
          <span className="badge badge-primary">4 New</span>
        </div>
        <div className={styles.insightsList}>
          <div className={styles.insightItem}>
            <div className={styles.insightIcon}>
              <TrendingUp size={18} />
            </div>
            <div className={styles.insightContent}>
              <p className={styles.insightText}>
                <strong>Peak engagement detected:</strong> Your audience is most active between 2-4 PM EST.
                Consider scheduling more posts during this window.
              </p>
              <span className={styles.insightTime}>2 hours ago</span>
            </div>
          </div>
          <div className={styles.insightItem}>
            <div className={styles.insightIcon}>
              <Target size={18} />
            </div>
            <div className={styles.insightContent}>
              <p className={styles.insightText}>
                <strong>Content opportunity:</strong> Video content is outperforming static images by 3.2x.
                Recommend increasing video content ratio.
              </p>
              <span className={styles.insightTime}>5 hours ago</span>
            </div>
          </div>
          <div className={styles.insightItem}>
            <div className={styles.insightIcon}>
              <Zap size={18} />
            </div>
            <div className={styles.insightContent}>
              <p className={styles.insightText}>
                <strong>A/B test complete:</strong> Variant B of the Q1 Launch campaign has 24% higher CTR.
                Switching all traffic to winning variant.
              </p>
              <span className={styles.insightTime}>1 day ago</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
