"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// 1. Definisikan bentuk (interface) dari context kita
interface PromoContextType {
  isPopupOpen: boolean;
  closePopup: () => void;
  isPlaySlideHero : boolean
}

// 2. Buat Context dengan nilai default
const PromoContext = createContext<PromoContextType | undefined>(undefined);

// 3. Buat Provider Component
export function PromoProvider({ children }: { children: ReactNode }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isPlaySlideHero, setPlaySideHero] = useState(false);

  // Logika untuk menampilkan popup hanya sekali per sesi
  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("promoPopupSeen");
    if (!hasSeenPopup) {
      setIsPopupOpen(true);
    }
  }, []);

  // Ini adalah fungsi yang akan kita panggil saat dialog ditutup
  const handleClosePopup = () => {
    setIsPopupOpen(false);
    sessionStorage.setItem("promoPopupSeen", "true");
    
    // INI BAGIAN UTAMA PERMINTAAN ANDA:
    console.log("🚀 Dialog promosi telah ditutup! Menjalankan aksi dari context...");
    setPlaySideHero(true)
  };

  const value = {
    isPopupOpen: isPopupOpen,
    closePopup: handleClosePopup,
    isPlaySlideHero
  };

  return <PromoContext.Provider value={value}>{children}</PromoContext.Provider>;
}

// 4. Buat Custom Hook untuk mempermudah penggunaan
export function usePromoContext() {
  const context = useContext(PromoContext);
  if (context === undefined) {
    throw new Error("usePromoContext must be used within a PromoProvider");
  }
  return context;
}