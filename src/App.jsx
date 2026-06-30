import { useState, useEffect } from 'react'
import { getElectronics } from './services/api';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import './App.css';
function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getElectronics();
        setProducts(data);
      } catch (err) {
        setError("Error de conexin: No se pudo obtener la lista de productos.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []); //la petición se realiza solo al montar el componente.
  if (loading) return <div className="loader">Cargando catlogo...</div>;
  if (error) return <div className="error-msg">{error}</div>;
  return (
    <div className="main-container">
      {/* Navbar ser llamado aqui */}
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}


export default App
