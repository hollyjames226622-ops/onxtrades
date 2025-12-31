import { useState, useEffect, useRef } from 'react';
import './Stats.css';

const Stats = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const stats = [
        { value: 324978126, label: 'Trading Volume', prefix: '$', suffix: '+' },
        { value: 180, label: 'Markets Available', suffix: '+' },
        { value: 320000, label: 'Active Traders', suffix: '+' },
        { value: 98, label: 'Countries Covered', suffix: '' }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const formatNumber = (num) => {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K';
        }
        return num.toString();
    };

    const AnimatedCounter = ({ value, prefix = '', suffix = '' }) => {
        const [count, setCount] = useState(0);

        useEffect(() => {
            if (!isVisible) return;

            const duration = 2000;
            const steps = 60;
            const stepValue = value / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += stepValue;
                if (current >= value) {
                    setCount(value);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);

            return () => clearInterval(timer);
        }, [isVisible, value]);

        return (
            <span className="stat-value">
                {prefix}{formatNumber(count)}{suffix}
            </span>
        );
    };

    return (
        <section className="stats section" ref={sectionRef}>
            <div className="stats-bg">
                <div className="stats-gradient"></div>
                <div className="stats-pattern"></div>
            </div>

            <div className="container">
                <div className="stats-content">
                    <div className="stats-info">
                        <span className="section-label">Our Impact</span>
                        <h2 className="section-title">
                            We are committed to meeting your <span className="text-gradient">CFD and FX</span> trading needs
                        </h2>
                        <p className="section-description">
                            We help your money grow by putting it to work. Our experts ensure not only that your funds are working,
                            but are carefully planned and strategically diversified for optimal risk management. We ensure transparent
                            returns with favorable management fees.
                        </p>
                        <a href="#signup" className="btn btn-primary">
                            Get Started Now
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>

                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className={`stat-card ${isVisible ? 'animate' : ''}`}
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                <AnimatedCounter
                                    value={stat.value}
                                    prefix={stat.prefix}
                                    suffix={stat.suffix}
                                />
                                <span className="stat-label">{stat.label}</span>
                                <div className="stat-glow"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
