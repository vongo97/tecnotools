'use client';

import { useState } from 'react';
import ProductExplorer from './ProductExplorer';
import ExitIntent from './ExitIntent';
import Toast from './Toast';

interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number | null;
  image: string;
  categoryId: string;
  rating: number | null;
  isFeatured: boolean;
  specs: string[];
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface HomeClientWrapperProps {
  products: Product[];
  categories: Category[];
}

export default function HomeClientWrapper({ products, categories }: HomeClientWrapperProps) {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
    // Auto-cerrar después de 4 segundos
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <>
      {/* EXPLORADOR DE PRODUCTOS */}
      <ProductExplorer products={products} categories={categories} />

      {/* EXIT INTENT MODAL */}
      <ExitIntent
        onSuccess={(msg) => showToast(msg, 'success')}
        onError={(msg) => showToast(msg, 'error')}
      />

      {/* TOAST NOTIFICACIONES */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
export { HomeClientWrapper };
