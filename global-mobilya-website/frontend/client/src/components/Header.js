import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container">
                <div className="logo">
                    <Link to="/">Global Mobilya</Link>
                </div>
                <nav>
                    <ul>
                        <li><Link to="/">Ana Sayfa</Link></li>
                        <li><Link to="/products">Ürünler</Link></li>
                        <li><Link to="/customers">Müşteriler</Link></li>
                        <li><Link to="/offers">Teklifler</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
