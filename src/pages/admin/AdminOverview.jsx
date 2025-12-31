import { BarChart, Users, TrendingUp, Activity, ArrowUpRight, ArrowDownRight, Zap, Target, Shield } from 'lucide-react'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import '../dashboard/Overview.css' // Reuse some grid styles

const AdminOverview = () => {
    const [stats, setStats] = useState({
        totalVolume: 0,
        activeUsers: 0,
        netProfit: 0,
        totalAccounts: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPlatformStats()
    }, [])

    const fetchPlatformStats = async () => {
        try {
            // Fetch total users
            const { count: totalUsers } = await supabase
                .from('profiles')
                .select('*', { count: 'exact', head: true })

            // Fetch active users
            const { count: activeUsers } = await supabase
                .from('profiles')
                .select('*', { count: 'exact', head: true })
                .eq('status', 'Active')

            // Fetch transaction aggregates
            const { data: txData } = await supabase
                .from('transactions')
                .select('amount, type')

            const volume = txData?.reduce((acc, tx) => acc + Math.abs(tx.amount), 0) || 0
            const profit = txData?.filter(tx => tx.type === 'trade').reduce((acc, tx) => acc + tx.amount, 0) || 0

            setStats({
                totalVolume: volume,
                activeUsers: activeUsers || 0,
                netProfit: profit,
                totalAccounts: totalUsers || 0
            })
        } catch (error) {
            console.error('Error fetching admin stats:', error.message)
        } finally {
            setLoading(false)
        }
    }

    const globalStats = [
        { title: 'Total Platform Volume', value: `$${(stats.totalVolume).toLocaleString()}`, change: '+0%', positive: true, icon: <Zap size={20} /> },
        { title: 'Total Active Users', value: stats.activeUsers.toLocaleString(), change: '+0%', positive: true, icon: <Users size={20} /> },
        { title: 'Net Platform Profit', value: (stats.netProfit >= 0 ? '+' : '') + `$${stats.netProfit.toLocaleString()}`, change: '+0%', positive: stats.netProfit >= 0, icon: <TrendingUp size={20} /> },
        { title: 'Registered Accounts', value: stats.totalAccounts.toLocaleString(), change: 'Stable', positive: true, icon: <Shield size={20} /> },
    ]

    const metrics = [
        { label: 'Avg Execution Speed', value: '0.02ms', icon: <Zap size={16} /> },
        { label: 'Server Uptime', value: '99.99%', icon: <Shield size={16} /> },
        { label: 'Security Protocols', value: 'Active', icon: <Target size={16} /> },
    ]

    return (
        <div className="admin-overview animate-fade-in">
            <div className="overview-header">
                <h2>System Terminal</h2>
                <p>Global node monitoring and financial performance telemetry.</p>
            </div>

            {/* Global Stats Grid */}
            <div className="stats-grid">
                {globalStats.map((stat) => (
                    <div key={stat.title} className="overview-stat-card admin-card">
                        <div className="stat-card-header">
                            <div className="stat-icon-wrapper positive" style={{ background: 'rgba(255, 215, 0, 0.1)', color: '#ffd700' }}>
                                {stat.icon}
                            </div>
                            <div className="stat-change positive" style={{ background: 'rgba(0, 212, 255, 0.1)', color: '#00d4ff' }}>
                                {stat.change}
                            </div>
                        </div>
                        <div className="stat-card-body">
                            <span className="stat-label">{stat.title}</span>
                            <h3 className="stat-value admin-stat-value">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="admin-grid-main" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginTop: '20px' }}>
                {/* System Health */}
                <div className="admin-card">
                    <div className="section-header">
                        <h3>Node Performance</h3>
                    </div>
                    <div className="chart-simulation" style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '8px', padding: '20px 0' }}>
                        {[40, 70, 45, 90, 65, 80, 50, 95, 75, 85].map((h, i) => (
                            <div key={i} style={{ flex: 1, height: `${h}%`, background: 'linear-gradient(to top, #ffd700, transparent)', borderRadius: '4px 4px 0 0', opacity: 0.6 }}></div>
                        ))}
                    </div>
                    <div className="metric-row" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                        {metrics.map(m => (
                            <div key={m.label} style={{ textAlign: 'center' }}>
                                <div style={{ color: '#ffd700', marginBottom: '4px' }}>{m.icon}</div>
                                <div style={{ fontSize: '10px', color: '#666', textTransform: 'uppercase' }}>{m.label}</div>
                                <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{m.value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Security Alerts */}
                <div className="admin-card">
                    <div className="section-header">
                        <h3>Security Logs</h3>
                    </div>
                    <div className="security-alerts" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { type: 'Auth', desc: 'Root login from IP 192.168.1.1', time: '2m ago' },
                            { type: 'System', desc: 'Automatic backup completed', time: '1h ago' },
                            { type: 'Alert', desc: 'DDoS attempt mitigated', time: '3h ago' },
                        ].map((alert, i) => (
                            <div key={i} style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', borderLeft: '2px solid #ffd700' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#ffd700' }}>{alert.type}</span>
                                    <span style={{ fontSize: '10px', color: '#666' }}>{alert.time}</span>
                                </div>
                                <p style={{ fontSize: '11px', color: '#999' }}>{alert.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminOverview
