export interface Program {
    id: string;
    name: string;
    qualificationType: 'Degree' | 'Diploma' | 'Certificate' | 'Short Course';
    costType: 'Paid' | 'Free' | 'Subsidized';
    costAmount?: number; // 0 if free, annual or total estimate
    duration: string;
}

export interface Institution {
    id: string;
    name: string;
    type: 'University' | 'TVET College' | 'Private College' | 'Online Platform';
    description: string;
    website: string;
    logoUrl?: string;
    location: string; // "City, Province" or "Online"
    rating?: number; // 0-5
    programs: Program[];
}

export interface Funding {
    id: string;
    name: string;
    provider: string;
    type: 'Bursary' | 'Scholarship' | 'Student Loan';
    amount?: string; // e.g. "Full tuition", "R50,000"
    link: string;
    applicableFields: string[]; // List of fields or "All"
    closingDate?: string;
}
