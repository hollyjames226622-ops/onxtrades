import './Pricing.css';

const Pricing = () => {
    const plans = [
        {
            name: 'Starter Account',
            price: '500',
            currency: '£',
            description: 'Perfect for beginners starting their trading journey',
            features: [
                { text: 'Min. deposit: £500', included: true },
                { text: 'Expected profit: £3,500 - £5,000', included: true },
                { text: 'Highly-regarded trader education', included: true },
                { text: 'Advanced risk management', included: true },
                { text: 'Tax-free spread betting profits', included: true },
                { text: 'Priority support', included: false },
                { text: 'Personal account manager', included: false }
            ],
            popular: false,
            color: 'blue'
        },
        {
            name: 'Classic Account',
            price: '5,000',
            currency: '£',
            description: 'Tighter spreads and enhanced trading tools',
            features: [
                { text: 'Min. deposit: £5,000', included: true },
                { text: 'Expected profit: £45,000 - £50,000', included: true },
                { text: 'Expert news & analysis', included: true },
                { text: 'Competitive spreads', included: true },
                { text: 'Advanced trading tools', included: true },
                { text: 'Tax-free spread betting', included: true },
                { text: 'Priority support', included: true }
            ],
            popular: true,
            color: 'gold'
        },
        {
            name: 'Platinum',
            price: '10,000',
            currency: '£',
            description: 'Full executive benefits for serious traders',
            features: [
                { text: 'Min. deposit: £10,000', included: true },
                { text: 'Expected profit: £99,999+', included: true },
                { text: 'Full Executive benefits', included: true },
                { text: 'Highly-regarded trader education', included: true },
                { text: 'Advanced risk management', included: true },
                { text: 'Personal account manager', included: true },
                { text: 'VIP priority support', included: true }
            ],
            popular: false,
            color: 'purple'
        },
        {
            name: 'Forex Signals',
            price: '99',
            currency: '£',
            period: '/month',
            description: 'Professional signals for any broker',
            features: [
                { text: 'Up to 10 signals/day', included: true },
                { text: '95% success rate', included: true },
                { text: '24/7 support', included: true },
                { text: 'Advanced trading tools', included: true },
                { text: 'Pay using bitcoin', included: true },
                { text: 'Use any broker', included: true },
                { text: 'Telegram delivery', included: true }
            ],
            popular: false,
            color: 'green'
        }
    ];

    return (
        <section className="pricing section" id="pricing">
            <div className="container">
                <div className="pricing-header">
                    <span className="section-label">Pricing Plans</span>
                    <h2 className="section-title">
                        Complete Package for <span className="text-gradient">Every Trader</span>
                    </h2>
                    <p className="section-description">
                        Choose the perfect account type that matches your trading goals and experience level
                    </p>
                </div>

                <div className="pricing-grid">
                    {plans.map((plan, index) => (
                        <div
                            key={plan.name}
                            className={`pricing-card ${plan.popular ? 'popular' : ''} pricing-${plan.color}`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {plan.popular && (
                                <div className="popular-badge">Most Popular</div>
                            )}

                            <div className="pricing-card-header">
                                <h3 className="plan-name">{plan.name}</h3>
                                <p className="plan-description">{plan.description}</p>
                                <div className="plan-price">
                                    <span className="currency">{plan.currency}</span>
                                    <span className="amount">{plan.price}</span>
                                    {plan.period && <span className="period">{plan.period}</span>}
                                </div>
                            </div>

                            <div className="pricing-card-body">
                                <ul className="plan-features">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className={feature.included ? 'included' : 'excluded'}>
                                            {feature.included ? (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M20 6L9 17l-5-5" />
                                                </svg>
                                            ) : (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M18 6L6 18M6 6l12 12" />
                                                </svg>
                                            )}
                                            <span>{feature.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="pricing-card-footer">
                                <a
                                    href="#signup"
                                    className={`btn ${plan.popular ? 'btn-gold' : 'btn-secondary'} btn-full`}
                                >
                                    Open Account
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="pricing-features">
                    <div className="pricing-feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                        <span>Enhanced Tools</span>
                    </div>
                    <div className="pricing-feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 4v16M6.5 17H20V4H6.5A2.5 2.5 0 014 6.5V17" />
                        </svg>
                        <span>Trading Guides</span>
                    </div>
                    <div className="pricing-feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                        <span>Fast Execution</span>
                    </div>
                    <div className="pricing-feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                        <span>Less Commission</span>
                    </div>
                    <div className="pricing-feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                        </svg>
                        <span>Globally Licensed</span>
                    </div>
                    <div className="pricing-feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0110 0v4" />
                        </svg>
                        <span>Fund Security</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
