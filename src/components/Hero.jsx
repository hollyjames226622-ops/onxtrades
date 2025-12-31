import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    const slides = [
        {
            title: "Get More Freedom",
            highlight: "in the Markets",
            description: "Trade Cryptocurrencies, Stock Indices, Commodities and Forex from a single account with industry-leading technology.",
            cta: "Start Trading"
        },
        {
            title: "Let Top Traders",
            highlight: "Do the Job for You",
            description: "Copy trading allows you to automatically replicate top-performing traders and achieve exceptional returns effortlessly.",
            cta: "Start Copying"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [slides.length]);

    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <div className="hero-gradient"></div>
                <div className="hero-particles">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="particle" style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 10}s`
                        }}></div>
                    ))}
                </div>
                <div className="hero-grid"></div>
            </div>

            <div className="hero-container">
                <div className="hero-content">
                    <div className="hero-badge animate-fade-in-down">
                        <span className="badge-icon">🚀</span>
                        <span>Trusted by 300,000+ traders worldwide</span>
                    </div>

                    <div className="hero-slides">
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                className={`hero-slide ${activeSlide === index ? 'active' : ''}`}
                            >
                                <h1 className="hero-title">
                                    {slide.title} <br />
                                    <span className="text-gradient">{slide.highlight}</span>
                                </h1>
                                <p className="hero-description">{slide.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="hero-actions">
                        <Link to="/signup" className="btn btn-primary btn-lg">
                            {slides[activeSlide].cta}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                        <Link to="/login" className="btn btn-secondary btn-lg">
                            Login Account
                        </Link>
                    </div>

                    <div className="hero-disclaimer">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                        </svg>
                        <span>Trading in Forex/CFDs is highly speculative and carries a high level of risk.</span>
                    </div>

                    <div className="hero-slide-indicators">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator ${activeSlide === index ? 'active' : ''}`}
                                onClick={() => setActiveSlide(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-card animate-float">
                        <div className="card-glow"></div>
                        <div className="trading-chart">
                            <div className="chart-header">
                                <span className="chart-pair">EUR/USD</span>
                                <span className="chart-change positive">+2.45%</span>
                            </div>
                            <div className="chart-graph">
                                <svg viewBox="0 0 200 80" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="rgba(0, 212, 255, 0.3)" />
                                            <stop offset="100%" stopColor="rgba(0, 212, 255, 0)" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M0 60 L20 55 L40 45 L60 50 L80 35 L100 40 L120 25 L140 30 L160 20 L180 15 L200 10"
                                        fill="none"
                                        stroke="url(#logoGradient)"
                                        strokeWidth="2"
                                    />
                                    <path
                                        d="M0 60 L20 55 L40 45 L60 50 L80 35 L100 40 L120 25 L140 30 L160 20 L180 15 L200 10 L200 80 L0 80 Z"
                                        fill="url(#chartGradient)"
                                    />
                                </svg>
                            </div>
                            <div className="chart-footer">
                                <div className="chart-stat">
                                    <span className="stat-label">Open</span>
                                    <span className="stat-value">1.0856</span>
                                </div>
                                <div className="chart-stat">
                                    <span className="stat-label">High</span>
                                    <span className="stat-value">1.0912</span>
                                </div>
                                <div className="chart-stat">
                                    <span className="stat-label">Low</span>
                                    <span className="stat-value">1.0834</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="floating-stats">
                        <div className="floating-stat stat-1">
                            <span className="stat-icon">📈</span>
                            <span className="stat-text">+$12,450</span>
                        </div>
                        <div className="floating-stat stat-2">
                            <span className="stat-icon">⚡</span>
                            <span className="stat-text">0.02ms execution</span>
                        </div>
                        <div className="floating-stat stat-3">
                            <span className="stat-icon">🌍</span>
                            <span className="stat-text">180+ Markets</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
};

export default Hero;
