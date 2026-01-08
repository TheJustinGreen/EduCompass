import { useState } from 'react';
import './Hero.css';

interface HeroProps {
    onSearch: (term: string) => void;
}

export const Hero = ({ onSearch }: HeroProps) => {
    const [value, setValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(value);
    };

    return (
        <section className="hero">
            <div className="container hero-content">
                <h1 className="hero-title">
                    Find your perfect <span className="highlight">study path</span>
                </h1>
                <p className="hero-subtitle">
                    Discover institutions, explore programs, and find funding opportunities to kickstart your career.
                </p>

                <form onSubmit={handleSubmit} className="search-form">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="What do you want to study? (e.g. Psychology)"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                    />
                    <button type="submit" className="search-btn btn btn-primary">
                        Search
                    </button>
                </form>
            </div>
        </section>
    );
};
