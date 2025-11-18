
export default function CompaniesTable({ data }) {
    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Location</th>
                    <th>Industry</th>
                    <th>Employees</th>
                </tr>
            </thead>
            <tbody>
                {data.map((c) => (
                    <tr key={c.id}>
                        <td>{c.name}</td>
                        <td>{c.location}</td>
                        <td>{c.industry}</td>
                        <td>{c.employees}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}