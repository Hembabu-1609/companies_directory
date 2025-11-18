export default function CompanyCard({ company }) {
    return (
        <div className="card">
            <h3>{company.name}</h3>
            <p><strong>Location:</strong> {company.location}</p>
            <p><strong>Industry:</strong> {company.industry}</p>
            <p><strong>Employees:</strong> {company.employees}</p>
        </div>
    );
}