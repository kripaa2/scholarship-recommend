import React from 'react';
import { GraduationCap, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const linkStyle = (path) => ({
        fontWeight: isActive(path) ? '600' : '500',
        color: isActive(path) ? 'var(--primary-color)' : 'var(--text-secondary)',
        transition: 'color 0.2s'
    });

    return (
        <nav style={{ backgroundColor: 'white', padding: '1rem 0', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1.25rem' }}>
                    <GraduationCap size={28} />
                    <span>ScholarBlue</span>
                </Link>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/" style={linkStyle('/')}>Home</Link>
                    <a href="#" style={{ color: 'var(--text-secondary)' }}>Scholarships</a>
                    <Link to="/about" style={linkStyle('/about')}>About</Link>
                    <Link to="/login">
                        <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={18} />
                            Login
                        </button>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
