'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TeamPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [tree, setTree] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    fetchDownline(parsedUser.affiliateId);
  }, []);

  const fetchDownline = async (affiliateId: string) => {
    try {
      const res = await fetch(`/api/users/${affiliateId}/downline`);
      const data = await res.json();
      setTree(data.tree);
    } catch (error) {
      console.error('Error fetching downline:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderTree = (node: any, level: number = 0) => {
    if (!node) return null;

    return (
      <div className={`ml-${level * 8}`}>
        <div className={`bg-white rounded-lg p-4 shadow-sm mb-2 border-l-4 ${
          level === 0 ? 'border-purple-600' : level === 1 ? 'border-blue-500' : 'border-cyan-400'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <div className="font-bold text-gray-900">{node.name}</div>
              <div className="text-sm text-gray-600">{node.email}</div>
              <div className="text-xs text-gray-500">ID: {node.id}</div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">
                ${node.earnings?.toFixed(2) || '0.00'}
              </div>
              <div className="text-xs text-gray-600">Earnings</div>
            </div>
          </div>
        </div>
        {node.children && node.children.length > 0 && (
          <div className="ml-8 mt-2 border-l-2 border-gray-300 pl-4">
            {node.children.map((child: any, index: number) => (
              <div key={index}>
                {renderTree(child, level + 1)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold text-purple-600">NetWeave Pro</h1>
              <div className="flex space-x-4">
                <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
                  Dashboard
                </Link>
                <Link href="/products" className="text-gray-600 hover:text-gray-900">
                  Products
                </Link>
                <Link href="/team" className="text-gray-900 font-medium">
                  My Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Team Structure</h1>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl text-gray-600">Loading team structure...</div>
          </div>
        ) : tree ? (
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="mb-4 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-bold text-blue-900 mb-2">Understanding Your Team:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• <span className="font-semibold">Purple Border</span>: You (Root)</li>
                <li>• <span className="font-semibold">Blue Border</span>: Level 1 (Direct referrals - {tree.children?.length || 0} members)</li>
                <li>• <span className="font-semibold">Cyan Border</span>: Levels 2-3 (Indirect referrals)</li>
              </ul>
            </div>
            {renderTree(tree)}
            {(!tree.children || tree.children.length === 0) && (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg mb-4">You haven't referred anyone yet</p>
                <p className="text-gray-500 text-sm">Share your referral link to start building your team!</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-red-600 text-lg">Unable to load team structure</p>
          </div>
        )}
      </div>
    </div>
  );
}
