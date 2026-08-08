"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Product } from "@/types";

interface OrderModalContextType {
  isOpen: boolean;
  selectedProduct: Product | null;
  openOrderModal: (product: Product) => void;
  closeOrderModal: () => void;
  isSizeChartOpen: boolean;
  openSizeChart: (product: Product) => void;
  closeSizeChart: () => void;
  confirmSizeChart: () => void;
}

const OrderModalContext = createContext<OrderModalContextType | undefined>(
  undefined
);

export function OrderModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);

  const openOrderModal = useCallback((product: Product) => {
    setSelectedProduct(product);
    setIsOpen(true);
  }, []);

  const closeOrderModal = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  }, []);

  const openSizeChart = useCallback((product: Product) => {
    setSelectedProduct(product);
    setIsSizeChartOpen(true);
  }, []);

  const closeSizeChart = useCallback(() => {
    setIsSizeChartOpen(false);
  }, []);

  const confirmSizeChart = useCallback(() => {
    setIsSizeChartOpen(false);
    // Open the order modal after size chart confirmation
    setTimeout(() => {
      if (selectedProduct) {
        setIsOpen(true);
      }
    }, 300);
  }, [selectedProduct]);

  return (
    <OrderModalContext.Provider
      value={{ 
        isOpen, 
        selectedProduct, 
        openOrderModal, 
        closeOrderModal,
        isSizeChartOpen,
        openSizeChart,
        closeSizeChart,
        confirmSizeChart
      }}
    >
      {children}
    </OrderModalContext.Provider>
  );
}

export function useOrderModal() {
  const context = useContext(OrderModalContext);
  if (!context) {
    throw new Error("useOrderModal must be used within OrderModalProvider");
  }
  return context;
}
