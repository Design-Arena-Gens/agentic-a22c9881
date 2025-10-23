'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [productId, setProductId] = useState<string>('');

  useEffect(() => {
    params.then(p => {
      setProductId(p.id);
      fetchProduct(p.id);
    });
  }, []);

  const fetchProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();
      setProduct(data.product);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async () => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }

    setPurchasing(true);
    alert('Demo: Payment integration would process here. In production, this would use Stripe.');
    setPurchasing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-red-600">Product not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <h1 className="text-2xl font-bold text-purple-600">NetWeave Pro</h1>
            </Link>
            <Link href="/products" className="text-gray-600 hover:text-gray-900">
              Back to Products
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 h-96 bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center">
              <div className="text-white text-9xl">📦</div>
            </div>
            <div className="md:w-1/2 p-8">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                <span className={`px-3 py-1 text-sm rounded-full ${
                  product.type === 'digital'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {product.type}
                </span>
              </div>

              <div className="mb-6">
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  ${product.price}
                </div>
                <div className="text-sm text-gray-600">Category: {product.category}</div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-bold mb-2">Description</h3>
                <p className="text-gray-700">{product.description}</p>
              </div>

              <div className="mb-6 p-4 bg-purple-50 rounded-lg">
                <h3 className="text-lg font-bold mb-2 text-purple-900">Commission Structure</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Level 1 (Direct Referrals):</span>
                    <span className="font-bold text-purple-600">{product.commission.level1}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Level 2:</span>
                    <span className="font-bold text-purple-600">{product.commission.level2}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Level 3:</span>
                    <span className="font-bold text-purple-600">{product.commission.level3}%</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handlePurchase}
                disabled={purchasing}
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-50"
              >
                {purchasing ? 'Processing...' : 'Purchase Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
