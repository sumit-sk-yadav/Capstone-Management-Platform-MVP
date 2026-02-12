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

export interface TeamMember {
    id: number;
    user: {
        id: number;
        username: string;
        first_name: string;
        last_name: string;
        email: string;
    };
    joined_at: string;
}

export interface Team {
    id: number;
    name: string;
    members: TeamMember[];
    created_at: string;
}

export interface Submission {
    id: number;
    team: number;
    task: number;
    file: string | null;
    file_url: string | null;
    uploader: number;
    uploader_name: string;
    file_name: string;
    file_type: string;
    file_size: number;
    submitted_at: string;
}

export interface Task {
    id: number;
    title: string;
    description: string;
    deadline: string;
    created_at: string;
    status: 'Pending' | 'submitted' | 'locked'; // inferred, logic handled in component or based on submission existence
    cohort: number;
}
