'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface QuoteContextType {
  isOpen: boolean;
  selectedProduct: { id: string; nombre: string } | null;
  openQuoteModal: (product: { id: string; nombre: string }) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ id: string; nombre: string } | null>(null);

  const openQuoteModal = (product: { id: string; nombre: string }) => {
    setSelectedProduct(product);
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
    setTimeout(() => setSelectedProduct(null), 300); // Wait for animation
  };

  return (
    <QuoteContext.Provider value={{ isOpen, selectedProduct, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return context;
}
