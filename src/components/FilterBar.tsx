import './FilterBar.css';

export interface FilterState {
    qualificationType: string | null;
    costType: string | null;
}

interface FilterBarProps {
    filters: FilterState;
    onFilterChange: (newFilters: FilterState) => void;
}

export const FilterBar = ({ filters, onFilterChange }: FilterBarProps) => {
    const toggleFilter = (key: keyof FilterState, value: string) => {
        onFilterChange({
            ...filters,
            [key]: filters[key] === value ? null : value
        });
    };

    return (
        <div className="filter-bar">
            <div className="container filter-content">
                <div className="filter-group">
                    <span className="filter-label">Qualification:</span>
                    {['Degree', 'Diploma', 'Certificate'].map(type => (
                        <button
                            key={type}
                            className={`filter-chip ${filters.qualificationType === type ? 'active' : ''}`}
                            onClick={() => toggleFilter('qualificationType', type)}
                        >
                            {type}
                        </button>
                    ))}
                </div>
                <div className="filter-divider"></div>
                <div className="filter-group">
                    <span className="filter-label">Cost:</span>
                    {['Paid', 'Free', 'Student Loan'].map(type => (
                        <button
                            key={type}
                            className={`filter-chip ${filters.costType === type ? 'active' : ''}`}
                            onClick={() => toggleFilter('costType', type)}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
