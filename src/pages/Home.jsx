import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ScholarshipCard from '../components/ScholarshipCard';
import { fetchScholarships } from '../services/api';
import { Filter, Loader2 } from 'lucide-react';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [scholarships, setScholarships] = useState([]);
    const [filteredScholarships, setFilteredScholarships] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [loading, setLoading] = useState(true);

    const categories = [
        { id: "All", label: "All Scholarships" },
        { id: "Women", label: "For Women" },
        { id: "Men", label: "For Men" },
        { id: "College", label: "College Students" },
        { id: "School", label: "School Students" },
        { id: "Merit-based", label: "Merit Based" },
    ];

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const data = await fetchScholarships();
            setScholarships(data);
            setFilteredScholarships(data);
            setLoading(false);
        };
        loadData();
    }, []);

    useEffect(() => {
        const results = scholarships.filter(scholarship => {
            // Search Logic
            const matchesSearch =
                scholarship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                scholarship.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

            // Category/Tag Logic
            let matchesCategory = true;
            if (activeCategory !== "All") {
                if (["Women", "Men", "College", "School"].includes(activeCategory)) {
                    // Check tags for special filters
                    matchesCategory = scholarship.tags.includes(activeCategory);
                } else {
                    // Check main category field
                    matchesCategory = scholarship.category === activeCategory || scholarship.tags.includes(activeCategory);
                }
            }

            return matchesSearch && matchesCategory;
        });
        setFilteredScholarships(results);
    }, [searchTerm, activeCategory, scholarships]);

    return (
        <div style={{ paddingBottom: '4rem' }}>
            <Hero onSearch={setSearchTerm} />

            <div className="container">
                <section>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <h2 className="section-title" style={{ margin: 0, textAlign: 'left' }}>
                            {activeCategory === "All" ? "Top Recommendations" : `${activeCategory} Scholarships`}
                        </h2>
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        borderRadius: '20px',
                                        border: activeCategory === cat.id ? 'none' : '1px solid #ddd',
                                        backgroundColor: activeCategory === cat.id ? 'var(--primary-color)' : 'white',
                                        color: activeCategory === cat.id ? 'white' : '#666',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        fontSize: '0.9rem',
                                        fontWeight: '500'
                                    }}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>


                    {loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                            <Loader2 className="animate-spin" size={48} color="var(--primary-color)" />
                        </div>
                    ) : (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                            gap: '2rem'
                        }}>
                            {filteredScholarships.map(scholarship => (
                                <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
                            ))}
                        </div>
                    )}

                    {!loading && filteredScholarships.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>
                            <Filter size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                            <p>No scholarships found matching "{activeCategory}" criteria.</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Home;
