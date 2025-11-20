import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const NewOfferPage = () => {
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [offerItems, setOfferItems] = useState([{ product: '', quantity: 1, unit_price: '' }]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const customersRes = await axios.get('/api/customers/');
                const productsRes = await axios.get('/api/products/');
                setCustomers(customersRes.data);
                setProducts(productsRes.data);
                setLoading(false);
            } catch (err) {
                setError('Veri yüklenirken bir hata oluştu.');
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleItemChange = (index, event) => {
        const values = [...offerItems];
        values[index][event.target.name] = event.target.value;
        setOfferItems(values);
    };

    const handleAddItem = () => {
        setOfferItems([...offerItems, { product: '', quantity: 1, unit_price: '' }]);
    };

    const handleRemoveItem = (index) => {
        const values = [...offerItems];
        values.splice(index, 1);
        setOfferItems(values);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const offerData = {
            customer: selectedCustomer,
            items: offerItems,
            status: 'draft',
        };
        try {
            await axios.post('/api/offers/create_with_items/', offerData);
            navigate('/offers');
        } catch (err) {
            setError('Teklif oluşturulurken bir hata oluştu.');
        }
    };

    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="container">
            <h1>Yeni Teklif Oluştur</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="customer-select">Müşteri:</label>
                    <select id="customer-select" value={selectedCustomer} onChange={(e) => setSelectedCustomer(e.target.value)} required>
                        <option value="">Müşteri Seçin</option>
                        {customers.map(customer => (
                            <option key={customer.id} value={customer.id}>{customer.name}</option>
                        ))}
                    </select>
                </div>

                <h3>Teklif Kalemleri</h3>
                {offerItems.map((item, index) => (
                    <div key={index}>
                        <select name="product" value={item.product} onChange={e => handleItemChange(index, e)} required>
                            <option value="">Ürün Seçin</option>
                            {products.map(product => (
                                <option key={product.id} value={product.id}>{product.name}</option>
                            ))}
                        </select>
                        <input type="number" name="quantity" value={item.quantity} onChange={e => handleItemChange(index, e)} min="1" />
                        <input type="number" name="unit_price" value={item.unit_price} onChange={e => handleItemChange(index, e)} placeholder="Birim Fiyat" required />
                        <button type="button" onClick={() => handleRemoveItem(index)}>Kaldır</button>
                    </div>
                ))}
                <button type="button" onClick={handleAddItem}>Kalem Ekle</button>

                <hr />
                <button type="submit">Teklifi Oluştur</button>
            </form>
        </div>
    );
};

export default NewOfferPage;
