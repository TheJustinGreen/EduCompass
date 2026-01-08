import type { Institution } from '../types';

export const institutions: Institution[] = [
    {
        id: 'uct',
        name: 'University of Cape Town',
        type: 'University',
        description: 'Provide yourself with the opportunity to study at one of Africa’s leading universities. UCT offers world-class facilities and top-tier academic programs.',
        website: 'https://www.uct.ac.za',
        location: 'Cape Town, Western Cape',
        rating: 4.8,
        programs: [
            {
                id: 'uct-med-mbchb',
                name: 'MBChB (Medicine & Surgery)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 85000,
                duration: '6 Years'
            },
            {
                id: 'uct-eng-civil',
                name: 'BSc Civil Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 72000,
                duration: '4 Years'
            },
            {
                id: 'uct-eng-mech',
                name: 'BSc Mechanical Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 72000,
                duration: '4 Years'
            },
            {
                id: 'uct-eng-elec',
                name: 'BSc Electrical Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 72000,
                duration: '4 Years'
            },
            {
                id: 'uct-eng-mechatronics',
                name: 'BSc Mechatronics',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 75000,
                duration: '4 Years'
            },
            {
                id: 'uct-eng-chem',
                name: 'BSc Chemical Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 72000,
                duration: '4 Years'
            },
            {
                id: 'uct-bbussc-actuarial',
                name: 'BBusSc Actuarial Science',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 80000,
                duration: '4 Years'
            },
            {
                id: 'uct-law-llb',
                name: 'Bachelor of Laws (LLB)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 65000,
                duration: '4 Years'
            },
            {
                id: 'uct-cs-bsc',
                name: 'BSc Computer Science',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 75000,
                duration: '3 Years'
            },
            {
                id: 'uct-pysch-bsocsc',
                name: 'BSocSc Psychology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 65000,
                duration: '3 Years'
            },
            {
                id: 'uct-film-ba',
                name: 'BA Film and Media Production',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 68000,
                duration: '3 Years'
            },
            {
                id: 'uct-marine-bsc',
                name: 'BSc Marine Biology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 70000,
                duration: '3 Years'
            },
            {
                id: 'uct-physio-bsc',
                name: 'BSc Physiotherapy',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 75000,
                duration: '4 Years'
            },
            {
                id: 'uct-ot-bsc',
                name: 'BSc Occupational Therapy',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 75000,
                duration: '4 Years'
            },
            {
                id: 'uct-arch-bas',
                name: 'Bachelor of Architectural Studies',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 78000,
                duration: '3 Years'
            }
        ]
    },
    {
        id: 'wits',
        name: 'University of the Witwatersrand',
        type: 'University',
        description: 'Wits is a remarkable university, internationally distinguished for its excellent research, high academic standards, and commitment to social justice.',
        website: 'https://www.wits.ac.za',
        location: 'Johannesburg, Gauteng',
        rating: 4.7,
        programs: [
            {
                id: 'wits-mining-eng',
                name: 'BSc Mining Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 88000,
                duration: '4 Years'
            },
            {
                id: 'wits-med-mbbch',
                name: 'MBBCh (Medicine)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 90000,
                duration: '6 Years'
            },
            {
                id: 'wits-eng-elec',
                name: 'BSc Electrical Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 85000,
                duration: '4 years'
            },
            {
                id: 'wits-eng-aero',
                name: 'BSc Aeronautical Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 85000,
                duration: '4 years'
            },
            {
                id: 'wits-law-llb',
                name: 'Bachelor of Laws (LLB)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 58000,
                duration: '4 Years'
            },
            {
                id: 'wits-acc-bcom',
                name: 'BCom Accounting Science',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 65000,
                duration: '3 Years'
            },
            {
                id: 'wits-pharmacy',
                name: 'Bachelor of Pharmacy',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 70000,
                duration: '4 Years'
            },
            {
                id: 'wits-nursing',
                name: 'Bachelor of Nursing',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 60000,
                duration: '4 Years'
            },
            {
                id: 'wits-arts-digital',
                name: 'BA Digital Arts',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 62000,
                duration: '3 Years'
            },
            {
                id: 'wits-psych-ba',
                name: 'BA with Psychology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 60000,
                duration: '3 Years'
            }
        ]
    },
    {
        id: 'unisa',
        name: 'University of South Africa (UNISA)',
        type: 'Online Platform',
        description: 'The largest open distance learning institution in Africa. Study from anywhere at your own pace.',
        website: 'https://www.unisa.ac.za',
        location: 'Online / Distance Learning',
        rating: 4.2,
        programs: [
            {
                id: 'unisa-edu-found',
                name: 'Bachelor of Education (Foundation Phase)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 22000,
                duration: '4 Years'
            },
            {
                id: 'unisa-edu-inter',
                name: 'Bachelor of Education (Intermediate Phase)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 22000,
                duration: '4 Years'
            },
            {
                id: 'unisa-law-llb',
                name: 'Bachelor of Laws (LLB)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 18000,
                duration: '4 Years'
            },
            {
                id: 'unisa-law-dip',
                name: 'Diploma in Law',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 15000,
                duration: '3 Years'
            },
            {
                id: 'unisa-com-fin',
                name: 'BCom Financial Management',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 24000,
                duration: '3 Years'
            },
            {
                id: 'unisa-com-hr',
                name: 'BCom Human Resource Management',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 24000,
                duration: '3 Years'
            },
            {
                id: 'unisa-com-supply',
                name: 'BCom Supply Chain Management',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 24000,
                duration: '3 Years'
            },
            {
                id: 'unisa-bsc-comp',
                name: 'BSc Computing',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 26000,
                duration: '3 Years'
            },
            {
                id: 'unisa-bsc-info',
                name: 'Bachelor of Information Science',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 25000,
                duration: '3 Years'
            },
            {
                id: 'unisa-psych-ba',
                name: 'BA Health Sciences & Social Services (Psychology)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 25000,
                duration: '3-4 Years'
            }
        ]
    },
    {
        id: 'stellies',
        name: 'Stellenbosch University',
        type: 'University',
        description: 'Stellenbosch University is amongst South Africa\'s leading tertiary institutions based on research output and pass rates.',
        website: 'https://www.sun.ac.za',
        location: 'Stellenbosch, Western Cape',
        rating: 4.6,
        programs: [
            {
                id: 'su-agric-wine',
                name: 'BScAgric Viticulture and Oenology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 60000,
                duration: '4 Years'
            },
            {
                id: 'su-eng-mechatronic',
                name: 'BEng Mechatronic Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 68000,
                duration: '4 Years'
            },
            {
                id: 'su-eng-civil',
                name: 'BEng Civil Engineering',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 68000,
                duration: '4 Years'
            },
            {
                id: 'su-acc-bacc',
                name: 'BAcc (Bachelor of Accounting)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 62000,
                duration: '3 Years'
            },
            {
                id: 'su-law-llb',
                name: 'Bachelor of Laws (LLB)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 52000,
                duration: '4 Years'
            },
            {
                id: 'su-science-food',
                name: 'BSc Food Science',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 60000,
                duration: '4 Years'
            },
            {
                id: 'su-arts-drama',
                name: 'BA Drama and Theatre Studies',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 55000,
                duration: '3 Years'
            },
            {
                id: 'su-psych-ba',
                name: 'BA (Humanities) with Psychology',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 55000,
                duration: '3 Years'
            }
        ]
    },
    {
        id: 'cput',
        name: 'Cape Peninsula University of Technology',
        type: 'University',
        description: 'The only University of Technology in the Western Cape, focusing on applied sciences and career-focused education.',
        website: 'https://www.cput.ac.za',
        location: 'Cape Town, Western Cape',
        rating: 4.5,
        programs: [
            {
                id: 'cput-ict-appdev',
                name: 'Diploma in ICT: Applications Development',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 45000,
                duration: '3 Years'
            },
            {
                id: 'cput-ict-comm',
                name: 'Diploma in ICT: Communication Networks',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 45000,
                duration: '3 Years'
            },
            {
                id: 'cput-eng-mech',
                name: 'Diploma in Mechanical Engineering',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 50000,
                duration: '3 Years'
            },
            {
                id: 'cput-eng-civil',
                name: 'Diploma in Civil Engineering',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 50000,
                duration: '3 Years'
            },
            {
                id: 'cput-somatology',
                name: 'Diploma in Somatology',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 42000,
                duration: '3 Years'
            },
            {
                id: 'cput-fashion',
                name: 'Diploma in Fashion',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 48000,
                duration: '3 Years'
            },
            {
                id: 'cput-design-visual',
                name: 'Diploma in Visual Communication Design',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 52000,
                duration: '3 Years'
            },
            {
                id: 'cput-edu-found',
                name: 'BEd Foundation Phase Teaching',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 40000,
                duration: '4 Years'
            }
        ]
    },
    {
        id: 'northlink',
        name: 'Northlink College',
        type: 'TVET College',
        description: 'A dedicated TVET College in Cape Town offering a wide range of vocational and occupational programs.',
        website: 'https://www.northlink.co.za',
        location: 'Bellville, Western Cape',
        rating: 4.3,
        programs: [
            {
                id: 'northlink-elec-n1n3',
                name: 'National Certificate: Electrical Engineering (N1-N3)',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 15000,
                duration: '1 Year'
            },
            {
                id: 'northlink-mech-motor',
                name: 'National Certificate: Motor Mechanics (N1-N3)',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 15000,
                duration: '1 Year'
            },
            {
                id: 'northlink-mech-fitter',
                name: 'National Certificate: Fitting and Turning (N1-N3)',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 15000,
                duration: '1 Year'
            },
            {
                id: 'northlink-mech-boiler',
                name: 'National Certificate: Boilermaking (N1-N3)',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 15000,
                duration: '1 Year'
            },
            {
                id: 'northlink-build-n1n3',
                name: 'National Certificate: Building & Civil Construction',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 14000,
                duration: '1 Year'
            },
            {
                id: 'northlink-fin-n4n6',
                name: 'Financial Management (N4-N6)',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 12000,
                duration: '18 Months'
            },
            {
                id: 'northlink-hr-n4n6',
                name: 'Human Resource Management (N4-N6)',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 12000,
                duration: '18 Months'
            },
            {
                id: 'northlink-educare',
                name: 'Educare (N4-N6)',
                qualificationType: 'Diploma',
                costType: 'Paid',
                costAmount: 12000,
                duration: '18 Months'
            },
            {
                id: 'northlink-hosp',
                name: 'National Certificate: Hospitality & Catering Services',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 16000,
                duration: '1 Year'
            },
            {
                id: 'northlink-tourism',
                name: 'National Certificate: Tourism',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 15000,
                duration: '1 Year'
            }
        ]
    },
    {
        id: 'mancosa',
        name: 'MANCOSA',
        type: 'Private College',
        description: 'MANCOSA provides affordable, accessible, and accredited management and other career-focused education.',
        website: 'https://www.mancosa.co.za',
        location: 'Online / Distance Learning',
        rating: 4.4,
        programs: [
            {
                id: 'mancosa-bcom',
                name: 'Bachelor of Commerce (General)',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 38000,
                duration: '3 Years'
            },
            {
                id: 'mancosa-bcom-mark',
                name: 'BCom Digital Marketing',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 39000,
                duration: '3 Years'
            },
            {
                id: 'mancosa-bcom-ent',
                name: 'BCom Entrepreneurship',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 39000,
                duration: '3 Years'
            },
            {
                id: 'mancosa-bcom-it',
                name: 'BCom Information and Technology Management',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 42000,
                duration: '3 Years'
            },
            {
                id: 'mancosa-bba',
                name: 'Bachelor of Business Administration',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 38000,
                duration: '3 Years'
            },
            {
                id: 'mancosa-hc-scom',
                name: 'Higher Certificate in Supply Chain Management',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 22000,
                duration: '1 Year'
            },
            {
                id: 'mancosa-hc-local',
                name: 'Higher Certificate in Local Government Management',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 21000,
                duration: '1 Year'
            },
            {
                id: 'mancosa-hr-bcom',
                name: 'BCom Human Resource Management',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 39000,
                duration: '3 Years'
            },
            {
                id: 'mancosa-proj-pgrad',
                name: 'Postgraduate Diploma in Project Management',
                qualificationType: 'Degree',
                costType: 'Paid',
                costAmount: 45000,
                duration: '1 Year'
            },
            {
                id: 'mancosa-para-hc',
                name: 'Higher Certificate in Paralegal Studies',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 19500,
                duration: '1 Year'
            },
            {
                id: 'mancosa-fin-plan',
                name: 'Advanced Certificate in Financial Planning',
                qualificationType: 'Certificate',
                costType: 'Paid',
                costAmount: 25000,
                duration: '1 Year'
            }
        ]
    }
];
