import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProductListPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('/api/products/');
                setProducts(response.data);
                setLoading(false);
            } catch (err) {
                setError('Ürünler yüklenirken bir hata oluştu.');
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="container">
            <h1>Ürünler</h1>
            <div className="product-list">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <Link to={`/products/${product.slug}`}>
                            {product.image && <img src={product.image} alt={product.name} />}
                            <h2>{product.name}</h2>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductListPage;
