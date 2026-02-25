import './About.css';
import { Link } from 'react-router-dom';

const phases = [
    {
        number: 1,
        title: 'Planning',
        description: 'Define strategic goals and build a comprehensive project roadmap.',
        filled: false,
    },
    {
        number: 2,
        title: 'Design',
        description: 'Visualize system architecture and craft user-centered interfaces.',
        filled: true,
    },
    {
        number: 3,
        title: 'Development',
        description: 'Build the technical foundation and integrate core features with clean, efficient code.',
        filled: false,
    },
    {
        number: 4,
        title: 'Testing',
        description: 'Validate system performance and eliminate technical gaps for optimal quality.',
        filled: true,
    },
    {
        number: 5,
        title: 'Deployment',
        description: 'Launch the system to production and monitor operations in a live environment.',
        filled: false,
    },
];

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-inner fade-in">
                    {/* Left — About Us content */}
                    <div className="about-content">
                        <span className="section-label">About Us</span>
                        <h2>Technology with purpose.</h2>
                        <p>
                            Kearmontung Solution is an IT consultant firm committed to
                            delivering tailored technology solutions for businesses of all
                            sizes. We combine deep technical expertise with strategic
                            thinking to drive real results.
                        </p>
                        <p>
                            From startups looking to build their digital foundation to
                            enterprises seeking to modernize legacy systems — we partner
                            with you at every stage of your technology journey.
                        </p>
                        {/* <Link to="/portfolio" className="btn-primary">
                            Check Our Work <span>→</span>
                        </Link> */}
                    </div>

                    {/* Vertical divider */}
                    <div className="about-divider"></div>

                    {/* Right — Vertical roadmap */}
                    <div className="about-roadmap">
                        <h3 className="roadmap-title">Development Roadmap</h3>
                        <div className="roadmap-timeline">
                            {/* Vertical connecting line */}
                            <div className="roadmap-line" />

                            {phases.map((phase, index) => (
                                <div key={index} className="roadmap-step">
                                    <div className={`roadmap-circle ${phase.filled ? 'filled' : ''}`}>
                                        <span>{phase.number}</span>
                                    </div>
                                    <div className="roadmap-step-content">
                                        <h4>{phase.title}</h4>
                                        <p>{phase.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
