'use client'

import React, { useContext, useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WishlistContext } from '../context/WishlistContext'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

export default function WishlistButton({ productId }: { productId: string }) {
    const { wishlistData, addToWishlist, removeFromWishlist } = useContext(WishlistContext)
    const { status } = useSession()
    const router = useRouter()
    const [isWishlisted, setIsWishlisted] = useState(false)

    useEffect(() => {
        if (wishlistData?.data) {
            setIsWishlisted(wishlistData.data.some(item => item._id === productId))
        }
    }, [wishlistData, productId])

    const toggleWishlist = async (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        if (status !== 'authenticated') {
            router.push('/login')
            return
        }

        if (isWishlisted) {
            await removeFromWishlist(productId)
        } else {
            await addToWishlist(productId)
        }
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-red-50"
            onClick={toggleWishlist}
        >
            <Heart
                className={cn(
                    "w-6 h-6 transition-colors",
                    isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"
                )}
            />
        </Button>
    )
}
