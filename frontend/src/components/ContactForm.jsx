import React, { useState } from 'react';
import axios from 'axios';

// Set API URL - uses deployed backend or localhost for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const ContactForm = ({ onContactAdded }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const response = await axios.post(`${API_URL}/api/contacts`, formData);
            setSuccess('✅ Contact added successfully!');
            setFormData({ name: '', email: '', phone: '', address: '' });
            
            if (onContactAdded) {
                onContactAdded(response.data);
            }
            
            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || '❌ Error adding contact');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <div className="contact-form">
            <h2>➕ Add New Contact</h2>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name *</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter full name"
                    />
                </div>
                <div className="form-group">
                    <label>Email *</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter email address"
                    />
                </div>
                <div className="form-group">
                    <label>Phone *</label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Enter phone number"
                    />
                </div>
                <div className="form-group">
                    <label>Address</label>
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter address (optional)"
                        rows="3"
                    />
                </div>
                <button type="submit" className="submit-btn">
                    Add Contact
                </button>
            </form>
        </div>
    );
};

export default ContactForm;