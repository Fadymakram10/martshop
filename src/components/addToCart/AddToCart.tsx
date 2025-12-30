'use client'
import React, { useContext, useState } from 'react'
import { CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { HeartIcon, Loader, ShoppingCartIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { CartContext } from '../context/CartContext'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { addToCartAction } from '@/app/(page)/products/_action/addToCart.action'



export default function AddToCart({ productId }: { productId: string }) {
  let { getCart, setCartData } = useContext(CartContext)
  const [isLoading, setIsLoading] = useState(false)
  const session = useSession()
  const router = useRouter()

  async function addProductToCart() {
    if (session.status == 'authenticated') {
      setIsLoading(true)
      const data = await addToCartAction(productId)
      data.status == 'success' && toast.success('Product added to cart successfully')
      setCartData(data)
      setIsLoading(false)
    } else {
      router.push('/login')
    }
  }

  return (
    <Button onClick={addProductToCart} className='grow cursor-pointer'>
      {isLoading ? <Loader className='animate-spin' /> : <ShoppingCartIcon />}
      Add to Cart
    </Button>
  )
}