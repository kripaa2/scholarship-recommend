import React from 'react';

const About = () => {
    return (
        <div style={{ padding: '4rem 0' }}>
            <div className="container">
                <h1 className="section-title">About ScholarBlue</h1>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    padding: '3rem',
                    boxShadow: 'var(--card-shadow)',
                    lineHeight: '1.8',
                    color: '#444',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <p style={{ marginBottom: '1.5rem' }}>
                        <strong>ScholarBlue</strong> is a comprehensive scholarship discovery platform designed to bridge the gap between students and financial aid opportunities.
                    </p>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Inspired by platforms like Buddy4Study, we aim to simplify the search process using smart recommendation algorithms and a clean, ad-free interface. Whether you are a school student, an undergraduate, or pursuing professional courses, ScholarBlue helps you find grants that match your profile.
                    </p>
                    <p>
                        Our mission is to empower the next generation of leaders by ensuring that financial constraints never stand in the way of quality education.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
