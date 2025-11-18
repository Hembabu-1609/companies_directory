import { useState } from 'react';
import { useCompanies } from './context/CompaniesContext';
import CompaniesTable from './components/CompaniesTable';
import CompanyCard from './components/CompanyCard';

export default function App() {
  const { companies, loading, error } = useCompanies();

  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [sort, setSort] = useState('name');
  const [view, setView] = useState('table');

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: 'red' }}>{error}</h2>;

  const filtered = companies
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => (locationFilter === 'All' ? true : c.location === locationFilter))
    .filter((c) => (industryFilter === 'All' ? true : c.industry === industryFilter))
    .sort((a, b) => a[sort].localeCompare(b[sort]));


  const locations = ['All', ...new Set(companies.map((c) => c.location))];
  const industries = ['All', ...new Set(companies.map((c) => c.industry))];

  return (
    <div className="container">
      <h1>Companies Directory</h1>
      <div className="filters">
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
          {locations.map((l) => <option key={l}>{l}</option>)}
        </select>

        <select value={industryFilter} onChange={(e) => setIndustryFilter(e.target.value)}>
          {industries.map((i) => <option key={i}>{i}</option>)}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="industry">Sort by Industry</option>
        </select>

        <button onClick={() => setView('table')} className='table-style'>Table View</button>
        <button onClick={() => setView('card')} className='card-style'>Card View</button>
      </div>

      {view === 'table' ? (
        <CompaniesTable data={filtered} />
      ) : (
        <div className="cards-grid">
          {filtered.map((c) => <CompanyCard key={c.id} company={c} />)}
        </div>
      )}
    </div>
  );
}
