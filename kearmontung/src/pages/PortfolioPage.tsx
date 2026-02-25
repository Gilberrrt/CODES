import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PortfolioPage.css';

interface Project {
    title: string;
    category: string;
    image: string;
    description: string;
    tags: string[];
}

const projects: Project[] = [
    {
        title: 'E-Commerce Platform',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&auto=format&fit=crop&q=80',
        description: 'A modern online store with integrated payment systems, real-time inventory, and multi-vendor support.',
        tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    },
    {
        title: 'Analytics Dashboard',
        category: 'UI/UX Design',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
        description: 'Real-time business intelligence dashboard with interactive charts and automated reporting.',
        tags: ['React', 'D3.js', 'Figma'],
    },
    {
        title: 'Food Delivery App',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80',
        description: 'Cross-platform mobile app with live GPS tracking, seamless ordering, and restaurant management.',
        tags: ['React Native', 'Node.js', 'MongoDB'],
    },
    {
        title: 'AI Chatbot System',
        category: 'AI Automation',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80',
        description: 'Intelligent customer support chatbot with NLP capabilities and seamless CRM integration.',
        tags: ['Python', 'OpenAI', 'FastAPI'],
    },
    {
        title: 'Corporate Website Redesign',
        category: 'UI/UX Design',
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop&q=80',
        description: 'Complete brand overhaul for a Fortune 500 company, including new design system and responsive web presence.',
        tags: ['Figma', 'React', 'GSAP'],
    },
    {
        title: 'Inventory Management System',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=800&auto=format&fit=crop&q=80',
        description: 'Warehouse management platform with barcode scanning, automated reordering, and real-time stock alerts.',
        tags: ['Vue.js', 'Laravel', 'MySQL'],
    },
    {
        title: 'Predictive Maintenance AI',
        category: 'AI Automation',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
        description: 'ML-powered system that predicts equipment failures before they occur, reducing downtime by 60%.',
        tags: ['TensorFlow', 'Python', 'AWS'],
    },
    {
        title: 'Health & Fitness App',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80',
        description: 'Comprehensive wellness platform with workout tracking, nutrition planning, and social features.',
        tags: ['Flutter', 'Firebase', 'Dart'],
    },
    {
        title: 'Brand Identity System',
        category: 'UI/UX Design',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop&q=80',
        description: 'Complete visual identity for a tech startup including logo, typography, color system, and guidelines.',
        tags: ['Illustrator', 'Figma', 'Branding'],
    },
];

const categories = ['All', 'Web Development', 'UI/UX Design', 'AI Automation'];

const PortfolioPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <div className="portfolio-page">
            {/* Hero banner */}
            <section className="portfolio-hero">
                <div className="container">
                    <Link to="/" className="portfolio-back">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                        </svg>
                        Back to Home
                    </Link>
                    <br />
                    <span className="section-label">Our Work</span>
                    <h1 className="portfolio-title">
                        Projects we're<br />proud of<span className="text-orange">.</span>
                    </h1>
                    <p className="portfolio-subtitle">
                        A curated collection of our best work across web development,
                        design, and AI solutions.
                    </p>
                </div>
            </section>

            {/* Filter + Grid */}
            <section className="portfolio-content">
                <div className="container">
                    {/* Filter tabs */}
                    <div className="portfolio-filters">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`portfolio-filter-tab ${activeCategory === cat ? 'portfolio-filter-tab--active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                <span className="portfolio-filter-label">{cat}</span>
                                <div className="portfolio-filter-bg" />
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="portfolio-grid" key={activeCategory}>
                        {filteredProjects.map((project, index) => (
                            <article key={index} className="portfolio-card">
                                <div className="portfolio-card-image">
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    <div className="portfolio-card-hover">
                                        <div className="portfolio-card-hover-icon">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                                <polyline points="15 3 21 3 21 9" />
                                                <line x1="10" y1="14" x2="21" y2="3" />
                                            </svg>
                                            <span>Visit Site</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="portfolio-card-body">
                                    <span className="portfolio-card-category">{project.category}</span>
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>
                                    <div className="portfolio-card-tags">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className="portfolio-card-tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PortfolioPage;
