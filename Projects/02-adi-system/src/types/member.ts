export interface MemberRegistration {
    idNumber: string;
    idType: 'Physical' | 'DIMEX';
    firstName: string;
    firstLastName: string;
    secondLastName: string;
    birthDate: string;
    gender: 'Male' | 'Female' | 'Other';
    address: string;
    email: string;
    phone: string;
    // File types for the attachments
    idFront: File | null;
    idBack: File | null;
    proofOfAddress: File | null;
}