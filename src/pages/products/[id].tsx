import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Head from 'next/head';

interface ProductDetail {
  id: number;
  title: string;
  description: string;
  price: number;
  availabilityStatus: string;
  images: string[];
}

const ProductPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      async function fetchProduct() {
        setLoading(true);
        setError(null);
        try {
          const res = await fetch(`https://dummyjson.com/products/${id}`);
          if (!res.ok) {
            throw new Error('Product not found or API error.');
          }
          const data = await res.json();
          setProduct(data);
        } catch (err) {
          console.error('Failed to fetch product:', err);
          setError('Product not found or an error occurred.');
        } finally {
          setLoading(false);
        }
      }
      fetchProduct();
    }
  }, [id]);

  const handleNextImage = () => {
    if (product?.images) {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
    }
  };

  const handlePrevImage = () => {
    if (product?.images) {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + product.images.length) % product.images.length);
    }
  };

  if (loading) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Loading product details...</p>;
  }

  if (error || !product) {
    return <p style={{ textAlign: 'center', marginTop: '2rem', color: 'red' }}>{error || 'Product not found.'}</p>;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <Head>
        <title>{product.title}</title>
        <meta name="description" content={product.description} />
      </Head>
      <button onClick={() => router.back()} style={{ marginBottom: '1rem', cursor: 'pointer' }}>
        ← Back to Products
      </button>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', textAlign: 'center' }}>{product.title}</h1>
        <div style={{ position: 'relative', width: '100%', maxWidth: '600px', height: '400px' }}>
          <Image
            src={product.images[currentImageIndex]}
            alt={product.title}
            layout="fill"
            objectFit="contain"
            priority
          />
          {product.images.length > 1 && (
            <>
              <button 
                onClick={handlePrevImage} 
                style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer' }}>
                &lt;
              </button>
              <button 
                onClick={handleNextImage} 
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer' }}>
                &gt;
              </button>
            </>
          )}
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', color: '#555' }}>{product.description}</p>
          <h2 style={{ fontSize: '2rem', color: '#333' }}>${product.price}</h2>
          <div style={{
            padding: '0.5rem 1rem',
            borderRadius: '50px',
            backgroundColor: product.availabilityStatus === 'In Stock' ? 'lightgreen' : '#ffcccb',
            display: 'inline-block'
          }}>
            <strong>Availability:</strong> {product.availabilityStatus}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;