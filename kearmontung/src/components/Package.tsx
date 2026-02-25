import { useState } from 'react';
import './Package.css';

interface PackageItem {
    tier: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    highlighted?: boolean;
}

interface ServicePackages {
    service: string;
    packages: PackageItem[];
}

const servicePackages: ServicePackages[] = [
    {
        service: 'Web & App Development',
        packages: [
            {
                tier: 'Starter',
                price: 'Rp 2.5jt',
                period: '/ project',
                description: 'A solid starting point for small businesses going digital.',
                features: [
                    'Landing page (1 page)',
                    'Responsive design',
                    'Domain & hosting setup',
                    'Up to 2 revisions',
                    'Delivery in 7 business days',
                ],
            },
            {
                tier: 'Professional',
                price: 'Rp 7.5jt',
                period: '/ project',
                description: 'Multi-page websites with custom design and CMS.',
                features: [
                    'Multi-page website (up to 5)',
                    'UI/UX custom design',
                    'CMS integration',
                    'SEO optimization',
                    'Up to 5 revisions',
                    'Delivery in 14 business days',
                    '30-day support',
                ],
                highlighted: true,
            },
            {
                tier: 'Enterprise',
                price: 'Custom',
                period: '',
                description: 'Full-scale web apps and mobile applications.',
                features: [
                    'Web app / mobile app',
                    'System architecture design',
                    'Cloud infrastructure setup',
                    'API development & integration',
                    'Dedicated project manager',
                    'Unlimited revisions',
                    'Priority support 24/7',
                ],
            },
        ],
    },
    {
        service: 'UI/UX Design',
        packages: [
            {
                tier: 'Essential',
                price: 'Rp 1.5jt',
                period: '/ project',
                description: 'Quick design refreshes and simple interface work.',
                features: [
                    'Wireframes (up to 3 screens)',
                    'Basic style guide',
                    'Mobile-first approach',
                    'Up to 2 revisions',
                    'Delivery in 5 business days',
                ],
            },
            {
                tier: 'Premium',
                price: 'Rp 5jt',
                period: '/ project',
                description: 'Full design systems with prototyping and testing.',
                features: [
                    'Complete UI/UX design (up to 10 screens)',
                    'Interactive Figma prototype',
                    'Design system & components',
                    'Usability testing',
                    'Up to 4 revisions',
                    'Delivery in 10 business days',
                    '14-day support',
                ],
                highlighted: true,
            },
            {
                tier: 'Studio',
                price: 'Custom',
                period: '',
                description: 'End-to-end design partnership for complex products.',
                features: [
                    'Unlimited screens',
                    'User research & personas',
                    'Full design system',
                    'A/B testing setup',
                    'Brand identity integration',
                    'Unlimited revisions',
                    'Dedicated design lead',
                ],
            },
        ],
    },
    {
        service: 'AI Automation',
        packages: [
            {
                tier: 'Lite',
                price: 'Rp 3jt',
                period: '/ project',
                description: 'Simple automation for repetitive business tasks.',
                features: [
                    'Workflow automation (1 process)',
                    'Chatbot integration',
                    'Basic data processing',
                    'Up to 2 revisions',
                    'Delivery in 7 business days',
                ],
            },
            {
                tier: 'Advanced',
                price: 'Rp 10jt',
                period: '/ project',
                description: 'Custom AI solutions with ML model integration.',
                features: [
                    'Custom ML model development',
                    'Multi-process automation',
                    'NLP & text analysis',
                    'Dashboard & analytics',
                    'API integration',
                    'Delivery in 21 business days',
                    '30-day support',
                ],
                highlighted: true,
            },
            {
                tier: 'Scale',
                price: 'Custom',
                period: '',
                description: 'Enterprise-grade AI infrastructure and strategy.',
                features: [
                    'AI strategy consulting',
                    'Custom neural network training',
                    'Real-time data pipeline',
                    'Cloud GPU infrastructure',
                    'Dedicated AI engineer',
                    'Unlimited iterations',
                    'Priority support 24/7',
                ],
            },
        ],
    },
];

const serviceNames = servicePackages.map(sp => sp.service);

export default function Package() {
    const [activeService, setActiveService] = useState(serviceNames[0]);

    const currentPackages = servicePackages.find(
        sp => sp.service === activeService
    )?.packages ?? [];

    return (
        <section className="package-section" id="package">
            <div className="container">
                <span className="section-label fade-in">PRICING</span>
                <h2 className="section-heading fade-in fade-in-delay-1">
                    Choose the <span className="text-orange">Right Plan</span>
                </h2>
                <p className="section-subheading fade-in fade-in-delay-2">
                    We offer flexible solutions tailored to your needs and budget.
                </p>

                {/* Service tabs */}
                <div className="package-tabs fade-in">
                    {serviceNames.map(name => (
                        <button
                            key={name}
                            className={`package-tab ${activeService === name ? 'package-tab--active' : ''}`}
                            onClick={() => setActiveService(name)}
                        >
                            <span className="package-tab-label">{name}</span>
                            <div className="package-tab-bg" />
                        </button>
                    ))}
                </div>

                {/* Cards */}
                <div className="package-grid" key={activeService}>
                    {currentPackages.map((pkg, index) => (
                        <div
                            key={index}
                            className={`package-card ${pkg.highlighted ? 'package-card--highlighted' : ''}`}
                        >
                            {pkg.highlighted && (
                                <div className="package-badge">MOST POPULAR</div>
                            )}

                            <div className="package-header">
                                <span className="package-tier">{pkg.tier}</span>
                                <p className="package-desc">{pkg.description}</p>
                            </div>

                            <div className="package-price-block">
                                <span className="package-price">{pkg.price}</span>
                                {pkg.period && (
                                    <span className="package-period">{pkg.period}</span>
                                )}
                            </div>

                            <button className="package-cta">
                                {pkg.highlighted ? 'Get Started' : 'Contact Us'}
                            </button>

                            <div className="package-divider" />

                            <ul className="package-features">
                                {pkg.features.map((feature, i) => (
                                    <li key={i}>
                                        <svg
                                            className="check-icon"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M16.6667 5L7.50004 14.1667L3.33337 10"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
