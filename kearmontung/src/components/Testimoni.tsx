import { useMemo } from 'react';
import './Testimoni.css';

type CardT = {
    image: string;
    name: string;
    handle: string;
    review: string;
};

const testimonials: CardT[] = [
    {
        image: '/img/ig joko.jpg',
        name: 'Joko',
        handle: '@joko111',
        review: 'Kearmontung transformed our entire digital infrastructure. Their team delivered beyond expectations.',
    },
    {
        image: '/img/ig budi.jpg',
        name: 'Budi Santoso',
        handle: '@budisantoso',
        review: 'Professional, responsive, and incredibly skilled. Our web platform has never performed better.',
    },
    {
        image: '/img/ig brenda.jpg',
        name: 'Brenda Calista Hariyanto',
        handle: '@Brendaa',
        review: 'From planning to deployment, the entire process was seamless. Highly recommend their consulting services.',
    },
    {
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=60',
        name: 'Esther Mercy',
        handle: '@esthermercy',
        review: 'Their cybersecurity audit uncovered critical vulnerabilities we never knew existed. Saved our business.',
    },
    {
        image: '/img/ig daniel.jpg',
        name: 'Huang Xiao Ho',
        handle: '@Daniel',
        review: 'The cloud migration was flawless. Zero downtime and our costs dropped by 40%. Exceptional work.',
    },
    {
        image: '/img/ig json.jpg',
        name: 'Jason Susanto',
        handle: '@Forsaken',
        review: 'Kearmontung built our mobile app from scratch in record time. Quality code, beautiful design.',
    },
];

const VerifyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 48 48" className="verify-icon">
        <polygon
            fill="#FF6B00"
            points="29.62,3 33.053,8.308 39.367,8.624 39.686,14.937 44.997,18.367 42.116,23.995 45,29.62 39.692,33.053 39.376,39.367 33.063,39.686 29.633,44.997 24.005,42.116 18.38,45 14.947,39.692 8.633,39.376 8.314,33.063 3.003,29.633 5.884,24.005 3,18.38 8.308,14.947 8.624,8.633 14.937,8.314 18.367,3.003 23.995,5.884"
        />
        <polygon
            fill="#000"
            points="21.396,31.255 14.899,24.76 17.021,22.639 21.428,27.046 30.996,17.772 33.084,19.926"
        />
    </svg>
);

const Card = ({ card }: { card: CardT }) => (
    <div className="testi-card">
        <div className="testi-card-header">
            <img className="testi-avatar" src={card.image} alt={card.name} />
            <div className="testi-info">
                <div className="testi-name-row">
                    <p className="testi-name">{card.name}</p>
                    <VerifyIcon />
                </div>
                <span className="testi-handle">{card.handle}</span>
            </div>
        </div>
        <p className="testi-review">{card.review}</p>
    </div>
);

const MarqueeRow = ({ data, reverse = false }: { data: CardT[]; reverse?: boolean }) => {
    const doubled = useMemo(() => [...data, ...data], [data]);

    return (
        <div className="marquee-row">
            <div className="marquee-fade marquee-fade-left" />
            <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
                {doubled.map((card, i) => (
                    <Card key={i} card={card} />
                ))}
            </div>
            <div className="marquee-fade marquee-fade-right" />
        </div>
    );
};

const Testimoni = () => {
    const row1 = testimonials.slice(0, 4);
    const row2 = [...testimonials.slice(2), ...testimonials.slice(0, 2)];

    return (
        <section id="testimoni" className="testimoni">
            <div className="container">
                <div className="testimoni-header fade-in">
                    <span className="section-label">Testimony</span>
                    <h2>What our clients say.</h2>
                    <p>
                        Trusted by businesses across industries to deliver exceptional
                        technology solutions.
                    </p>
                </div>
            </div>

            <div className="testimoni-marquee fade-in fade-in-delay-2">
                <MarqueeRow data={row1} />
                <MarqueeRow data={row2} reverse />
            </div>
        </section>
    );
};

export default Testimoni;
