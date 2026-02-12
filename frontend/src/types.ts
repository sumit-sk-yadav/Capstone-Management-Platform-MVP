export type UserRole = 'LEARNER' | 'PROFESSOR' | 'ADMIN';

export const UserRole = {
    LEARNER: 'LEARNER' as UserRole,
    PROFESSOR: 'PROFESSOR' as UserRole,
    ADMIN: 'ADMIN' as UserRole,
};

export interface User {
    username: string;
    email?: string;
    first_name?: string;
    last_name?: string;
    role: UserRole;
    exp?: number; // JWT expiration
}

export interface AuthResponse {
    access: string;
    refresh: string;
}

export interface Task {
    id: number;
    title: string;
    description: string;
    deadline: string;
    created_at: string;
    status: 'Pending' | 'submitted' | 'locked'; // inferred, logic handled in component or based on submission existence
}
