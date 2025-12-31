import './Features.css';

const Features = () => {
    const features = [
        {
            icon: '📚',
            title: 'Learn',
            subtitle: 'Knowledge to get started',
            items: [
                'FREE Demo Account',
                'Step-by-step tutorials & articles',
                'Online webinars & local seminars',
                'Your own Account Manager'
            ],
            cta: 'Start Learning',
            color: 'blue'
        },
        {
            icon: '📈',
            title: 'Trade',
            subtitle: 'Take your first profit',
            items: [
                'Tight spreads from 0.0 pips',
                'Superfast trade execution',
                'Hi-tech forex trading tools',
                'Ultimate risk protection & security'
            ],
            cta: 'Start Trading',
            color: 'gold'
        },
        {
            icon: '💰',
            title: 'Invest',
            subtitle: 'Choose the best portfolio',
            items: [
                'No need to be experienced',
                'Large number of strategies',
                'Profit whenever Managers earn',
                'Full control of your Investment'
            ],
            cta: 'Start Investing',
            color: 'purple'
        }
    ];

    return (
        <section className="features section" id="trading">
            <div className="container">
                <div className="features-header">
                    <span className="section-label">Our Services</span>
                    <h2 className="section-title">
                        Market Analysis and <span className="text-gradient">Trade Inspiration</span>
                    </h2>
                    <p className="section-description">
                        Everything you need to succeed in the financial markets, from education to execution
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className={`feature-card feature-${feature.color}`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="feature-icon">
                                <span>{feature.icon}</span>
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-subtitle">{feature.subtitle}</p>
                            <ul className="feature-list">
                                {feature.items.map((item, i) => (
                                    <li key={i}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 6L9 17l-5-5" />
                                        </svg>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <a href="#signup" className={`btn btn-feature btn-${feature.color}`}>
                                {feature.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
