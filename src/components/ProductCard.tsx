import Link from 'next/link';
import Image from 'next/image';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link href={`/products/${product.id}`} passHref>
      <div style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}>
        <div style={{ position: 'relative', width: '100%', height: '200px' }}>
          <Image
            src={product.thumbnail}
            alt={product.title}
            layout="fill"
            objectFit="cover"
            priority
          />
        </div>
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{product.title}</h3>
          <p style={{ margin: '0 0 1rem 0', color: '#555' }}>
            {product.description.length > 100 
              ? `${product.description.substring(0, 100)}...` 
              : product.description}
          </p>
          <p style={{ margin: 'auto 0 0 0', fontWeight: 'bold', fontSize: '1.5rem', color: '#333' }}>
            ${product.price}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;