export interface CareerMapping {
    id: string;
    category: string;
    roles: string[]; // Common job titles
    keywords: string[]; // Related study fields
    relatedKeywords?: string[]; // Suggestions (e.g. if CS, maybe Robotics)
}

export const careerMappings: CareerMapping[] = [
    {
        id: 'ict',
        category: 'Information & Communication Technology',
        roles: ['software developer', 'programmer', 'coder', 'web developer', 'data analyst', 'data scientist', 'software engineer', 'it technician'],
        keywords: ['computer science', 'information technology', 'ict', 'systems development', 'programming', 'data science', 'software engineering']
    },
    {
        id: 'engineering-civ',
        category: 'Civil Engineering',
        roles: ['civil engineer', 'structural engineer', 'site manager', 'construction manager', 'quantity surveyor'],
        keywords: ['civil engineering', 'construction', 'building', 'quantity surveying', 'built environment']
    },
    {
        id: 'engineering-elec',
        category: 'Electrical Engineering',
        roles: ['electrician', 'electrical engineer', 'maintenance electrician', 'millwright'],
        keywords: ['electrical engineering', 'electrical', 'heavy current', 'light current']
    },
    {
        id: 'engineering-mech',
        category: 'Mechanical Engineering',
        roles: ['mechanical engineer', 'mechanic', 'fitter and turner', 'welder', 'boilermaker', 'plumber'],
        keywords: ['mechanical engineering', 'fitting', 'turning', 'welding', 'boiler making', 'plumbing']
    },
    {
        id: 'health-med',
        category: 'Medical & Health',
        roles: ['doctor', 'surgeon', 'general practitioner', 'gp', 'specialist', 'nurse', 'rn', 'pharmacist'],
        keywords: ['medicine', 'mbchb', 'surgery', 'nursing', 'pharmacy', 'health science', 'medical']
    },
    {
        id: 'education',
        category: 'Education',
        roles: ['teacher', 'educator', 'lecturer', 'principal', 'tutor'],
        keywords: ['education', 'teaching', 'pedagogy', 'foundation phase', 'training']
    },
    {
        id: 'business-finance',
        category: 'Business & Finance',
        roles: ['accountant', 'auditor', 'bookkeeper', 'financial manager', 'banker', 'tax consultant'],
        keywords: ['accounting', 'commerce', 'finance', 'financial management', 'bookkeeping', 'taxation']
    },
    {
        id: 'business-general',
        category: 'Business Management',
        roles: ['manager', 'project manager', 'business analyst', 'marketing manager', 'hr manager', 'entrepreneur'],
        keywords: ['business management', 'management', 'mba', 'marketing', 'human resources', 'project management', 'business administration']
    },
    {
        id: 'law',
        category: 'Law',
        roles: ['lawyer', 'attorney', 'advocate', 'legal advisor', 'paralegal'],
        keywords: ['law', 'llb', 'legal', 'paralegal', 'justice']
    }
];
