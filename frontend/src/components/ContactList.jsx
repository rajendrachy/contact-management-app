import React from 'react';
import ContactCard from './ContactCard';

const ContactList = ({ contacts, onUpdate, onDelete }) => {
    if (contacts.length === 0) {
        return (
            <div className="no-contacts">
                <p>📭 No contacts found. Add your first contact!</p>
            </div>
        );
    }

    return (
        <div className="contact-list">
            <h2>📇 Contact List ({contacts.length})</h2>
            <div className="contacts-grid">
                {contacts.map(contact => (
                    <ContactCard
                        key={contact._id}
                        contact={contact}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
};

export default ContactList;
