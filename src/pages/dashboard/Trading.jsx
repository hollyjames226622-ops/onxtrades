import { TrendingUp, ArrowUp, ArrowDown, Search, Filter } from 'lucide-react'
import { useState } from 'react'
import './Trading.css'

const Trading = () => {
    const [selectedAsset, setSelectedAsset] = useState('BTC/USD')

    const markets = [
        { pair: 'BTC/USD', price: '42,430.50', change: '+2.4%', positive: true },
        { pair: 'ETH/USD', price: '2,210.80', change: '+1.8%', positive: true },
        { pair: 'SOL/USD', price: '98.40', change: '-0.5%', positive: false },
        { pair: 'XAU/USD', price: '2,040.20', change: '+0.2%', positive: true },
    ]

    return (
        <div className="trading-container animate-fade-in">
            {/* Market Watch */}
            <div className="market-watch dashboard-card">
                <div className="section-header">
                    <h3>Market Watch</h3>
                    <div className="market-search">
                        <Search size={14} />
                        <input type="text" placeholder="Search..." />
                    </div>
                </div>
                <div className="market-list">
                    {markets.map((m) => (
                        <div
                            key={m.pair}
                            className={`market-pair-item ${selectedAsset === m.pair ? 'active' : ''}`}
                            onClick={() => setSelectedAsset(m.pair)}
                        >
                            <div className="pair-info">
                                <span className="pair-name">{m.pair}</span>
                                <span className="pair-price">{m.price}</span>
                            </div>
                            <div className={`pair-change ${m.positive ? 'positive' : 'negative'}`}>
                                {m.change}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Terminal */}
            <div className="trading-terminal">
                <div className="terminal-header dashboard-card">
                    <div className="asset-details">
                        <div className="asset-main">
                            <h2>{selectedAsset}</h2>
                            <span className="current-price">$42,430.50</span>
                        </div>
                        <div className="price-stats">
                            <div className="stat">
                                <span className="label">24h High</span>
                                <span className="value">$43,200.00</span>
                            </div>
                            <div className="stat">
                                <span className="label">24h Low</span>
                                <span className="value">$41,500.00</span>
                            </div>
                            <div className="stat">
                                <span className="label">24h Volume</span>
                                <span className="value">12.4B</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Big Chart Area */}
                <div className="terminal-chart dashboard-card">
                    <div className="chart-controls">
                        <div className="timeframes">
                            {['1H', '4H', '1D', '1W', '1M'].map(tf => (
                                <button key={tf} className={tf === '1D' ? 'active' : ''}>{tf}</button>
                            ))}
                        </div>
                        <div className="chart-types">
                            <button className="active">Candles</button>
                            <button>Line</button>
                        </div>
                    </div>
                    <div className="chart-visual">
                        {/* Simulation of a trading chart */}
                        <svg viewBox="0 0 800 300" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="tradingGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="rgba(0, 212, 255, 0.2)" />
                                    <stop offset="100%" stopColor="rgba(0, 212, 255, 0)" />
                                </linearGradient>
                            </defs>
                            <path
                                d="M0 250 L50 240 L100 220 L150 230 L200 200 L250 210 L300 180 L350 160 L400 170 L450 140 L500 150 L550 120 L600 100 L650 110 L700 80 L750 90 L800 60"
                                fill="none"
                                stroke="var(--color-accent-primary)"
                                strokeWidth="2"
                            />
                            <path
                                d="M0 250 L50 240 L100 220 L150 230 L200 200 L250 210 L300 180 L350 160 L400 170 L450 140 L500 150 L550 120 L600 100 L650 110 L700 80 L750 90 L800 60 L800 300 L0 300 Z"
                                fill="url(#tradingGradient)"
                            />
                            {/* Grid Lines */}
                            {[...Array(6)].map((_, i) => (
                                <line key={i} x1="0" y1={i * 50} x2="800" y2={i * 50} stroke="rgba(255,255,255,0.05)" />
                            ))}
                        </svg>
                    </div>
                </div>

                {/* Order History */}
                <div className="terminal-orders dashboard-card">
                    <div className="section-header">
                        <h3>Recent Orders</h3>
                    </div>
                    <table className="orders-table">
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Asset</th>
                                <th>Price</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="type-buy">Buy</td>
                                <td>BTC</td>
                                <td>$42,100</td>
                                <td>0.05</td>
                                <td><span className="status-filled">Filled</span></td>
                            </tr>
                            <tr>
                                <td className="type-sell">Sell</td>
                                <td>ETH</td>
                                <td>$2,250</td>
                                <td>2.0</td>
                                <td><span className="status-filled">Filled</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Panel */}
            <div className="order-panel dashboard-card">
                <div className="order-tabs">
                    <button className="active" style={{ width: '100%', cursor: 'default' }}>Sell</button>
                </div>
                <div className="order-types">
                    <button className="active">Limit</button>
                    <button>Market</button>
                </div>
                <div className="order-form">
                    <div className="input-field">
                        <label>Price</label>
                        <div className="input-with-label">
                            <input type="text" defaultValue="42430.50" />
                            <span>USD</span>
                        </div>
                    </div>
                    <div className="input-field">
                        <label>Amount</label>
                        <div className="input-with-label">
                            <input type="text" placeholder="0.00" />
                            <span>BTC</span>
                        </div>
                    </div>
                    <div className="balance-info">
                        <span>Available: $128,430.50</span>
                    </div>
                    <button className="btn btn-primary btn-full sell-btn">Sell BTC</button>
                </div>
            </div>
        </div>
    )
}

export default Trading
