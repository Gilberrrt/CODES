import './Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer id="contact" className="footer">
            <div className="container">
                {/* Top section */}
                <div className="footer-top">
                    {/* Brand */}
                    <div className="footer-brand">
                        <a href="#" className="footer-logo">
                            Kearmontung<span className="text-orange">.</span>
                        </a>
                        <p className="footer-tagline">
                            Technology solutions built to accelerate your business growth and digital transformation.
                        </p>
                        <div className="footer-socials">
                            <a href="https://www.instagram.com/kearmontung/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                            <a href="https://www.tiktok.com/@kearmontungsolutions_?_r=1&_t=ZS-94Bq5fpF8Cq" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.22 8.22 0 0 0 4.76 1.5V6.83a4.83 4.83 0 0 1-1-.14z" />
                                </svg>
                            </a>
                            <a href="#" aria-label="LinkedIn">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect x="2" y="9" width="4" height="12" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>
                            <a href="mailto:kearmontung@gmail.com" aria-label="Email">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Link columns */}
                    <div className="footer-links">
                        <div className="footer-column">
                            <h5>Navigate</h5>
                            <ul>
                                <li><a href="#">Home</a></li>
                                <li><a href="#services">Services</a></li>
                                <li><a href="#about">About</a></li>
                                <li><a href="#package">Pricing</a></li>
                                <li><a href="#faq">FAQ</a></li>
                                <li><a href="#testimoni">Testimonials</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h5>Services</h5>
                            <ul>
                                <li><a href="#services">Web & App Development</a></li>
                                <li><a href="#services">UI/UX Design</a></li>
                                <li><a href="#services">AI Automation</a></li>
                                <li><a href="#services">System & Network</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h5>Contact</h5>
                            <ul>
                                <li><a href="mailto:kearmontung@gmail.com">kearmontung@gmail.com</a></li>
                                <li><a href="https://wa.me/6282234000243">+62 822 3400 0243</a></li>
                                <li><a href="https://www.instagram.com/kearmontung/" target="_blank" rel="noopener noreferrer">@kearmontung</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="footer-divider" />

                {/* Bottom bar */}
                <div className="footer-bottom">
                    <p>© {year} Kearmontung Solution. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>

            {/* Giant faded background text */}
            <div className="footer-bigtext" aria-hidden="true">
                KEARMONTUNG
            </div>
        </footer>
    );
};

export default Footer;
