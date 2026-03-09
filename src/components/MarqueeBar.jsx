/**
 * MarqueeBar Component
 * A full-width scrolling announcement ticker
 * Props:
 *   items    – array of { text, icon } objects
 *   speed    – animation duration in seconds (lower = faster), default 30
 *   reverse  – boolean, scroll right-to-left (default) or left-to-right
 *   variant  – 'primary' | 'accent' | 'dark'
 */

import '../styles/MarqueeBar.css';

function MarqueeBar({ items = [], speed = 30, reverse = false, variant = 'primary' }) {
    // Duplicate the items so the loop is seamless
    const doubled = [...items, ...items];

    return (
        <div className={`marquee-bar marquee-bar--${variant}`} aria-hidden="true">
            <div
                className={`marquee-track ${reverse ? 'marquee-track--reverse' : ''}`}
                style={{ animationDuration: `${speed}s` }}
            >
                {doubled.map((item, i) => (
                    <span key={i} className="marquee-item">
                        <span className="marquee-icon">{item.icon}</span>
                        <span className="marquee-text">{item.text}</span>
                        <span className="marquee-divider">✦</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

export default MarqueeBar;
