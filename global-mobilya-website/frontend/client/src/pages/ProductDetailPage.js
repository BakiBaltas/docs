import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetailPage = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`/api/products/${slug}/`);
                setProduct(response.data);
                setLoading(false);
            } catch (err) {
                setError('Ürün detayı yüklenirken bir hata oluştu.');
                setLoading(false);
            }
        };

        fetchProduct();
    }, [slug]);

    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div>{error}</div>;
    if (!product) return <div>Ürün bulunamadı.</div>;

    return (
        <div className="container">
            <h1>{product.name}</h1>
            {product.image && <img src={product.image} alt={product.name} style={{ maxWidth: '500px' }} />}
            <p>{product.description}</p>
        </div>
    );
};

export default ProductDetailPage;
