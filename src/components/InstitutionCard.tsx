import type { Institution } from '../types';
import './InstitutionCard.css';

interface InstitutionCardProps {
    institution: Institution;
}

export const InstitutionCard = ({ institution }: InstitutionCardProps) => {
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
                <h4 className="programs-title">Available Programs (Demo)</h4>
                {institution.programs.map(prog => (
                    <div key={prog.id} className="program-item">
                        <span className="program-name">{prog.name}</span>
                        <div className="program-meta">
                            <span className="badge badge-outline">{prog.qualificationType}</span>
                            <span className="badge badge-subtle">{prog.costType}</span>
                        </div>
                    </div>
                ))}
            </div>

            <a href={institution.website} target="_blank" rel="noopener noreferrer" className="btn btn-outline visit-btn">
                Visit Website
            </a>
        </div>
    );
};
