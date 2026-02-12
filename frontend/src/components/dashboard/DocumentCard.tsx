import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Card, Button } from '../ui';

interface CapstoneDocument {
    title: string;
    description: string;
    file_url: string;
    cohort_name?: string;
}

const DocumentCard: React.FC = () => {
    const [document, setDocument] = useState<CapstoneDocument | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDocument = async () => {
            try {
                const response = await api.get('/students/capstone-document/');
                setDocument(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDocument();
    }, []);

    if (loading) return <Card>Loading resource...</Card>;

    // Extract file type from URL
    const getFileType = (url: string) => {
        const extension = url.split('.').pop()?.toUpperCase();
        return extension === 'PDF' ? 'PDF' : extension || 'FILE';
    };

    return (
        <Card style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '1.5rem', maxWidth: 'none', gap: '1rem' }}>
            <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1rem' }}>
                📁 Resources
            </h3>

            {document ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                    {/* Cohort Name if available */}
                    {document.cohort_name && (
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {document.cohort_name}
                        </div>
                    )}

                    {/* Document Card */}
                    <div style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: '8px', flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '1.5rem' }}>📄</span>
                            <div style={{ flex: 1 }}>
                                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                                    {document.title}
                                </h4>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <span style={{
                                        fontSize: '0.65rem',
                                        color: 'var(--success-green)',
                                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                                        padding: '2px 6px',
                                        borderRadius: '4px',
                                        fontWeight: '600',
                                        letterSpacing: '0.05em'
                                    }}>OFFICIAL</span>
                                    <span style={{
                                        fontSize: '0.65rem',
                                        color: 'var(--error-red)',
                                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                        padding: '2px 6px',
                                        borderRadius: '4px',
                                        fontWeight: '600',
                                        letterSpacing: '0.05em'
                                    }}>{getFileType(document.file_url)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* View Button */}
                    <Button
                        onClick={() => window.open(document.file_url, '_blank')}
                        variant="primary"
                        style={{ width: '100%', fontSize: '0.875rem' }}
                    >
                        View Guidelines
                    </Button>
                </div>
            ) : (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No documents available.</p>
            )}
        </Card>
    );
};

export default DocumentCard;
