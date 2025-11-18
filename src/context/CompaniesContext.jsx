import { createContext, useContext, useState, useEffect } from 'react';
import { fetchCompanies } from '../api/companies';


const CompaniesContext = createContext();
export const useCompanies = () => useContext(CompaniesContext);


export function CompaniesProvider({ children }) {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        fetchCompanies()
            .then((data) => setCompanies(data))
            .catch(() => setError('Failed to load companies'))
            .finally(() => setLoading(false));
    }, []);


    return (
        <CompaniesContext.Provider value={{ companies, loading, error }}>
            {children}
        </CompaniesContext.Provider>
    );
}