import type { Institution } from '../types';

export const institutions: Institution[] = [
    {
        id: 'uct',
        name: 'University of Cape Town',
        type: 'University',
        description: 'Provide yourself with the opportunity to study at one of Africa’s leading universities.',
        website: 'https://www.uct.ac.za',
        location: 'Cape Town, Western Cape',
        rating: 4.8,
        programs: [
            {
                id: 'uct-psych-bsc',
                name: 'Bachelor of Social Science in Psychology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 65000,
                duration: '3 Years'
            },
            {
                id: 'uct-cs-bsc',
                name: 'BSc Computer Science',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 75000,
                duration: '3 Years'
            }
        ]
    },
    {
        id: 'wits',
        name: 'University of the Witwatersrand',
        type: 'University',
        description: 'Wits is a remarkable university that is internationally distinguished for its excellent research, high academic standards and commitment to social justice.',
        website: 'https://www.wits.ac.za',
        location: 'Johannesburg, Gauteng',
        rating: 4.7,
        programs: [
            {
                id: 'wits-psych-ba',
                name: 'BA with Psychology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 60000,
                duration: '3 Years'
            },
            {
                id: 'wits-eng-bsc',
                name: 'BSc Electrical Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 85000,
                duration: '4 years'
            }
        ]
    },
    {
        id: 'unisa',
        name: 'University of South Africa (UNISA)',
        type: 'Online Platform',
        description: 'The largest open distance learning institution in Africa and the longest standing dedicated distance education university in the world.',
        website: 'https://www.unisa.ac.za',
        location: 'Online / Distance Learning',
        rating: 4.2,
        programs: [
            {
                id: 'unisa-psych-ba',
                name: 'Bachelor of Arts in Health Sciences and Social Services (Psychology)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 25000,
                duration: '3-4 Years'
            },
            {
                id: 'unisa-teaching-bed',
                name: 'Bachelor of Education',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 22000,
                duration: '4 Years'
            }
        ]
    },
    {
        id: 'stellies',
        name: 'Stellenbosch University',
        type: 'University',
        description: 'Stellenbosch University is amongst South Africa\'s leading tertiary institutions based on research output, student pass rates and rated scientists.',
        website: 'https://www.sun.ac.za',
        location: 'Stellenbosch, Western Cape',
        rating: 4.6,
        programs: [
            {
                id: 'su-psych-ba',
                name: 'BA (Humanities) with Psychology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 55000,
                duration: '3 Years'
            }
        ]
    }
];
