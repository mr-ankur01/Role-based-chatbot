import React, { useState, useEffect } from 'react';
import knowledgeBaseService from '../services/knowledgeBase.service';

const AdminDashboard = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingEntry, setEditingEntry] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        category: '',
        tags: ''
    });

    useEffect(() => {
        loadEntries();
    }, []);

    const loadEntries = async () => {
        try {
            setLoading(true);
            const data = await knowledgeBaseService.getAll();
            setEntries(data);
            setError(null);
        } catch (err) {
            setError('Failed to load knowledge base entries');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const entryData = {
                ...formData,
                tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
            };

            if (editingEntry) {
                await knowledgeBaseService.update(editingEntry._id, entryData);
            } else {
                await knowledgeBaseService.create(entryData);
            }

            setFormData({ title: '', content: '', category: '', tags: '' });
            setEditingEntry(null);
            loadEntries();
        } catch (err) {
            setError(editingEntry ? 'Failed to update entry' : 'Failed to create entry');
            console.error(err);
        }
    };

    const handleEdit = (entry) => {
        setEditingEntry(entry);
        setFormData({
            title: entry.title,
            content: entry.content,
            category: entry.category,
            tags: entry.tags ? entry.tags.join(', ') : ''
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this entry?')) {
            try {
                await knowledgeBaseService.delete(id);
                loadEntries();
            } catch (err) {
                setError('Failed to delete entry');
                console.error(err);
            }
        }
    };

    const handleCancel = () => {
        setEditingEntry(null);
        setFormData({ title: '', content: '', category: '', tags: '' });
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="card">
            <h1 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Admin Dashboard</h1>
            <p style={{ fontSize: '1.1rem' }}>Manage Knowledge Base</p>
            
            {error && <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

            <div style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
                <h3>{editingEntry ? 'Edit Entry' : 'Add New Entry'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label>Title:</label>
                        <input 
                            type="text" 
                            name="title" 
                            value={formData.title} 
                            onChange={handleInputChange} 
                            required 
                            style={{ width: '100%', padding: '0.5rem' }}
                        />
                    </div>
                    <div>
                        <label>Category:</label>
                        <input 
                            type="text" 
                            name="category" 
                            value={formData.category} 
                            onChange={handleInputChange} 
                            required 
                            style={{ width: '100%', padding: '0.5rem' }}
                        />
                    </div>
                    <div>
                        <label>Content:</label>
                        <textarea 
                            name="content" 
                            value={formData.content} 
                            onChange={handleInputChange} 
                            required 
                            style={{ width: '100%', padding: '0.5rem', minHeight: '100px' }}
                        />
                    </div>
                     <div>
                        <label>Tags (comma separated):</label>
                        <input 
                            type="text" 
                            name="tags" 
                            value={formData.tags} 
                            onChange={handleInputChange} 
                            style={{ width: '100%', padding: '0.5rem' }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="submit" className="btn">{editingEntry ? 'Update' : 'Create'}</button>
                        {editingEntry && <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>}
                    </div>
                </form>
            </div>

            <div>
                <h3>Existing Entries</h3>
                {entries.length === 0 ? (
                    <p>No entries found.</p>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                                <th style={{ padding: '0.5rem' }}>Title</th>
                                <th style={{ padding: '0.5rem' }}>Category</th>
                                <th style={{ padding: '0.5rem' }}>Content</th>
                                <th style={{ padding: '0.5rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entries.map(entry => (
                                <tr key={entry._id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '0.5rem' }}>{entry.title}</td>
                                    <td style={{ padding: '0.5rem' }}>{entry.category}</td>
                                    <td style={{ padding: '0.5rem', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{entry.content}</td>
                                    <td style={{ padding: '0.5rem' }}>
                                        <button 
                                            onClick={() => handleEdit(entry)} 
                                            style={{ marginRight: '0.5rem', padding: '0.25rem 0.5rem', cursor: 'pointer' }}
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(entry._id)}
                                            style={{ padding: '0.25rem 0.5rem', cursor: 'pointer', backgroundColor: '#ff4444', color: 'white', border: 'none', borderRadius: '3px' }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
