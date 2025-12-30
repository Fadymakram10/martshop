
import { ProductI } from '@/interfaces';
import { Params } from 'next/dist/server/request/params'
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import Mystaricon from '@/components/mystaricon/mystaricon';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import ProductSlider from '@/components/productSlider/productSlider';
import AddToCart from '@/components/addToCart/AddToCart';
import WishlistButton from '@/components/wishlist/WishlistButton';

export default async function ProductDetails({ params }: { params: Params }) {
  let { productid } = await params
  console.log(productid);
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/products/" + productid)

  const { data: Product }: { data: ProductI } = await response.json()
  console.log(Product);








  return <>
    <Card className='grid md:grid-cols-2 items-center w-3/4 mx-auto gap-4'>
      <div>
        <ProductSlider images={Product.images} altContent={Product.title} />


      </div>

      <div>
        <CardHeader>
          <CardDescription>{Product.brand.name}</CardDescription>
          <CardTitle>{Product.title}</CardTitle>
          <CardDescription>{Product.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>{Product.category.name}</CardDescription>
          <div className='flex'>
            <Mystaricon />
            <Mystaricon />
            <Mystaricon />
            <Mystaricon />
            <p className='font-bold'>{Product.ratingsQuantity} </p>
          </div>
          <div className='flex justify-between my-3'>

            <p className='font-bold'>{Product.price}EGP </p>
            <p className='font-bold'> Quantity: {Product.quantity} </p>

          </div>
        </CardContent>
        <CardFooter className='gap-2'>
          <AddToCart productId={Product._id} />
          <WishlistButton productId={Product._id} />
        </CardFooter>
      </div>
    </Card>


  </>
}
