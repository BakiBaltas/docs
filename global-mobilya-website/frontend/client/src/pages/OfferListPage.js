import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const OfferListPage = () => {
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOffers = async () => {
            try {
                const response = await axios.get('/api/offers/');
                setOffers(response.data);
                setLoading(false);
            } catch (err) {
                setError('Teklifler yüklenirken bir hata oluştu.');
                setLoading(false);
            }
        };

        fetchOffers();
    }, []);

    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="container">
            <h1>Teklifler</h1>
            <Link to="/offers/new">
                <button style={{ marginBottom: '1rem' }}>Yeni Teklif Oluştur</button>
            </Link>
            <ul>
                {offers.map(offer => (
                    <li key={offer.id}>
                        Teklif #{offer.id} - {offer.customer.name} - Durum: {offer.status} - Tutar: {offer.total_amount}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default OfferListPage;
