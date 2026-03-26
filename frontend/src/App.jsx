import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

// Set API URL - uses deployed backend or localhost for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/contacts`);
            setContacts(response.data);
            setLoading(false);
        } catch (error) {
            setError('Error fetching contacts');
            setLoading(false);
        }
    };

    const handleContactAdded = (newContact) => {
        setContacts([newContact, ...contacts]);
    };

    const handleContactUpdate = (updatedContact) => {
        setContacts(contacts.map(contact => 
            contact._id === updatedContact._id ? updatedContact : contact
        ));
    };

    const handleContactDelete = (contactId) => {
        setContacts(contacts.filter(contact => contact._id !== contactId));
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loader"></div>
                <p>Loading contacts...</p>
            </div>
        );
    }

    return (
        <div className="App">
            <header className="app-header">
                <h1>📞 Contact Management System</h1>
                <p>Manage your contacts efficiently</p>
            </header>
            <main className="app-main">
                <ContactForm onContactAdded={handleContactAdded} />
                {error && <div className="error-message">{error}</div>}
                <ContactList 
                    contacts={contacts}
                    onUpdate={handleContactUpdate}
                    onDelete={handleContactDelete}
                />
            </main>
        </div>
    );
}

export default App;