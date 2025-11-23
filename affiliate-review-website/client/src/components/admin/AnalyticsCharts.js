import React from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import './AnalyticsCharts.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

// Click Trend Chart
export const ClickTrendChart = ({ data }) => {
    const chartData = {
        labels: data?.labels || [],
        datasets: [
            {
                label: 'Clicks',
                data: data?.clicks || [],
                borderColor: 'rgb(26, 125, 255)',
                backgroundColor: 'rgba(26, 125, 255, 0.1)',
                tension: 0.4
            },
            {
                label: 'Conversions',
                data: data?.conversions || [],
                borderColor: 'rgb(52, 204, 120)',
                backgroundColor: 'rgba(52, 204, 120, 0.1)',
                tension: 0.4
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top'
            },
            title: {
                display: true,
                text: 'Click Trend Over Time'
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    };

    return <Line data={chartData} options={options} />;
};

// Platform Distribution Chart
export const PlatformDistributionChart = ({ data }) => {
    const chartData = {
        labels: data?.map(d => d.platform) || [],
        datasets: [
            {
                label: 'Clicks by Platform',
                data: data?.map(d => d.clicks) || [],
                backgroundColor: [
                    'rgba(26, 125, 255, 0.8)',
                    'rgba(143, 52, 255, 0.8)',
                    'rgba(255, 148, 25, 0.8)',
                    'rgba(52, 204, 120, 0.8)',
                    'rgba(244, 67, 54, 0.8)'
                ]
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right'
            },
            title: {
                display: true,
                text: 'Clicks by Platform'
            }
        }
    };

    return <Doughnut data={chartData} options={options} />;
};

// Conversion Funnel Chart
export const ConversionFunnelChart = ({ data }) => {
    const chartData = {
        labels: ['Impressions', 'Clicks', 'Conversions', 'Revenue'],
        datasets: [
            {
                label: 'Funnel Metrics',
                data: [
                    data?.impressions || 0,
                    data?.clicks || 0,
                    data?.conversions || 0,
                    data?.revenue || 0
                ],
                backgroundColor: [
                    'rgba(26, 125, 255, 0.8)',
                    'rgba(143, 52, 255, 0.8)',
                    'rgba(52, 204, 120, 0.8)',
                    'rgba(255, 148, 25, 0.8)'
                ]
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: 'Conversion Funnel'
            }
        },
        scales: {
            x: {
                beginAtZero: true
            }
        }
    };

    return <Bar data={chartData} options={options} />;
};

// Click Heatmap (simplified version using bar chart)
export const ClickHeatmapChart = ({ data }) => {
    const chartData = {
        labels: data?.hours || Array.from({ length: 24 }, (_, i) => `${i}:00`),
        datasets: [
            {
                label: 'Clicks by Hour',
                data: data?.clicksByHour || [],
                backgroundColor: (context) => {
                    const value = context.parsed.y;
                    const max = Math.max(...(data?.clicksByHour || [0]));
                    const intensity = value / max;
                    return `rgba(26, 125, 255, ${intensity})`;
                }
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: 'Click Distribution by Hour'
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    };

    return <Bar data={chartData} options={options} />;
};

// Revenue Chart
export const RevenueChart = ({ data }) => {
    const chartData = {
        labels: data?.labels || [],
        datasets: [
            {
                label: 'Revenue ($)',
                data: data?.revenue || [],
                borderColor: 'rgb(52, 204, 120)',
                backgroundColor: 'rgba(52, 204, 120, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: 'Revenue Trend'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function (value) {
                        return '$' + value.toLocaleString();
                    }
                }
            }
        }
    };

    return <Line data={chartData} options={options} />;
};
