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

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    qualificationType: null,
    costType: null
  });

  const filteredInstitutions = useMemo(() => {
    return institutions.filter(inst => {
      // Search Term Match
      const searchLower = searchTerm.toLowerCase();
      const nameMatch = inst.name.toLowerCase().includes(searchLower);
      const programMatch = inst.programs.some(p => p.name.toLowerCase().includes(searchLower));
      const locationMatch = inst.location.toLowerCase().includes(searchLower);
      const isSearchMatch = searchTerm === '' || nameMatch || programMatch || locationMatch;

      // Filter Match
      const qualMatch = !filters.qualificationType || inst.programs.some(p => p.qualificationType === filters.qualificationType);
      const costMatch = !filters.costType || inst.programs.some(p => p.costType === filters.costType);

      return isSearchMatch && qualMatch && costMatch;
    });
  }, [searchTerm, filters]);

  const filteredFunding = useMemo(() => {
    return fundingOpportunities.filter(fund => {
      const searchLower = searchTerm.toLowerCase();
      const nameMatch = fund.name.toLowerCase().includes(searchLower);
      const fieldMatch = fund.applicableFields.some(f => f.toLowerCase().includes(searchLower) || f === 'All');
      const isSearchMatch = searchTerm === '' || nameMatch || fieldMatch;

      return isSearchMatch;
    });
  }, [searchTerm]);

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
              <div className="card-grid">
                {filteredInstitutions.map(inst => (
                  <InstitutionCard key={inst.id} institution={inst} />
                ))}
                {filteredInstitutions.length === 0 && (
                  <p className="no-results">No institutions found matching your criteria.</p>
                )}
              </div>
            </div>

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
