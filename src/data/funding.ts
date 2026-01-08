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
    }
];
