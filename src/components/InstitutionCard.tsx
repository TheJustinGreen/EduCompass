
import type { Institution, Program } from '../types';
import { careerMappings } from '../data/careers';
import './InstitutionCard.css';

interface InstitutionCardProps {
    institution: Institution;
    searchTerm: string;
}

export const InstitutionCard = ({ institution, searchTerm }: InstitutionCardProps) => {

    // Helper to check matches
    const getMatchStatus = (prog: Program) => {
        if (!searchTerm) return 'all';
        const searchLower = searchTerm.toLowerCase();
        const progName = prog.name.toLowerCase();

        // 1. Direct Match (Name contains search)
        if (progName.includes(searchLower)) return 'direct';

        // 2. Career & Keyword Match
        const relevantCareer = careerMappings.find(c =>
            c.roles.some(r => r.includes(searchLower)) ||
            c.category.toLowerCase().includes(searchLower)
        );

        if (relevantCareer) {
            // Check main keywords (Still considered a "Direct" hit for the user intent)
            if (relevantCareer.keywords.some(k => progName.includes(k))) return 'direct';

            // Check suggestions
            if (relevantCareer.relatedKeywords?.some(k => progName.includes(k))) return 'suggestion';
        }

        return 'none';
    };

    const directMatches: Program[] = [];
    const suggestions: Program[] = [];
    const others: Program[] = [];

    if (searchTerm) {
        institution.programs.forEach(p => {
            const status = getMatchStatus(p);
            if (status === 'direct') directMatches.push(p);
            else if (status === 'suggestion') suggestions.push(p);
            else others.push(p);
        });
    } else {
        // No search, show all (or limit)
        others.push(...institution.programs);
    }

    const renderProgram = (prog: Program) => (
        <div key={prog.id} className="program-item">
            <span className="program-name">{prog.name}</span>
            <div className="program-meta">
                <span className="badge badge-outline">{prog.qualificationType}</span>
                <span className="badge badge-subtle">{prog.costType}</span>
            </div>
        </div>
    );

    return (
        <div className="card institution-card">
            <div className="card-header">
                <div className="institution-icon">{institution.name.substring(0, 1)}</div>
                <div className="institution-info">
                    <h3 className="institution-name">{institution.name}</h3>
                    <p className="institution-location">{institution.location}</p>
                </div>
                <div className="rating">★ {institution.rating}</div>
            </div>
            <p className="institution-desc">{institution.description}</p>

            <div className="programs-list">
                {searchTerm && directMatches.length > 0 && (
                    <div className="match-section">
                        <h4 className="programs-title highlight-text">★ Top Matches</h4>
                        {directMatches.map(renderProgram)}
                    </div>
                )}

                {searchTerm && suggestions.length > 0 && (
                    <div className="match-section suggestion-section">
                        <h4 className="programs-title suggestion-text">💡 You might also like</h4>
                        {suggestions.map(renderProgram)}
                    </div>
                )}

                {(!searchTerm || (directMatches.length === 0 && suggestions.length === 0)) && (
                    <>
                        <h4 className="programs-title">Available Programs</h4>
                        {institution.programs.slice(0, 3).map(renderProgram)}
                        {institution.programs.length > 3 && <p className="more-count">+{institution.programs.length - 3} more programs</p>}
                    </>
                )}
            </div>

            <a href={institution.website} target="_blank" rel="noopener noreferrer" className="btn btn-outline visit-btn">
                Visit Website
            </a>
        </div>
    );
};
