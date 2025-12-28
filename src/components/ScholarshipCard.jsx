import React from 'react';
import { Calendar, IndianRupee } from 'lucide-react';

const ScholarshipCard = ({ scholarship }) => {
    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: 'var(--card-shadow)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            transition: 'transform 0.2s',
            cursor: 'pointer'
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <span style={{
                    backgroundColor: '#e6f0ff',
                    color: 'var(--primary-color)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    fontWeight: '600'
                }}>
                    {scholarship.category}
                </span>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1a1a1a', minHeight: '3.5rem' }}>
                {scholarship.title}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#555' }}>
                    <IndianRupee size={18} color="var(--primary-color)" />
                    <span style={{ fontWeight: '500' }}>{scholarship.amount}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#555' }}>
                    <Calendar size={18} color="var(--primary-color)" />
                    <span>Deadline: {scholarship.deadline}</span>
                </div>
            </div>

            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '1rem', marginTop: 'auto' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    Eligibility: {scholarship.eligibility}
                </p>
                <button className="btn btn-primary" style={{ width: '100%' }}>View Details</button>
            </div>
        </div>
    );
};

export default ScholarshipCard;
