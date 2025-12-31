import './HowItWorks.css';

const HowItWorks = () => {
    const steps = [
        {
            number: '01',
            icon: '📝',
            title: 'Register',
            description: 'Choose an account type and submit your application. Get verified in minutes with our streamlined process.'
        },
        {
            number: '02',
            icon: '💳',
            title: 'Fund',
            description: 'Fund your account using a wide range of funding methods including cards, bank transfer, and crypto.'
        },
        {
            number: '03',
            icon: '📊',
            title: 'Trade',
            description: 'Access 180+ instruments across all asset classes on our powerful trading platform.'
        }
    ];

    return (
        <section className="how-it-works section">
            <div className="container">
                <div className="how-header">
                    <span className="section-label">Getting Started</span>
                    <h2 className="section-title">
                        Fast Account Opening in <span className="text-gradient">3 Simple Steps</span>
                    </h2>
                    <p className="section-description">
                        Connect with over 5 million investors in the world's leading investment network
                    </p>
                </div>

                <div className="steps-container">
                    <div className="steps-line"></div>

                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <div key={step.number} className="step-card">
                                <div className="step-number-badge">
                                    <span>{step.number}</span>
                                </div>
                                <div className="step-icon">
                                    <span>{step.icon}</span>
                                </div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-description">{step.description}</p>

                                {index < steps.length - 1 && (
                                    <div className="step-connector">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="how-cta">
                    <a href="#signup" className="btn btn-primary btn-lg">
                        Start Your Journey
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
