import './Hero.css';

const AnimatedGridBackground = () => {
    const linePositions = [10, 30, 70, 96.5];

    return (
        <div className="hero-animated-bg">
            {/* Animated square grid */}
            <div className="hero-grid" />

            {/* Sweeping horizontal lines */}
            <div className="hero-lines-container">
                {linePositions.map((top, index) => (
                    <div
                        key={index}
                        className="hero-line-wrapper"
                        style={{ top: `${top}%` }}
                    >
                        <div className="hero-line-track">
                            <div
                                className={`hero-line-glow ${index % 2 !== 0 ? 'hero-line-reverse' : ''}`}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Vertical glow lines — framing the content */}
            <div className="hero-vlines-container">
                <div className="hero-vline-wrapper hero-vline-left">
                    <div className="hero-vline-track">
                        <div className="hero-vline-glow" />
                    </div>
                </div>
                <div className="hero-vline-wrapper hero-vline-right">
                    <div className="hero-vline-track">
                        <div className="hero-vline-glow hero-vline-reverse" />
                    </div>
                </div>
            </div>

            {/* <div className="hero-corner-lines">
                <svg
                    className="hero-corner-svg hero-corner-left"
                    viewBox="0 0 40 60"
                    stroke="#ff9500"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="50"
                >
                    <path d="M120 0 L20 0 Q0 0 0 20 L0 60" />
                </svg>
                <svg
                    className="hero-corner-svg hero-corner-right"
                    viewBox="0 0 40 60"
                    stroke="#ff9500"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="50"
                >
                    <path d="M120 0 L20 0 Q0 0 0 20 L0 60" />
                </svg>
            </div> */}

            {/* Bottom fade to black */}
            <div className="hero-bg-fade" />
        </div>
    );
};

const Hero = () => {

    return (
        <section className="hero">
            <AnimatedGridBackground />

            <div className="container hero-inner">
                {/* Left — Content */}
                <div className="hero-content fade-in">
                    <div className="hero-tag">
                        <span className="hero-tag-dot"></span>
                        IT Consultant
                    </div>

                    <h1 className="hero-title">
                        Your digital<br />
                        <span className="highlight">IT Solutions</span><br />

                    </h1>

                    <p className="hero-description">
                        Kearmontung Solution helps businesses transform through
                        cutting-edge technology, strategic consulting, and
                        reliable infrastructure.
                    </p>

                    {/* <div className="hero-actions">
                        <button className="btn-primary">
                            Start a Project
                            <span>→</span>
                        </button>
                        <button className="btn-outline">
                            Our Services
                        </button>
                    </div> */}

                    <div className="hero-stats fade-in fade-in-delay-2">
                        <div className="hero-stat">
                            <div className="hero-stat-value">50+</div>
                            <div className="hero-stat-label">Projects Delivered</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-value">99%</div>
                            <div className="hero-stat-label">Client Satisfaction</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-value">24/7</div>
                            <div className="hero-stat-label">Support Available</div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
