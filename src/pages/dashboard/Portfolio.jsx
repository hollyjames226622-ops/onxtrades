import { PieChart, List, Download, ArrowUpRight, ArrowDownRight, Briefcase } from 'lucide-react'
import './Portfolio.css'

const Portfolio = () => {
    const holdings = [
        { name: 'Bitcoin', symbol: 'BTC', amount: '1.24 BTC', avgPrice: '$32,100', currentPrice: '$42,430', profit: '+$12,800', change: '+32.1%', positive: true },
        { name: 'Ethereum', symbol: 'ETH', amount: '15.5 ETH', avgPrice: '$1,850', currentPrice: '$2,210', profit: '+$5,580', change: '+19.4%', positive: true },
        { name: 'Solana', symbol: 'SOL', amount: '120 SOL', avgPrice: '$102', currentPrice: '$98.40', profit: '-$432', change: '-3.5%', positive: false },
        { name: 'Gold', symbol: 'XAU', balance: '10.5 oz', avgPrice: '$2,010', currentPrice: '$2,040', profit: '+$315', change: '+1.5%', positive: true },
    ]

    return (
        <div className="portfolio-container animate-fade-in">
            <div className="overview-header">
                <h2>My Portfolio</h2>
                <p>Manage your assets and track performance history.</p>
            </div>

            <div className="portfolio-grid">
                {/* Main Holdings Table */}
                <div className="portfolio-main dashboard-card">
                    <div className="section-header">
                        <div className="header-with-icon">
                            <List size={18} />
                            <h3>Current Holdings</h3>
                        </div>
                        <button className="btn-outline-sm">
                            <Download size={14} />
                            Export
                        </button>
                    </div>
                    <div className="holdings-table-wrapper">
                        <table className="holdings-table">
                            <thead>
                                <tr>
                                    <th>Asset</th>
                                    <th>Balance</th>
                                    <th>Avg. Price</th>
                                    <th>Market Price</th>
                                    <th>Profit/Loss</th>
                                    <th>Change</th>
                                </tr>
                            </thead>
                            <tbody>
                                {holdings.map((asset) => (
                                    <tr key={asset.symbol}>
                                        <td>
                                            <div className="asset-cell">
                                                <div className="asset-icon">{asset.symbol[0]}</div>
                                                <div className="asset-meta">
                                                    <span className="name">{asset.name}</span>
                                                    <span className="symbol">{asset.symbol}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td><span className="weight-600">{asset.amount || asset.balance}</span></td>
                                        <td>{asset.avgPrice}</td>
                                        <td>{asset.currentPrice}</td>
                                        <td><span className={asset.positive ? 'text-green' : 'text-red'}>{asset.profit}</span></td>
                                        <td>
                                            <div className={`change-badge ${asset.positive ? 'positive' : 'negative'}`}>
                                                {asset.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                                {asset.change}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sidebar Cards */}
                <div className="portfolio-sidebar">

                    <div className="dashboard-card distribution-card">
                        <h3>Asset Distribution</h3>
                        <div className="chart-placeholder">
                            {/* Simulated donut chart */}
                            <svg viewBox="0 0 100 100" className="donut-chart">
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#00d4ff" strokeWidth="12" strokeDasharray="180 251" />
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#8b5cf6" strokeWidth="12" strokeDasharray="40 251" strokeDashoffset="-180" />
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#ffd700" strokeWidth="12" strokeDasharray="31 251" strokeDashoffset="-220" />
                                <text x="50" y="55" textAnchor="middle" className="chart-center-text">Assets</text>
                            </svg>
                        </div>
                        <div className="legend">
                            <div className="legend-item"><span className="dot btc"></span> BTC (72%)</div>
                            <div className="legend-item"><span className="dot eth"></span> ETH (16%)</div>
                            <div className="legend-item"><span className="dot sol"></span> Other (12%)</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Portfolio
