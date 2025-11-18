export async function fetchCompanies() {
    const mockData = [
        {
            id: 1,
            name: 'Amazon Development Center',
            location: 'Hyderabad',
            industry: 'E-commerce & Cloud',
            employees: 15000
        },
        {
            id: 2,
            name: 'Google',
            location: 'Visakhapatnam',
            industry: 'Software',
            employees: 1500
        },
        {
            id: 3,
            name: 'BlueWave Energy',
            location: 'Mumbai',
            industry: 'Energy',
            employees: 300
        },
        {
            id: 4,
            name: 'Skyline Logistics',
            location: 'Chennai',
            industry: 'Logistics',
            employees: 80
        },
        {
            id: 5,
            name: 'Apollo Health',
            location: 'Bengaluru',
            industry: 'Healthcare',
            employees: 200
        },
        {
            id: 6,
            name: 'Quantum Finance',
            location: 'Amaravati',
            industry: 'Finance',
            employees: 150
        },
        {
            id: 7,
            name: 'Tata Consultancy Services',
            location: 'Hyderabad',
            industry: 'Software',
            employees: 5000
        },
        {
            id: 8,
            name: 'Microsoft',
            location: 'Hyderabad',
            industry: 'Software',
            employees: 2500
        },
        {
            id: 9,
            name: 'Cognizant',
            location: 'Hyderabad',
            industry: 'IT Services',
            employees: 22000
        },
        {
            id: 10,
            name: 'Tech Mahindra',
            location: 'Visakhapatnam',
            industry: 'IT Services',
            employees: 5000
        },
        {
            id: 11,
            name: 'L&T Technology Services',
            location: 'Visakhapatnam',
            industry: 'Engineering & R&D',
            employees: 1700
        },
        {
            id: 12,
            name: 'Concentrix',
            location: 'Visakhapatnam',
            industry: 'BPO',
            employees: 3000
        },
        {
            id: 13,
            name: 'WNS Global Services',
            location: 'Visakhapatnam',
            industry: 'ITES / BPM',
            employees: 1800
        },
        {
            id: 14,
            name: 'Facebook (Meta)',
            location: 'Hyderabad',
            industry: 'Social Media',
            employees: 3000
        },
        {
            id: 15,
            name: 'Apple Development Center',
            location: 'Hyderabad',
            industry: 'Technology',
            employees: 4000
        }

    ];


    return new Promise((resolve) => setTimeout(() => resolve(mockData), 700));
}