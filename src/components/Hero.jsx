import React from 'react';
import { Search } from 'lucide-react';

const Hero = ({ onSearch }) => {
    return (
        <div style={{
            background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
            color: 'white',
            padding: '4rem 0 6rem 0',
            marginBottom: '2rem'
        }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>
                    Find Your Perfect Scholarship
                </h1>
                <p style={{ fontSize: '1.25rem', opacity: '0.9', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
                    Unlock thousands of opportunities. We match you with the best scholarships based on your profile.
                </p>

                <div style={{
                    position: 'relative',
                    maxWidth: '600px',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center'
                }}>
                    <Search style={{ position: 'absolute', left: '1.5rem', color: '#aaa' }} />
                    <input
                        type="text"
                        placeholder="Search by name, category, or class..."
                        onChange={(e) => onSearch(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '1rem 1rem 1rem 3.5rem',
                            borderRadius: '50px',
                            border: 'none',
                            fontSize: '1.1rem',
                            boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Hero;
