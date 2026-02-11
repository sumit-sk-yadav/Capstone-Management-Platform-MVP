import api from './axios';
import type { Submission } from '../types';

export const UploadService = {
    uploadFile: async (file: File, taskId: number): Promise<Submission> => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('task', taskId.toString());

        const response = await api.post<Submission>('/submissions/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    getTeamSubmissions: async (): Promise<Submission[]> => {
        const response = await api.get<Submission[]>('/submissions/');
        return response.data;
    },

    downloadFile: async (submissionId: number, fileName: string): Promise<void> => {
        const response = await api.get(`/submissions/${submissionId}/download/`, {
            responseType: 'blob',
        });

        // Create a URL for the blob and trigger download
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    }
};
