import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerListPage = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/customers/');
            setCustomers(response.data);
            setLoading(false);
        } catch (err) {
            setError('Müşteriler yüklenirken bir hata oluştu.');
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/customers/', { name, email, phone });
            // Clear form
            setName('');
            setEmail('');
            setPhone('');
            // Refetch customers
            fetchCustomers();
        } catch (err) {
            setError('Müşteri eklenirken bir hata oluştu.');
        }
    };

    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="container">
            <h1>Müşteriler</h1>

            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
                <h2>Yeni Müşteri Ekle</h2>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="İsim" required />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-posta" />
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon" />
                <button type="submit">Ekle</button>
            </form>

            <h2>Mevcut Müşteriler</h2>
            <ul>
                {customers.map(customer => (
                    <li key={customer.id}>{customer.name} - {customer.email}</li>
                ))}
            </ul>
        </div>
    );
};

export default CustomerListPage;
