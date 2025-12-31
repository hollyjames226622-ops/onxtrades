import { TrendingUp, TrendingDown, DollarSign, Briefcase, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabaseClient'
import { useEffect, useState } from 'react'
import './Overview.css'

const Overview = () => {
    const { profile } = useAuth()
    const [activities, setActivities] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (profile) {
            fetchActivities()
        }
    }, [profile])

    const fetchActivities = async () => {
        try {
            const { data, error } = await supabase
                .from('transactions')
                .select('*')
                .eq('user_id', profile.id)
                .order('created_at', { ascending: false })
                .limit(5)

            if (error) throw error
            setActivities(data.map(tx => ({
                type: tx.type.charAt(0).toUpperCase() + tx.type.slice(1),
                asset: tx.method || 'USD',
                amount: tx.amount,
                status: tx.status.charAt(0).toUpperCase() + tx.status.slice(1),
                date: new Date(tx.created_at).toLocaleDateString(),
                value: `$${Math.abs(tx.amount).toLocaleString()}`
            })))
        } catch (error) {
            console.error('Error fetching activities:', error.message)
        } finally {
            setLoading(false)
        }
    }

    const stats = [
        { title: 'Total Balance', value: `$${(profile?.balance || 0).toLocaleString()}`, change: '+0%', positive: true, icon: <DollarSign size={20} /> },
        { title: 'Active Trades', value: '0', change: '0%', positive: true, icon: <Activity size={20} /> },
        { title: 'Total Profit', value: '+$0.00', change: '+0%', positive: true, icon: <TrendingUp size={20} /> },
        { title: 'Equity', value: `$${(profile?.balance || 0).toLocaleString()}`, change: '0%', positive: true, icon: <Briefcase size={20} /> },
    ]

    const assets = [
        { name: 'Bitcoin', symbol: 'BTC', balance: '0.00 BTC', value: '$0.00', change: '+0.0%', positive: true },
        { name: 'Ethereum', symbol: 'ETH', balance: '0.00 ETH', value: '$0.00', change: '+0.0%', positive: true },
        { name: 'US Dollar', symbol: 'USD', balance: `$${(profile?.balance || 0).toLocaleString()}`, value: `$${(profile?.balance || 0).toLocaleString()}`, change: '+0.0%', positive: true },
    ]

    return (
        <div className="overview-container animate-fade-in">
            <div className="overview-header">
                <h2>Mission Overview</h2>
                <p>Welcome back, {profile?.full_name?.split(' ')[0] || 'Trader'}. Here is your trading performance summary.</p>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat) => (
                    <div key={stat.title} className="overview-stat-card">
                        <div className="stat-card-header">
                            <div className={`stat-icon-wrapper ${stat.positive ? 'positive' : 'negative'}`}>
                                {stat.icon}
                            </div>
                            <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                                {stat.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                {stat.change}
                            </div>
                        </div>
                        <div className="stat-card-body">
                            <span className="stat-label">{stat.title}</span>
                            <h3 className="stat-value">{stat.value}</h3>
                        </div>
                        <div className="stat-chart-mini">
                            <svg viewBox="0 0 100 30" preserveAspectRatio="none">
                                <path
                                    d={stat.positive ? "M0 25 Q 25 10, 50 20 T 100 5" : "M0 5 Q 25 20, 50 10 T 100 25"}
                                    fill="none"
                                    stroke={stat.positive ? "var(--color-accent-green)" : "#ff6464"}
                                    strokeWidth="2"
                                />
                            </svg>
                        </div>
                    </div>
                ))}
            </div>

            <div className="overview-main-grid">
                {/* Portfolio Activity */}
                <div className="overview-section dashboard-card">
                    <div className="section-header">
                        <h3>Asset Allocation</h3>
                        <button className="text-btn">View All</button>
                    </div>
                    <div className="asset-list">
                        {assets.map((asset) => (
                            <div key={asset.symbol} className="asset-item">
                                <div className="asset-info">
                                    <div className="asset-avatar">{asset.symbol[0]}</div>
                                    <div>
                                        <div className="asset-name">{asset.name}</div>
                                        <div className="asset-balance">{asset.balance}</div>
                                    </div>
                                </div>
                                <div className="asset-value-group">
                                    <div className="asset-value">{asset.value}</div>
                                    <div className={`asset-change ${asset.positive ? 'positive' : 'negative'}`}>
                                        {asset.change}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="overview-section dashboard-card">
                    <div className="section-header">
                        <h3>Recent Activity</h3>
                        <button className="text-btn">History</button>
                    </div>
                    <div className="activity-list">
                        {activities.map((activity, i) => (
                            <div key={i} className="activity-item">
                                <div className="activity-type-icon">
                                    {activity.type === 'Buy' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                </div>
                                <div className="activity-details">
                                    <div className="activity-main">
                                        <span className="activity-type">{activity.type} {activity.asset}</span>
                                        <span className="activity-value">{activity.value}</span>
                                    </div>
                                    <div className="activity-meta">
                                        <span className="activity-date">{activity.date}</span>
                                        <span className={`activity-status ${activity.status.toLowerCase()}`}>
                                            {activity.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Overview
