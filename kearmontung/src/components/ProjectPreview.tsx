import { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProjectPreview.css';

const previewImages = [
    'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&auto=format&fit=crop&q=80',
];

const ProjectPreview = () => {
    const [hovered, setHovered] = useState(false);

    return (
        <section className="project-preview">
            <div className="container">
                <div className="project-preview-inner fade-in">
                    {/* Left — Text + CTA */}
                    <div className="project-preview-text">
                        <span className="section-label">Portfolio</span>
                        <h2>See what we've built<span className="text-orange">.</span></h2>
                        <p>
                            Real projects, real results. Take a look at some of the work
                            we've delivered for our clients.
                        </p>
                        <Link
                            to="/portfolio"
                            className="btn-primary"
                            onMouseEnter={() => setHovered(true)}
                            onMouseLeave={() => setHovered(false)}
                        >
                            View Our Portfolio <span>→</span>
                        </Link>
                    </div>

                    {/* Right — Stacked card deck */}
                    <div className={`project-preview-stack ${hovered ? 'fanned' : ''}`}>
                        {previewImages.map((src, i) => (
                            <div key={i} className={`stack-card stack-card-${i}`}>
                                <img src={src} alt={`Project ${i + 1}`} loading="lazy" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectPreview;
