import { useState, useEffect, useRef } from 'react';
import './MarketAnalysis.css';

const MarketAnalysis = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const quotes = [
        { pair: 'EUR/USD', price: '1.0892', change: '+0.15%', positive: true },
        { pair: 'GBP/USD', price: '1.2654', change: '+0.22%', positive: true },
        { pair: 'USD/JPY', price: '149.82', change: '-0.08%', positive: false },
        { pair: 'XAU/USD', price: '2,045.30', change: '+0.45%', positive: true },
        { pair: 'BTC/USD', price: '43,250', change: '+2.34%', positive: true },
        { pair: 'ETH/USD', price: '2,285', change: '+1.87%', positive: true }
    ];

    const stats = [
        { value: '<7.12', unit: 'ms', label: 'Execution Speed' },
        { value: '12', unit: '+', label: 'Trading Platforms' },
        { value: '>12,000', unit: '', label: 'Trading Instruments' }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className="market-analysis section" id="markets" ref={sectionRef}>
            <div className="container">
                <div className="market-header">
                    <span className="section-label">Live Markets</span>
                    <h2 className="section-title">
                        In-Depth Daily <span className="text-gradient">Market Analysis</span>
                    </h2>
                    <p className="section-description">
                        Get timely news & analysis from top financial experts
                    </p>
                </div>

                <div className="market-content">
                    <div className="quotes-panel">
                        <div className="panel-header">
                            <h3>Live FX & Spot Metal Quotes</h3>
                            <div className="live-indicator">
                                <span className="dot"></span>
                                <span>Live</span>
                            </div>
                        </div>

                        <div className="quotes-grid">
                            {quotes.map((quote, index) => (
                                <div
                                    key={quote.pair}
                                    className={`quote-card ${isVisible ? 'animate' : ''}`}
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="quote-pair">{quote.pair}</div>
                                    <div className="quote-price">{quote.price}</div>
                                    <div className={`quote-change ${quote.positive ? 'positive' : 'negative'}`}>
                                        {quote.change}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="market-stats-panel">
                        <div className="stats-intro">
                            <p>
                                We help our customers engage investors so their companies can grow.
                                Our customers look to us as guides, and we weave our deep expertise into our services.
                            </p>
                        </div>

                        <div className="market-stats-grid">
                            {stats.map((stat, index) => (
                                <div
                                    key={stat.label}
                                    className={`market-stat ${isVisible ? 'animate' : ''}`}
                                    style={{ animationDelay: `${300 + index * 150}ms` }}
                                >
                                    <div className="stat-number">
                                        <span className="value">{stat.value}</span>
                                        <span className="unit">{stat.unit}</span>
                                    </div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="market-badges">
                            <div className="badge">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                                <span>Secure Trading</span>
                            </div>
                            <div className="badge">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 6v6l4 2" />
                                </svg>
                                <span>24/7 Support</span>
                            </div>
                            <div className="badge">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                                </svg>
                                <span>Fast Execution</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MarketAnalysis;
