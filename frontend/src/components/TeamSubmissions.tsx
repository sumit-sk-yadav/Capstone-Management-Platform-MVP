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

    // Toggle for upload view to keep the card clean
    const [showUpload, setShowUpload] = useState(false);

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

        try {
            await UploadService.uploadFile(file, Number(selectedTaskId));
            setFile(null);
            setShowUpload(false); // Close upload after success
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
        <Card style={{ padding: '0', overflow: 'hidden' }}>
            <div className="card-header">
                <h3 className="card-title">Recent Submissions</h3>
                <button
                    onClick={() => setShowUpload(!showUpload)}
                    className="upload-toggle"
                >
                    {showUpload ? 'Cancel' : '+ New Upload'}
                </button>
            </div>

            {/* Upload Section (Collapsible) */}
            {showUpload && (
                <div className="upload-section">
                    <div style={{ marginTop: '1rem' }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Select Task</label>
                            <select
                                value={selectedTaskId}
                                onChange={(e) => setSelectedTaskId(Number(e.target.value))}
                                style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--input-border)' }}
                            >
                                <option value="" disabled>Select a task...</option>
                                {tasks.map(task => (
                                    <option key={task.id} value={task.id}>{task.title}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Select File</label>
                            <input type="file" onChange={handleFileChange} style={{ width: '100%' }} />
                        </div>
                        {error && <div style={{ color: 'var(--error-red)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>{error}</div>}
                        <Button onClick={handleUpload} disabled={uploading}>
                            {uploading ? 'Uploading...' : 'Upload'}
                        </Button>
                    </div>
                </div>
            )}

            <div className="submissions-list-container">
                {submissions.length === 0 && !showUpload ? (
                    <p className="no-submissions-text">No submissions yet.</p>
                ) : (
                    <div className="submissions-list">
                        {submissions.map((sub, index) => (
                            <div key={sub.id} className="submission-item">
                                {/* File Icon Placeholder */}
                                <div className="file-icon">
                                    📄
                                </div>

                                <div className="submission-info">
                                    <div className="submission-name">{sub.file_name}</div>
                                    <div className="submission-date">
                                        {new Date(sub.submitted_at).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className={`submission-status ${index === 0 ? 'status-accepted' : 'status-review'}`}>
                                    {index === 0 ? 'ACCEPTED' : 'IN REVIEW'}
                                </div>

                                <button onClick={() => handleDownload(sub)} className="download-btn">
                                    ⬇️
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Storage Widget Mock */}
            <div className="storage-widget">
                <div className="storage-info">
                    <div className="storage-icon">☁️</div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Storage: 42% Used</span>
                </div>
                <button className="upload-toggle">
                    Upgrade
                </button>
            </div>
        </Card>
    );
};

export default TeamSubmissions;
