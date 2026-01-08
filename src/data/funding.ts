import type { Funding } from '../types';

export const fundingOpportunities: Funding[] = [
    {
        id: 'nsfas',
        name: 'NSFAS Bursary',
        provider: 'National Student Financial Aid Scheme',
        type: 'Bursary',
        amount: 'Full Cost of Study',
        link: 'https://www.nsfas.org.za',
        applicableFields: ['All'],
        closingDate: '2026-01-31'
    },
    {
        id: 'isfap',
        name: 'ISFAP Bursary',
        provider: 'Ikusasa Student Financial Aid Programme',
        type: 'Bursary',
        amount: 'Full Tuition + Stipend',
        link: 'https://www.isfap.org.za',
        applicableFields: ['Computer Science', 'Medicine', 'Engineering', 'Psychology', 'Accounting'],
        closingDate: '2026-02-15'
    },
    {
        id: 'funza',
        name: 'Funza Lushaka Bursary',
        provider: 'Department of Basic Education',
        type: 'Bursary',
        amount: 'Full Tuition',
        link: 'https://www.funzalushaka.doe.gov.za',
        applicableFields: ['Education', 'Teaching'],
        closingDate: '2026-02-01'
    },
    {
        id: 'student-loan-fnb',
        name: 'Student Loan',
        provider: 'FNB',
        type: 'Student Loan',
        amount: 'Tuition + Accommodation',
        link: 'https://www.fnb.co.za',
        applicableFields: ['All']
    },
    {
        id: 'student-loan-nedbank',
        name: 'Nedbank Student Loan',
        provider: 'Nedbank',
        type: 'Student Loan',
        amount: 'Tuition + Study Material',
        link: 'https://www.nedbank.co.za',
        applicableFields: ['All']
    },
    {
        id: 'allan-gray',
        name: 'Allan Gray Fellowship',
        provider: 'Allan Gray Orbis Foundation',
        type: 'Scholarship',
        amount: 'Full Cost + Development',
        link: 'https://www.allangrayorbis.org',
        applicableFields: ['Commerce', 'Engineering', 'Science', 'Law', 'Humanities'],
        closingDate: '2025-10-31'
    },
    {
        id: 'fundi-loan',
        name: 'Fundi Educational Loan',
        provider: 'Fundi',
        type: 'Student Loan',
        amount: 'Tuition + Tech + Acc',
        link: 'https://www.fundi.co.za',
        applicableFields: ['All']
    }
];
