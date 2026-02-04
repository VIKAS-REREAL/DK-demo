import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu, X, Leaf, ShieldCheck, Truck, Droplets,
    ArrowRight, Phone, Mail, MapPin,
    ChevronDown, Star, CheckCircle, Moon, Sun
} from 'lucide-react';

// --- Components ---

const Navbar = ({ theme, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'About', path: '/about' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
            <div className="container-custom flex justify-between items-center">
                <Link to="/" className="flex flex-col leading-none">
                    <span className="text-2xl md:text-3xl font-extrabold text-[var(--primary-green)] tracking-tight">MAHAKALI</span>
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-[var(--secondary-green)]">Eco Clean Solution</span>
                </Link>

                {/* Desktop */}
                <div className="hidden md:flex items-center gap-10">
                    <div className="flex gap-8">
                        {links.map(l => (
                            <Link key={l.path} to={l.path} className={`text-sm font-bold uppercase tracking-wider hover:text-[var(--secondary-green)] transition-colors ${location.pathname === l.path ? 'text-[var(--primary-green)]' : 'text-[var(--text-muted)]'}`}>
                                {l.name}
                            </Link>
                        ))}
                    </div>
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-[var(--light-green)] transition-colors text-[var(--primary-green)]"
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <Link to="/contact" className="btn-nature-primary !py-3 !px-6 !text-xs">
                        Bulk Enquiry
                    </Link>
                </div>

                {/* Mobile */}
                <div className="md:hidden flex items-center gap-4">
                    <button onClick={toggleTheme} className="text-[var(--primary-green)]">
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <button className="text-[var(--primary-green)]" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden absolute top-full left-0 w-full bg-white border-t overflow-hidden"
                    >
                        <div className="flex flex-col p-8 gap-6 items-center text-center">
                            {links.map(l => (
                                <Link key={l.path} to={l.path} onClick={() => setIsOpen(false)} className="text-2xl font-bold text-[var(--primary-green)]">
                                    {l.name}
                                </Link>
                            ))}
                            <Link to="/contact" onClick={() => setIsOpen(false)} className="btn-nature-primary w-full max-w-xs mt-4">
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const Footer = () => (
    <footer className="bg-[#1a2f23] text-white pt-20 pb-10 rounded-t-[3rem] mt-20">
        <div className="container-custom">
            <div className="grid md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-extrabold mb-4">MAHAKALI</h2>
                    <p className="opacity-70 max-w-md leading-relaxed">
                        Your trusted partner in commercial hygiene. Supplying the DK product line to hotels, hospitals, and wholesalers across India with a commitment to purity and nature.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-6 text-[var(--secondary-green)]">Explore</h4>
                    <ul className="space-y-3 opacity-80">
                        <li><Link to="/products">Our Products</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Wholesale Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-6 text-[var(--secondary-green)]">Reach Us</h4>
                    <ul className="space-y-3 opacity-80 font-medium text-sm">
                        <li className="flex items-center gap-3"><Phone size={16} /> +91 98765 43210</li>
                        <li className="flex items-center gap-3"><Mail size={16} /> supply@mahakali.eco</li>
                        <li className="flex items-center gap-3"><MapPin size={16} /> Gujarat, India</li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center opacity-50 text-xs">
                <p>&copy; 2024 MAHAKALI Eco Clean Solution. Brand: DK.</p>
                <p>Designed for Nature. Built for Business.</p>
            </div>
        </div>
    </footer>
);

// --- Page Components ---

const Home = () => {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Hero */}
            <section className="min-h-screen pt-32 pb-20 relative overflow-hidden flex items-center bg-[var(--light-green)]">
                {/* Decorative Nature Blobs */}
                <div className="absolute top-0 right-0 w-2/3 h-full bg-white rounded-l-[4rem] z-0 hidden lg:block"></div>

                <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-[var(--primary-green)] font-bold text-xs uppercase tracking-wider mb-8"
                        >
                            <Leaf size={14} fill="currentColor" /> Wholesale Hygiene Partner
                        </motion.div>
                        <motion.h1
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="display-title mb-6"
                        >
                            MAHAKALI
                        </motion.h1>
                        <motion.h2
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-2xl md:text-4xl font-semibold text-[var(--text-muted)] mb-8"
                        >
                            <span className="serif-accent text-[var(--secondary-green)]">Eco Clean Solution</span>
                            <br />
                            For The Commercial World.
                        </motion.h2>
                        <p className="text-lg text-[var(--text-muted)] mb-10 max-w-lg leading-relaxed">
                            We supply the <strong>DK</strong> product line to wholesalers, hotels, and retail chains. Purity, power, and nature combined.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/products" className="btn-nature-primary group">
                                View Catalog <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/contact" className="btn-nature-outline">
                                Bulk Orders
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative z-10"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200"
                                alt="Nature Clean"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/50">
                                <div className="flex items-center gap-4">
                                    <div className="bg-[var(--primary-green)] p-3 rounded-full text-white">
                                        <Droplets size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Featured Brand</p>
                                        <p className="text-xl font-extrabold text-[var(--primary-green)]">DK Series</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                        {/* Abstract Elements */}
                        <div className="absolute -z-10 top-10 -right-10 w-full h-full rounded-[3rem] border-4 border-[var(--secondary-green)] opacity-20"></div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--primary-green)] mb-6">Why Business Chooses Us</h2>
                        <p className="text-lg text-[var(--text-muted)]">Reliability is our recipe. We deliver premium DK formulations with industrial efficiency.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: <ShieldCheck size={32} />, title: "Certified Purity", text: "Every batch of DK is lab-tested for maximum commercial efficacy." },
                            { icon: <Leaf size={32} />, title: "Eco-Conscious", text: "Biodegradable ingredients that respect the planet and your surfaces." },
                            { icon: <Truck size={32} />, title: "Bulk Logistics", text: "Seamless supply chain management for hotels and wholesalers worldwide." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="card-nature p-10 text-center group"
                            >
                                <div className="w-16 h-16 bg-[var(--light-green)] rounded-full flex items-center justify-center text-[var(--primary-green)] mx-auto mb-6 group-hover:bg-[var(--primary-green)] group-hover:text-white transition-colors duration-300">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                                <p className="text-[var(--text-muted)] leading-relaxed">{item.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

const Products = () => {
    const catalog = [
        { name: "Floor Cleaner", desc: "Pine-infused disinfectant for marble & tiles.", size: "1L / 5L", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600" },
        { name: "Toilet Cleaner", desc: "Active gel removing 99.9% of germs.", size: "1L / 5L", img: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=600" },
        { name: "Handwash", desc: "Soft on hands, tough on bacteria.", size: "500ml / 5L", img: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=600" },
        { name: "Dishwash", desc: "Grease-cutting lemon formula.", size: "1L / 5L", img: "https://images.unsplash.com/photo-1603531542152-ed24d101d2d0?auto=format&fit=crop&q=80&w=600" },
        { name: "Bleaching Liquid", desc: "Fabric whitener and surface sanitizer.", size: "1L / 5L", img: "https://images.unsplash.com/photo-1599423423916-01579be404b9?auto=format&fit=crop&q=80&w=600" },
        { name: "Detergent", desc: "Brightens clothes, preserves fabric.", size: "1L / 5L", img: "https://images.unsplash.com/photo-1567171466295-4afa5797d379?auto=format&fit=crop&q=80&w=600" },
    ];

    return (
        <div className="pt-32 pb-20 bg-[var(--light-green)] min-h-screen">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <span className="text-[var(--secondary-green)] font-bold uppercase tracking-widest text-sm bg-white px-4 py-2 rounded-full mb-3 inline-block">Product Catalog</span>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-[var(--primary-green)] mb-6">The DK Range</h1>
                    <p className="max-w-2xl mx-auto text-[var(--text-muted)] text-lg">
                        Premium hygiene solutions engineered for commercial and household excellence. Available in bulk.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {catalog.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="card-nature group hover:-translate-y-2"
                        >
                            <div className="h-64 bg-white relative p-8 flex items-center justify-center overflow-hidden">
                                {/* Circular Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[var(--light-green)] to-white opacity-50 rounded-b-[3rem]"></div>
                                <img src={p.img} alt={p.name} className="h-full object-contain relative z-10 group-hover:scale-110 transition-transform duration-500 rounded-xl shadow-sm" />
                                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide text-[var(--primary-green)] border border-[var(--primary-green)]/20">
                                    DK Brand
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-2xl font-bold text-[var(--text-main)]">{p.name}</h3>
                                </div>
                                <p className="text-sm text-[var(--text-muted)] mb-6">{p.desc}</p>

                                <div className="flex items-center justify-between mt-auto">
                                    <div className="bg-[#f0f0f0] px-4 py-2 rounded-lg text-xs font-bold text-[var(--text-muted)]">
                                        {p.size}
                                    </div>
                                    <Link to="/contact" className="w-10 h-10 bg-[var(--primary-green)] rounded-full flex items-center justify-center text-white hover:bg-[var(--secondary-green)] transition-colors">
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const About = () => (
    <div className="pt-32 pb-20">
        <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-20 items-center">
                <div>
                    <h1 className="text-5xl font-extrabold text-[var(--primary-green)] mb-8 leading-tight">
                        Nature's Power, <br /> Commercial Grade.
                    </h1>
                    <div className="space-y-6 text-lg text-[var(--text-muted)]">
                        <p>
                            MAHAKALI Eco Clean Solution was established to bridge the gap between effective industrial cleaning and environmental stewardship.
                        </p>
                        <p>
                            From our headquarters in Gujarat, we manufacture and distribute the <strong>DK</strong> product line, ensuring that hotels, restaurants, and wholesalers receive consistent, high-quality disinfectants and detergents.
                        </p>
                        <div className="flex flex-col gap-4 mt-8">
                            {['Wholesale Distribution Network', 'Eco-Friendly Formulations', 'ISO Certified Processes'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 font-semibold text-[var(--text-main)]">
                                    <CheckCircle className="text-[var(--secondary-green)]" /> {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="relative">
                    <div className="card-nature p-4 rotate-3">
                        <img
                            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=1000"
                            alt="Kitchen Hygiene"
                            className="rounded-[1.5rem] w-full"
                        />
                    </div>
                    <div className="card-nature p-4 -rotate-3 absolute -bottom-10 -left-10 w-2/3 hidden md:block">
                        <img
                            src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=800"
                            alt="Products"
                            className="rounded-[1.5rem] w-full"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const Contact = () => {
    return (
        <div className="pt-32 pb-20 bg-[var(--light-green)] min-h-screen flex items-center">
            <div className="container-custom w-full">
                <div className="grid lg:grid-cols-2 gap-16 bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-neutral-100">
                    <div>
                        <span className="text-[var(--secondary-green)] font-bold uppercase tracking-widest text-sm mb-4 block">Get in Touch</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--primary-green)] mb-8">Bulk Supply Inquiry</h2>
                        <p className="text-[var(--text-muted)] mb-12 text-lg">
                            Partner with MAHAKALI for your wholesale hygiene needs. Fill the form below for the DK product catalog and price list.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-6 items-start">
                                <div className="bg-[var(--light-green)] p-4 rounded-2xl text-[var(--primary-green)]">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Call Us</h4>
                                    <p className="text-[var(--text-muted)]">+91 98765 43210</p>
                                    <p className="text-xs text-[var(--secondary-green)] font-semibold mt-1">Mon-Sat, 9am - 7pm</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="bg-[var(--light-green)] p-4 rounded-2xl text-[var(--primary-green)]">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Email Us</h4>
                                    <p className="text-[var(--text-muted)]">wholesale@mahakali.eco</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-6 bg-white">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-2">Your Name</label>
                                <input type="text" className="w-full bg-[var(--light-green)]/30 border-none p-4 rounded-xl focus:ring-2 focus:ring-[var(--primary-green)] outline-none" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-2">Business Name</label>
                                <input type="text" className="w-full bg-[var(--light-green)]/30 border-none p-4 rounded-xl focus:ring-2 focus:ring-[var(--primary-green)] outline-none" placeholder="Hotel / Shop Name" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold ml-2">Email Address</label>
                            <input type="email" className="w-full bg-[var(--light-green)]/30 border-none p-4 rounded-xl focus:ring-2 focus:ring-[var(--primary-green)] outline-none" placeholder="john@business.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold ml-2">Message / Requirement</label>
                            <textarea rows="4" className="w-full bg-[var(--light-green)]/30 border-none p-4 rounded-xl focus:ring-2 focus:ring-[var(--primary-green)] outline-none resize-none" placeholder="I am looking for..."></textarea>
                        </div>
                        <button type="button" className="btn-nature-primary w-full justify-center !text-lg !py-5 shadow-xl shadow-green-900/10">
                            Send Request
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

const App = () => {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
            document.documentElement.setAttribute('data-theme', savedTheme);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Scroll to top
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="min-h-screen bg-[var(--bg-color)] transition-colors duration-500 text-[var(--text-main)]">
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
            <Footer />
        </div>
    );
};

const AppWrapper = () => (
    <Router>
        <App />
    </Router>
);

export default AppWrapper;
