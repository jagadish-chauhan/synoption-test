// Define the specific allowed values for Role and Status
export type Role = 'Admin' | 'Editor' | 'Viewer';
export type Status = 'Active' | 'Inactive';

// Define the shape of our User object
export interface User {
    id: number;
    name: string;
    email: string;
    role: Role;
    status: Status;
    language: string;
}