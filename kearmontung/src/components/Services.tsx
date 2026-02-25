import './Services.css';

interface Service {
    title: string;
    description: string;
    icon: React.ReactNode;
    locked?: boolean;
}

const services: Service[] = [
    {
        title: 'Web & App Development',
        description:
            'Custom web applications, responsive websites, and mobile solutions built with modern frameworks and best practices.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
        ),
    },
    {
        title: 'UI/UX Design',
        description:
            'User-centered interface design, wireframing, prototyping, and usability testing to craft intuitive digital experiences.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                <path d="M2 2l7.586 7.586"></path>
                <circle cx="11" cy="11" r="2"></circle>
            </svg>
        ),
    },
    {
        title: 'AI Automation',
        description:
            'Intelligent automation solutions powered by machine learning and AI to streamline workflows and boost operational efficiency.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.4V11h3a3 3 0 0 1 3 3v1.5a2.5 2.5 0 0 1 0 5V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-.5a2.5 2.5 0 0 1 0-5V14a3 3 0 0 1 3-3h3V9.4A4 4 0 0 1 12 2z"></path>
                <circle cx="9" cy="17" r="1"></circle>
                <circle cx="15" cy="17" r="1"></circle>
            </svg>
        ),
    },
    {
        title: 'System & Network',
        description:
            'End-to-end system architecture, network infrastructure setup, monitoring, and maintenance for reliable enterprise operations.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
            </svg>
        ),
        locked: true,
    },
];

const LockIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const Services = () => {
    return (
        <section id="services" className="services">
            <div className="container">
                <div className="services-header fade-in">
                    <span className="section-label">What We Do</span>
                    <h2>Services built for growth.</h2>
                    <p>
                        End-to-end technology services designed to accelerate your
                        digital transformation.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`service-card fade-in fade-in-delay-${index + 1} ${service.locked ? 'service-card--locked' : ''}`}
                        >
                            {/* Orbiting "COMING SOON" text for locked cards */}
                            {service.locked && (
                                <div className="locked-orbit">
                                    <span className="locked-orbit-edge locked-orbit-top">
                                        COMING SOON • COMING SOON • COMING SOON •
                                    </span>
                                    <span className="locked-orbit-edge locked-orbit-bottom">
                                        COMING SOON • COMING SOON • COMING SOON •
                                    </span>
                                    <span className="locked-orbit-edge locked-orbit-left">
                                        COMING SOON • COMING SOON •
                                    </span>
                                    <span className="locked-orbit-edge locked-orbit-right">
                                        COMING SOON • COMING SOON •
                                    </span>
                                </div>
                            )}

                            <span className="service-number">0{index + 1}</span>
                            <div className="service-icon">
                                {service.locked ? <LockIcon /> : service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

