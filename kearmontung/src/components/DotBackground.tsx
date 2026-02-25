import { useEffect, useRef } from 'react';
import './DotBackground.css';

const DotBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const draw = () => {
            const dpr = window.devicePixelRatio || 1;
            const w = window.innerWidth;
            const h = window.innerHeight;

            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.scale(dpr, dpr);

            ctx.clearRect(0, 0, w, h);

            // Seeded pseudo-random for consistent pattern
            const seed = 42;
            let s = seed;
            const random = () => {
                s = (s * 16807 + 0) % 2147483647;
                return s / 2147483647;
            };

            const cx = w / 2;
            const cy = h / 2;
            const maxDist = Math.sqrt(cx * cx + cy * cy);

            const gap = 28; // grid spacing

            for (let x = gap; x < w; x += gap) {
                for (let y = gap; y < h; y += gap) {
                    // Distance from center (0–1)
                    const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) / maxDist;
                    const fadeFactor = 1 - Math.pow(dist, 1.8);
                    if (fadeFactor < 0.03) continue;

                    // Varying size per grid point
                    const r = random();
                    const size = r < 0.5
                        ? 0.4 + random() * 0.6    // 50% tiny (0.4–1px)
                        : r < 0.82
                            ? 1 + random() * 2       // 32% medium (1–3px)
                            : 2.5 + random() * 3.5;  // 18% large (2.5–6px)

                    const finalSize = size * (0.25 + fadeFactor * 0.75);

                    // Color: ~70% white, ~30% orange
                    const isOrange = random() < 0.3;

                    if (isOrange) {
                        const alpha = (0.25 + random() * 0.45) * fadeFactor;
                        ctx.fillStyle = `rgba(255, 107, 0, ${alpha})`;
                    } else {
                        const alpha = (0.1 + random() * 0.18) * fadeFactor;
                        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
                    }

                    ctx.beginPath();
                    ctx.arc(x, y, finalSize, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        };

        draw();
        window.addEventListener('resize', draw);
        return () => window.removeEventListener('resize', draw);
    }, []);

    return (
        <div className="dot-bg">
            <canvas ref={canvasRef} className="dot-canvas" />
        </div>
    );
};

export default DotBackground;
