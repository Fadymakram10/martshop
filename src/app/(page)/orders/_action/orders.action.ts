'use server'

import { getUserToken } from "@/app/Helpers/getUserToken"

export async function createCashOrderAction(cartId: string, shippingAddress: { details: string, phone: string, city: string }) {
    const token = await getUserToken()
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                token: token as string
            },
            body: JSON.stringify({ shippingAddress })
        })
        const data = await response.json()
        return data
    } catch (error) {
        return { message: "Internal Server Error", statusMsg: "fail" }
    }
}

export async function getAllOrdersAction(userId: string) {
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`, {
            method: 'GET'
        })
        const data = await response.json()
        return data
    } catch (error) {
        return { message: "Internal Server Error", statusMsg: "fail" }
    }
}
