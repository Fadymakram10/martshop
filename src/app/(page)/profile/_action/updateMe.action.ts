'use server'

import { getUserToken } from "@/app/Helpers/getUserToken"

export async function updateMeAction(values: { name: string, email: string, phone: string }) {
    const token = await getUserToken()
    try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/updateMe/', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                token: token as string
            },
            body: JSON.stringify(values)
        })
        const data = await response.json()
        return data
    } catch (error) {
        return { message: "Internal Server Error", statusMsg: "fail" }
    }
}
