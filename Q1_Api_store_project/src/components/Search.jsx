import React,{useState, useEffect} from "react";
import { Link } from "react-router-dom";
import './Search.css'; 

export default function Search() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);          
  const [error, setError] = useState(null); 
  const [products, setProducts] = useState([]);

useEffect(() => {

    const fetchProducts = async () =>{
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`https://fakestoreapi.com/products`);
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            setError(error.message);
        } finally { 
            setLoading(false);
        }
    }

    fetchProducts();
}, []);

const filteredProducts = products.filter(product =>
  product.title.toLowerCase().includes(input.toLowerCase())
);

const handleSearchChange = (e) => {
    setInput(e.target.value); 
};
return (
    <div className="search-container">
        <h1>Search Products</h1>
        <div className="search-input">
            <input
                type="text"
                value={input}
                onChange={handleSearchChange}
                placeholder="Search Product..."
            />
        </div>

        {loading && <p>Loading products...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        

        {!loading && !error && (
            filteredProducts.length > 0 ? (
                <div className="product-list">
                    {filteredProducts.map((product) => (

                    <Link 
                        key={product.id} 
                        to={`/product/${product.id}`} 
                        className="product-card"
                      >
                        <img src={product.image} alt={product.title} />
                        <h3>{product.title}</h3>
                        <p>Price: ${product.price}</p>
                        <p>{product.description}</p>
                    </Link>
                    ))}
                </div>
            ) : (
            <p>No products found.</p>
            )
        )}
    </div>
    
);
}