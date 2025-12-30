'use server'

import { getUserToken } from "@/app/Helpers/getUserToken"

export async function addToWishlistAction(productId: string) {
    const token = await getUserToken()
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
        method: 'POST',
        body: JSON.stringify({ productId }),
        headers: {
            token: token as string,
            'Content-Type': 'application/json'
        }
    })
    const data = await response.json()
    return data
}

export async function removeFromWishlistAction(productId: string) {
    const token = await getUserToken()
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
        method: 'DELETE',
        headers: {
            token: token as string
        }
    })
    const data = await response.json()
    return data
}

export async function getWishlistAction() {
    const token = await getUserToken()
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
        method: 'GET',
        headers: {
            token: token as string
        }
    })
    const data = await response.json()
    return data
}
