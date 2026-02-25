import { useState } from 'react';
import './FAQ.css';

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQCategory {
    label: string;
    key: string;
    items: FAQItem[];
}

const faqData: FAQCategory[] = [
    {
        key: 'web-dev',
        label: 'Web & App Development',
        items: [
            {
                question: 'How long does it take to build a website?',
                answer:
                    'It depends on the complexity. A landing page typically takes 5–7 business days, while a multi-page website or custom web app can take 2–6 weeks.',
            },
            {
                question: 'What technologies do you use?',
                answer:
                    'We use modern tech stacks such as React, Next.js, Node.js, and databases like PostgreSQL or MongoDB — tailored to your project needs.',
            },
            {
                question: 'Are the websites you build responsive?',
                answer:
                    'Yes, all of our websites are fully responsive and optimized for desktop, tablet, and mobile devices.',
            },
            {
                question: 'Does it include domain and hosting?',
                answer:
                    'Domain and hosting setup are included in our packages. We can also assist with migration from your previous provider if needed.',
            },
        ],
    },
    {
        key: 'ui-ux',
        label: 'UI/UX Design',
        items: [
            {
                question: 'What is the difference between UI and UX design?',
                answer:
                    'UI (User Interface) focuses on the visual elements such as colors, layout, and typography. UX (User Experience) focuses on the flow and ease of use when interacting with the product.',
            },
            {
                question: 'Is there a revision process?',
                answer:
                    'Absolutely. Every package includes revisions. We also conduct user testing to ensure the design meets your users\' needs.',
            },
            {
                question: 'What deliverables will I receive?',
                answer:
                    'You will receive a complete Figma file with a design system, interactive prototype, and assets ready for developer handoff.',
            },
        ],
    },
    {
        key: 'ai',
        label: 'AI Automation',
        items: [
            {
                question: 'What types of automation can you help with?',
                answer:
                    'We help automate workflows such as AI chatbots, document processing, data pipelines, email automation, and integrations with tools you already use.',
            },
            {
                question: 'Do I need custom training data?',
                answer:
                    'For custom AI solutions, we\'ll help collect and prepare the data. For standard automations, additional training data is usually not required.',
            },
            {
                question: 'How much does AI implementation cost?',
                answer:
                    'Costs vary depending on complexity. The initial consultation is free — we\'ll provide an estimate once we understand your needs.',
            },
        ],
    },
    // {
    //     key: 'system',
    //     label: 'System & Network',
    //     items: [
    //         {
    //             question: 'What infrastructure services do you offer?',
    //             answer:
    //                 'We provide server setup, network configuration, cloud migration (AWS/GCP/Azure), monitoring, and regular maintenance.',
    //         },
    //         {
    //             question: 'Do you offer ongoing support?',
    //             answer:
    //                 'Yes, we offer monthly maintenance packages that include 24/7 monitoring, backups, security patches, and troubleshooting.',
    //         },
    //         {
    //             question: 'How do you handle data security?',
    //             answer:
    //                 'Security is our top priority. We implement best practices such as encryption, firewalls, access control, and regular security audits.',
    //         },
    //     ],
    // },
];

function FAQAccordionItem({ item }: { item: FAQItem }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`faq-card ${isOpen ? 'faq-card--open' : ''}`}>
            <button className="faq-card-trigger" onClick={() => setIsOpen(!isOpen)}>
                <span className="faq-card-question">{item.question}</span>
                <span className="faq-card-icon">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                </span>
            </button>
            <div className="faq-card-body">
                <p>{item.answer}</p>
            </div>
        </div>
    );
}

export default function FAQ() {
    const [activeKey, setActiveKey] = useState(faqData[0].key);
    const activeCategory = faqData.find((c) => c.key === activeKey)!;

    return (
        <section className="faq-section" id="faq">
            <div className="container">
                <div className="faq-header">
                    <span className="section-label">FAQ</span>
                    <h2 className="section-heading">
                        Frequently Asked <span className="text-orange">Questions</span>
                    </h2>
                </div>

                <div className="faq-tabs">
                    {faqData.map((cat) => (
                        <button
                            key={cat.key}
                            className={`faq-tab ${activeKey === cat.key ? 'faq-tab--active' : ''}`}
                            onClick={() => setActiveKey(cat.key)}
                        >
                            <span className="faq-tab-label">{cat.label}</span>
                            <span className="faq-tab-bg" />
                        </button>
                    ))}
                </div>

                <div className="faq-list" key={activeKey}>
                    {activeCategory.items.map((item, index) => (
                        <FAQAccordionItem key={`${activeKey}-${index}`} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
