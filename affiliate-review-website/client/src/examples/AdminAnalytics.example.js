// Example: Admin Analytics Page with Charts

import React, { useState, useEffect } from 'react';
import {
    ClickTrendChart,
    PlatformDistributionChart,
    ConversionFunnelChart,
    ClickHeatmapChart,
    RevenueChart
} from '../components/admin/AnalyticsCharts';
import affiliateService from '../services/affiliateService';
import './AdminAnalytics.css';

const AdminAnalytics = () => {
    const [clickTrendData, setClickTrendData] = useState(null);
    const [platformData, setPlatformData] = useState(null);
    const [funnelData, setFunnelData] = useState(null);
    const [heatmapData, setHeatmapData] = useState(null);
    const [revenueData, setRevenueData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalyticsData();
    }, []);

    const fetchAnalyticsData = async () => {
        try {
            setLoading(true);

            // Fetch stats from backend
            const stats = await affiliateService.getStats({
                startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
                endDate: new Date()
            });

            // Transform data for charts
            setClickTrendData({
                labels: generateDateLabels(30),
                clicks: stats.clickTrend || [],
                conversions: stats.conversionTrend || []
            });

            setPlatformData(stats.platformDistribution || []);

            setFunnelData({
                impressions: stats.totalImpressions || 0,
                clicks: stats.totalClicks || 0,
                conversions: stats.totalConversions || 0,
                revenue: stats.totalRevenue || 0
            });

            setHeatmapData({
                hours: Array.from({ length: 24 }, (_, i) => `${i}:00`),
                clicksByHour: stats.clicksByHour || Array(24).fill(0)
            });

            setRevenueData({
                labels: generateDateLabels(30),
                revenue: stats.revenueTrend || []
            });

            setLoading(false);
        } catch (error) {
            console.error('Error fetching analytics:', error);
            setLoading(false);
        }
    };

    const generateDateLabels = (days) => {
        const labels = [];
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        }
        return labels;
    };

    if (loading) {
        return <div className="loading">Loading analytics...</div>;
    }

    return (
        <div className="admin-analytics">
            <h2>Analytics Dashboard</h2>

            {/* Key Metrics */}
            <div className="metrics-grid">
                <div className="metric-card">
                    <h3>Total Clicks</h3>
                    <div className="metric-value">{funnelData?.clicks?.toLocaleString()}</div>
                </div>
                <div className="metric-card">
                    <h3>Conversions</h3>
                    <div className="metric-value">{funnelData?.conversions?.toLocaleString()}</div>
                </div>
                <div className="metric-card">
                    <h3>Conversion Rate</h3>
                    <div className="metric-value">
                        {((funnelData?.conversions / funnelData?.clicks) * 100).toFixed(2)}%
                    </div>
                </div>
                <div className="metric-card">
                    <h3>Total Revenue</h3>
                    <div className="metric-value">${funnelData?.revenue?.toLocaleString()}</div>
                </div>
            </div>

            {/* Charts */}
            <div className="chart-grid">
                <div className="analytics-chart">
                    <ClickTrendChart data={clickTrendData} />
                </div>

                <div className="analytics-chart">
                    <PlatformDistributionChart data={platformData} />
                </div>

                <div className="analytics-chart">
                    <ConversionFunnelChart data={funnelData} />
                </div>

                <div className="analytics-chart">
                    <ClickHeatmapChart data={heatmapData} />
                </div>

                <div className="analytics-chart">
                    <RevenueChart data={revenueData} />
                </div>
            </div>
        </div>
    );
};

export default AdminAnalytics;
