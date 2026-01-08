import { useState, useMemo } from 'react';
import './App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import type { FilterState } from './components/FilterBar';
import { InstitutionCard } from './components/InstitutionCard';
import { FundingCard } from './components/FundingCard';
import { institutions } from './data/institutions';
import { fundingOpportunities } from './data/funding';
import { careerMappings } from './data/careers';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    qualificationType: null,
    costType: null,
    fundingType: null
  });

  const filteredInstitutions = useMemo(() => {
    return institutions.filter(inst => {
      // Search Term Match
      const searchLower = searchTerm.toLowerCase();

      // Smart Search: Check for career mapping matches
      const relevantCareer = careerMappings.find(career =>
        career.roles.some(role => role.includes(searchLower)) ||
        career.category.toLowerCase().includes(searchLower)
      );

      const relevantKeywords = relevantCareer ? relevantCareer.keywords : [];
      const relatedKeywords = relevantCareer ? (relevantCareer.relatedKeywords || []) : [];

      const combinedSearchTerms = [searchLower, ...relevantKeywords, ...relatedKeywords];

      const nameMatch = combinedSearchTerms.some(term => inst.name.toLowerCase().includes(term));
      const programMatch = inst.programs.some(p =>
        combinedSearchTerms.some(term => p.name.toLowerCase().includes(term))
      );
      const locationMatch = inst.location.toLowerCase().includes(searchLower); // Location strictly matches input

      const isSearchMatch = searchTerm === '' || nameMatch || programMatch || locationMatch;

      // Filter Match
      const qualMatch = !filters.qualificationType || inst.programs.some(p => p.qualificationType === filters.qualificationType);
      const costMatch = !filters.costType || inst.programs.some(p => p.costType === filters.costType);

      return isSearchMatch && qualMatch && costMatch;
    });
  }, [searchTerm, filters]);

  const filteredFunding = useMemo(() => {
    return fundingOpportunities.filter(fund => {
      // Search Term Match
      const searchLower = searchTerm.toLowerCase();
      const nameMatch = fund.name.toLowerCase().includes(searchLower);
      const fieldMatch = fund.applicableFields.some(f => f.toLowerCase().includes(searchLower) || f === 'All');
      const isSearchMatch = searchTerm === '' || nameMatch || fieldMatch;

      // Filter Match
      const typeMatch = !filters.fundingType || fund.type === filters.fundingType;

      return isSearchMatch && typeMatch;
    });
  }, [searchTerm, filters]);

  return (
    <div className="app-container">
      <Header />
      <Hero onSearch={setSearchTerm} />
      <FilterBar filters={filters} onFilterChange={setFilters} />

      <main className="container main-content">
        <section id="results" className="section">
          <h2 className="section-title">
            {searchTerm ? `Results for "${searchTerm}"` : 'Explore Opportunities'}
          </h2>

          <div className="content-grid">
            <div className="institutions-column">
              <h3 className="column-title">Institutions ({filteredInstitutions.length})</h3>
              <div className="institution-grid">
                {filteredInstitutions.map(inst => (
                  <InstitutionCard key={inst.id} institution={inst} searchTerm={searchTerm} />
                ))}
                {filteredInstitutions.length === 0 && (
                  <div className="no-results">
                    <p>No institutions found for "{searchTerm}".</p>
                    <p className="no-results-hint">Try searching for a career like "Doctor" or "Engineer".</p>
                  </div>
                )}
              </div>
            </div>

            {filteredInstitutions.length > 0 && (
              <div className="funding-column">
                <h3 className="column-title">Suggested Funding ({filteredFunding.length})</h3>
                <div className="funding-list">
                  {filteredFunding.map(fund => (
                    <FundingCard key={fund.id} funding={fund} />
                  ))}
                  {filteredFunding.length === 0 && (
                    <p className="no-results">No funding opportunities found.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 EduCompass. Empowering South African Youth.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
