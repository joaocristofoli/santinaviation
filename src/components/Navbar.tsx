import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Cmte. Thiago', path: '/thiago' },
        { name: 'Andressa Santin', path: '/andressa' },
        { name: 'Contato', path: '/#contato' },
    ];

    const isActive = (path: string) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <nav className="glass" style={{
            position: 'fixed',
            top: '1rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            padding: '0.75rem 1.5rem',
            width: 'calc(100% - 2rem)',
            maxWidth: '1200px',
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
                {/* Logo */}
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img
                            src="/logos/santin-aviation-logo.png"
                            alt="Santin Aviation"
                            style={{ height: '40px', objectFit: 'contain' }}
                        />
                        <span className="heading-4" style={{
                            color: 'var(--color-primary)',
                            fontSize: '1.25rem',
                        }}>
                            Santin Aviation
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div style={{
                    display: 'none',
                    gap: '2rem',
                    alignItems: 'center',
                }} className="desktop-nav">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            style={{
                                textDecoration: 'none',
                                color: isActive(link.path) ? 'var(--color-primary)' : 'var(--color-white)',
                                fontWeight: isActive(link.path) ? 600 : 400,
                                fontSize: '0.95rem',
                                transition: 'color var(--transition-base)',
                                position: 'relative',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = 'var(--color-primary)';
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive(link.path)) {
                                    e.currentTarget.style.color = 'var(--color-white)';
                                }
                            }}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-white)',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        display: 'none',
                    }}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{
                            overflow: 'hidden',
                            marginTop: '1rem',
                            paddingTop: '1rem',
                            borderTop: '1px solid var(--glass-border)',
                        }}
                    >
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                        }}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    style={{
                                        textDecoration: 'none',
                                        color: isActive(link.path) ? 'var(--color-primary)' : 'var(--color-white)',
                                        fontWeight: isActive(link.path) ? 600 : 400,
                                        fontSize: '1rem',
                                        padding: '0.5rem 0',
                                    }}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (min-width: 769px) {
          .desktop-nav {
            display: flex !important;
          }
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
        </nav>
    );
}
