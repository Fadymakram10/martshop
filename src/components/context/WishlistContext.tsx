'use client'
import { WishlistResponse } from "@/interfaces/wishlist";
import { createContext, ReactNode, useEffect, useState } from "react";
import { addToWishlistAction, removeFromWishlistAction } from "@/app/(page)/wishlist/_action/wishlist.action";
import toast from "react-hot-toast";

export const WishlistContext = createContext<{
    wishlistData: WishlistResponse | null,
    setWishlistData: (value: WishlistResponse | null) => void,
    isLoading: boolean,
    setIsLoading: (value: boolean) => void,
    getWishlist: () => void,
    addToWishlist: (productId: string) => Promise<void>,
    removeFromWishlist: (productId: string) => Promise<void>,
}>({
    wishlistData: null,
    setWishlistData: () => { },
    isLoading: false,
    setIsLoading: () => { },
    getWishlist: () => { },
    addToWishlist: async () => { },
    removeFromWishlist: async () => { },
})

export default function WishlistContextProvider({ children }: { children: ReactNode }) {
    const [wishlistData, setWishlistData] = useState<WishlistResponse | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function getWishlist() {
        setIsLoading(true)
        try {
            const response = await fetch('/api/get-wishlist')
            const data: WishlistResponse = await response.json()
            setWishlistData(data)
        } catch (error) {
            console.error("Error fetching wishlist:", error)
        } finally {
            setIsLoading(false)
        }
    }

    async function addToWishlist(productId: string) {
        setIsLoading(true)
        try {
            const data = await addToWishlistAction(productId)
            if (data.status === 'success') {
                toast.success(data.message || "Added to wishlist")
                getWishlist()
            } else {
                toast.error(data.message || "Failed to add to wishlist")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    async function removeFromWishlist(productId: string) {
        setIsLoading(true)
        try {
            const data = await removeFromWishlistAction(productId)
            if (data.status === 'success') {
                toast.success(data.message || "Removed from wishlist")
                getWishlist()
            } else {
                toast.error(data.message || "Failed to remove from wishlist")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getWishlist()
    }, [])

    return (
        <WishlistContext.Provider value={{
            wishlistData,
            setWishlistData,
            isLoading,
            setIsLoading,
            getWishlist,
            addToWishlist,
            removeFromWishlist
        }}>
            {children}
        </WishlistContext.Provider>
    )
}
