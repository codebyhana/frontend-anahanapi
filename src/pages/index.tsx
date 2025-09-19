import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Head from 'next/head';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const categoriesRes = await fetch('https://dummyjson.com/products/category-list');
        const categoriesData: string[] = await categoriesRes.json();
        setCategories(categoriesData);

        let url = 'https://dummyjson.com/products';
        if (selectedCategory) {
          url = `https://dummyjson.com/products/category/${selectedCategory}`;
        }
        url += `?sortBy=price&order=${sortOrder}`;
        
        const productsRes = await fetch(url);
        const productsData = await productsRes.json();
        
        setProducts(productsData.products);
      } catch (err) {
        console.error('Failed to fetch data:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [selectedCategory, sortOrder]);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <Head>
        <title>Product List - Optimisation Challenge</title>
        <meta name="description" content="A list of products with filtering and sorting features." />
      </Head>
      <h1 style={{ textAlign: 'center' }}>Product List</h1>
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <label style={{ marginRight: '1rem' }}>Filter by Category:</label>
          <select onChange={(e) => setSelectedCategory(e.target.value)} value={selectedCategory}>
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ marginRight: '1rem' }}>Sort by Price:</label>
          <select onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')} value={sortOrder}>
            <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
          </select>
        </div>
      </div>
      {loading && <p style={{ textAlign: 'center' }}>Loading products...</p>}
      {error && <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {!loading && !error && products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;