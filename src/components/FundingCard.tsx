import type { Funding } from '../types';
import './FundingCard.css';

interface FundingCardProps {
    funding: Funding;
}

export const FundingCard = ({ funding }: FundingCardProps) => {
    return (
        <div className="card funding-card">
            <div className="funding-header">
                <span className="funding-type">{funding.type}</span>
                <h3 className="funding-name">{funding.name}</h3>
                <p className="funding-provider">{funding.provider}</p>
            </div>

            <div className="funding-amount">
                <span className="amount-label">Value:</span>
                <span className="amount-value">{funding.amount}</span>
            </div>

            <div className="funding-fields">
                <span className="fields-label">For:</span>
                <p className="fields-list">{funding.applicableFields.join(', ')}</p>
            </div>

            <a href={funding.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary funding-btn">
                Apply Now
            </a>
        </div>
    );
};
