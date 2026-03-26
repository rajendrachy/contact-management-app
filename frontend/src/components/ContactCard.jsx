import React, { useState } from 'react';
import axios from 'axios';

// Set API URL - uses deployed backend or localhost for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const ContactCard = ({ contact, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        address: contact.address || ''
    });

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(`${API_URL}/api/contacts/${contact._id}`, formData);
            onUpdate(response.data);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating contact:', error);
            alert('Failed to update contact');
        }
    };

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete ${contact.name}?`)) {
            try {
                await axios.delete(`${API_URL}/api/contacts/${contact._id}`);
                onDelete(contact._id);
            } catch (error) {
                console.error('Error deleting contact:', error);
                alert('Failed to delete contact');
            }
        }
    };

    if (isEditing) {
        return (
            <div className="contact-card editing">
                <form onSubmit={handleUpdate}>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Name"
                    />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Email"
                    />
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Phone"
                    />
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Address"
                        rows="2"
                    />
                    <div className="card-actions">
                        <button type="submit" className="save-btn">💾 Save</button>
                        <button type="button" onClick={() => setIsEditing(false)} className="cancel-btn">❌ Cancel</button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="contact-card">
            <h3>{contact.name}</h3>
            <p><strong>📧 Email:</strong> {contact.email}</p>
            <p><strong>📞 Phone:</strong> {contact.phone}</p>
            {contact.address && <p><strong>📍 Address:</strong> {contact.address}</p>}
            <div className="card-actions">
                <button onClick={handleEdit} className="edit-btn">✏️ Edit</button>
                <button onClick={handleDelete} className="delete-btn">🗑️ Delete</button>
            </div>
        </div>
    );
};

export default ContactCard;