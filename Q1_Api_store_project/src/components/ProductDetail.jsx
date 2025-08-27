import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
    const { id } = useParams(); 
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${id}`);
            if (!response.ok) {
            throw new Error("Failed to fetch product");
            }
            const data = await response.json();
            setProduct(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;
    if (!product) return <p>Product not found.</p>;

    const styles = {
        product_detail: {
            backgroundColor: '#f7ececff',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '20px',
            fontFamily: 'Arial, sans-serif',
            color: '#070505ff',
            
        }
    }

    return (
        <div className="product-detail" style={styles.product_detail}>
            <Link to="/">Back to Products</Link>
            <h2>{product.title}</h2>
            <img src={product.image} alt={product.title} />
            <p><strong>Price:</strong> ${product.price}</p>
            <p>{product.description}</p>
            <p><em>Category: {product.category}</em></p>
        </div>
    );

 
}
