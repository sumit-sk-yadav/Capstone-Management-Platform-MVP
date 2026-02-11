import React, { useState, useEffect } from 'react';
import { Card, Button } from './ui';
import { UploadService } from '../api/UploadService';
import api from '../api/axios';
import type { Submission, Task } from '../types';

const TeamSubmissions: React.FC = () => {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedTaskId, setSelectedTaskId] = useState<number | ''>('');
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
        fetchSubmissions();
        fetchTasks();
    }, []);

    const fetchSubmissions = async () => {
        try {
            const data = await UploadService.getTeamSubmissions();
            setSubmissions(data);
        } catch (err) {
            console.error("Failed to fetch submissions", err);
        }
    };

    const fetchTasks = async () => {
        try {
            const response = await api.get<Task[]>('/tasks/');
            setTasks(response.data);
            if (response.data.length > 0) {
                setSelectedTaskId(response.data[0].id);
            }
        } catch (err) {
            console.error("Failed to fetch tasks", err);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setError(null);
        }
    };

    const handleUpload = async () => {
        if (!file || !selectedTaskId) {
            setError("Please select a file and a task.");
            return;
        }

        setUploading(true);
        setError(null);
        setSuccess(null);

        try {
            await UploadService.uploadFile(file, Number(selectedTaskId));
            setSuccess("File uploaded successfully!");
            setFile(null);
            // Reset file input manually if needed, or rely on key
            fetchSubmissions();
        } catch (err: any) {
            console.error("Upload failed", err);
            setError(err.response?.data?.detail || "Upload failed. Please try again.");
        } finally {
            setUploading(false);
        }
    };

    const handleDownload = async (sub: Submission) => {
        try {
            await UploadService.downloadFile(sub.id, sub.file_name || 'download');
        } catch (err) {
            console.error("Download failed", err);
            setError("Failed to download file.");
        }
    };

    return (
        <Card>
            <h3 style={{ marginBottom: '1.5rem' }}>📂 Team Submissions</h3>

            {/* Upload Section */}
            <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px dashed var(--border-color)' }}>
                <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Upload New Submission</h4>

                <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Select Task</label>
                        <select
                            value={selectedTaskId}
                            onChange={(e) => setSelectedTaskId(Number(e.target.value))}
                            style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '6px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-primary)',
                                color: 'var(--text-primary)'
                            }}
                        >
                            <option value="" disabled>Select a task...</option>
                            {tasks.map(task => (
                                <option key={task.id} value={task.id}>{task.title}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Select File</label>
                        <input
                            type="file"
                            onChange={handleFileChange}
                            style={{ width: '100%' }}
                        />
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                            Max size: 10MB. Allowed: PDF, ZIP, DOCX, TXT.
                        </p>
                    </div>
                </div>

                {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
                {success && <div style={{ color: 'var(--success)', marginBottom: '1rem', fontSize: '0.875rem' }}>{success}</div>}

                <Button onClick={handleUpload} disabled={uploading || !file || !selectedTaskId}>
                    {uploading ? 'Uploading...' : 'Upload Submission'}
                </Button>
            </div>

            {/* Submissions List */}
            <div>
                <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Recent Uploads</h4>
                {submissions.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No submissions yet.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {submissions.map(sub => (
                            <div key={sub.id} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0.75rem',
                                border: '1px solid var(--border-color)',
                                borderRadius: '6px'
                            }}>
                                <div>
                                    <div style={{ fontWeight: '500', marginBottom: '0.25rem' }}>{sub.file_name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                        Uploaded by {sub.uploader_name} on {new Date(sub.submitted_at).toLocaleDateString()}
                                    </div>
                                </div>
                                <Button variant="outline" onClick={() => handleDownload(sub)} style={{ padding: '4px 12px', fontSize: '0.75rem' }}>
                                    Download
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Card>
    );
};

export default TeamSubmissions;
