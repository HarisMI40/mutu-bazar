"use client";

import { Heart, Sparkles } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner"; // Import toast dari sonner
import { useRouter } from "next/navigation";
import { BProgress } from '@bprogress/core';


type Props = {
  productId: string;
  productName: string; // Tambahkan nama produk untuk notifikasi
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "floating" | "sparkle" | "glow" | "minimal";
  showToast?: boolean;
};

export default function WishlistButton({
  productId,
  productName,
  className,
  size = "md",
  variant = "default",
  showToast = true,
}: Props) {
  const { isInWishlist, toggleWishlist, isLoaded } = useWishlist();
  const [isAnimating, setIsAnimating] = useState(false);
  const [justToggled, setJustToggled] = useState(false);
  const [showToastMessage, setShowToastMessage] = useState(false);
  const router = useRouter();

  if (!isLoaded) {
    return null;
  }

  const isWishlisted = isInWishlist(productId);

  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const buttonSizeClasses = {
    sm: "p-1",
    md: "p-2",
    lg: "p-3",
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Trigger animation
    setIsAnimating(true);
    setJustToggled(true);

    // Toggle wishlist
    toggleWishlist(productId);

    // Tampilkan notifikasi menggunakan sonner
    if (!isWishlisted) {
      toast.success(`${productName} ditambahkan ke wishlist!`, {
        description: "Produk telah disimpan dalam daftar favorit Anda.",
        action: {
          label: "Lihat Wishlist",
          onClick: () => {
            BProgress.start();
            router.push('/wishlist');
          },
        },
      });
    } else {
      toast.error(`${productName} dihapus dari wishlist.`);
    }

    if (showToast) {
      setShowToastMessage(true);
      setTimeout(() => {
        setShowToastMessage(false);
      }, 2000);
    }

    setTimeout(() => {
      setIsAnimating(false);
    }, 800);

    setTimeout(() => {
      setJustToggled(false);
    }, 1200);
  };

  // Variant-specific styles
  const getVariantStyles = () => {
    switch (variant) {
      case "floating":
        return {
          button: cn(
            "relative overflow-hidden rounded-full transition-all duration-300",
            "hover:shadow-lg hover:shadow-red-200 hover:-translate-y-1",
            "active:translate-y-0 active:shadow-md",
            isWishlisted
              ? "bg-red-50 shadow-md shadow-red-100"
              : "bg-white shadow-sm",
            isAnimating && "animate-bounce"
          ),
          heart: cn(
            "transition-all duration-300",
            isWishlisted
              ? "fill-red-500 text-red-500 drop-shadow-sm"
              : "text-gray-400 hover:text-red-400"
          ),
        };

      case "sparkle":
        return {
          button: cn(
            "relative rounded-full transition-all duration-300",
            "hover:bg-gradient-to-r hover:from-pink-50 hover:to-red-50",
            "focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2",
            isAnimating && "animate-pulse"
          ),
          heart: cn(
            "transition-all duration-300",
            isWishlisted
              ? "fill-red-500 text-red-500 filter drop-shadow-lg"
              : "text-gray-400 hover:text-pink-500"
          ),
        };

      case "glow":
        return {
          button: cn(
            "relative rounded-full transition-all duration-300",
            "focus:outline-none",
            isWishlisted && "animate-glow",
            isAnimating && "scale-110"
          ),
          heart: cn(
            "transition-all duration-500",
            isWishlisted
              ? "fill-red-500 text-red-500 animate-heart-beat"
              : "text-gray-400 hover:text-red-500"
          ),
        };

      case "minimal":
        return {
          button: cn(
            "rounded-full transition-all duration-200",
            "hover:bg-gray-50 active:scale-95",
            isAnimating && "animate-ping"
          ),
          heart: cn(
            "transition-all duration-200",
            isWishlisted
              ? "fill-red-500 text-red-500"
              : "text-gray-400 hover:text-red-500"
          ),
        };

      default:
        return {
          button: cn(
            "rounded-full transition-all duration-300 ease-out",
            "hover:bg-gray-100 hover:scale-105",
            "focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2",
            "active:scale-95",
            isAnimating && "scale-125"
          ),
          heart: cn(
            "transition-all duration-300 ease-out",
            "drop-shadow-sm",
            isWishlisted
              ? "fill-red-500 text-red-500 scale-110"
              : "text-gray-400 hover:text-red-400",
            isAnimating && "animate-wiggle",
            justToggled && isWishlisted && "animate-pulse"
          ),
        };
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        className={cn(buttonSizeClasses[size], variantStyles.button, className)}
        title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart className={cn(sizeClasses[size], variantStyles.heart)} />
      </button>

      {/* Floating hearts animation for default and floating variants */}
      {justToggled &&
        isWishlisted &&
        (variant === "default" || variant === "floating") && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 animate-float-up opacity-0">
              <Heart className="h-3 w-3 fill-red-400 text-red-400" />
            </div>
            <div className="absolute top-0 left-1/3 transform -translate-x-1/2 animate-float-up-delayed opacity-0">
              <Heart className="h-2 w-2 fill-pink-400 text-pink-400" />
            </div>
            <div className="absolute top-0 right-1/3 transform translate-x-1/2 animate-float-up-delayed-2 opacity-0">
              <Heart className="h-2 w-2 fill-red-300 text-red-300" />
            </div>
          </div>
        )}

      {/* Sparkle animation for sparkle variant */}
      {justToggled && isWishlisted && variant === "sparkle" && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 animate-float-up opacity-0">
            <Sparkles className="h-3 w-3 text-yellow-400" />
          </div>
          <div className="absolute top-0 left-1/4 transform -translate-x-1/2 animate-float-up-delayed opacity-0">
            <Sparkles className="h-2 w-2 text-pink-400" />
          </div>
          <div className="absolute top-0 right-1/4 transform translate-x-1/2 animate-float-up-delayed-2 opacity-0">
            <Sparkles className="h-2 w-2 text-purple-400" />
          </div>
        </div>
      )}

      {/* Ripple effect for default variant */}
      {isAnimating && variant === "default" && (
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "animate-ping opacity-75",
            isWishlisted ? "bg-red-400" : "bg-gray-400"
          )}
        />
      )}

      {/* Toast notification */}
      {showToastMessage && (
        <div
          className={cn(
            "absolute -top-8 left-1/2 transform -translate-x-1/2",
            "bg-black text-white text-xs rounded px-2 py-1",
            "animate-float-up-delayed opacity-0 whitespace-nowrap"
          )}
        >
          {isWishlisted ? "Added to wishlist!" : "Removed from wishlist"}
        </div>
      )}
    </div>
  );
}
