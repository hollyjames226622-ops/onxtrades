import './WhyChooseUs.css';

const WhyChooseUs = () => {
    const benefits = [
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
            ),
            title: 'Wide Range of Instruments',
            description: 'Trade with confidence and benefit from the reliability of a trusted broker with a proven record of stability, security and strength.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
            ),
            title: 'Unparalleled Conditions',
            description: 'Trade and invest confidently in top performing assets with our timely trading signals that ensure your profitability from day one.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                </svg>
            ),
            title: 'Globally Licensed & Regulated',
            description: 'Operate under strict regulatory guidelines ensuring your investments are protected with the highest industry standards.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
            ),
            title: 'Committed to Education',
            description: 'Access comprehensive learning resources, webinars, and expert insights to enhance your trading knowledge and skills.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
                </svg>
            ),
            title: 'Regular Contests & Promotions',
            description: 'Participate in exciting trading competitions and benefit from exclusive promotional offers designed for our traders.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
            ),
            title: 'Lightning Fast Execution',
            description: 'Experience ultra-low latency execution with our cutting-edge technology, ensuring your orders are filled at the best prices.'
        }
    ];

    return (
        <section className="why-choose section" id="about">
            <div className="container">
                <div className="why-header">
                    <span className="section-label">Why Us</span>
                    <h2 className="section-title">
                        Why Choose <span className="text-gradient">OnxTrades</span>
                    </h2>
                    <p className="section-description">
                        We offer one-click trading experience with 3,000+ world-renowned markets
                    </p>
                </div>

                <div className="benefits-grid">
                    {benefits.map((benefit, index) => (
                        <div
                            key={benefit.title}
                            className="benefit-card"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="benefit-icon">
                                {benefit.icon}
                            </div>
                            <h3 className="benefit-title">{benefit.title}</h3>
                            <p className="benefit-description">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                <div className="why-cta">
                    <div className="cta-content">
                        <h3 className="cta-title">
                            <span className="text-gold">$4.95</span> Online Stocks, Currencies & Commodities Trades
                        </h3>
                        <p className="cta-description">
                            Stock commissions from €3 on US stocks. Access 19,000+ stocks across core and emerging markets on 36 exchanges worldwide.
                        </p>
                    </div>
                    <a href="#signup" className="btn btn-gold">
                        Learn More
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
