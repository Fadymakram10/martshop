import { getUserToken } from "@/app/Helpers/getUserToken"
import { WishlistResponse } from "@/interfaces/wishlist"
import { NextResponse } from "next/server"

export async function GET() {
    const token = await getUserToken()
    const response = await fetch(`${process.env.API_URL}/wishlist`, {
        headers: {
            token: token as string
        }
    })
    const data: WishlistResponse = await response.json()
    return NextResponse.json(data)
}
