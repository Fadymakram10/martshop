import { ProductI } from '@/interfaces'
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
import Image from 'next/image'
import Mystaricon from '@/components/mystaricon/mystaricon'
import { HeartIcon, ShoppingCartIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import AddToCart from '@/components/addToCart/AddToCart'
import WishlistButton from '@/components/wishlist/WishlistButton'
export default async function Products({ searchParams }: { searchParams: Promise<{ brand?: string, category?: string }> }) {
  const { brand, category } = await searchParams
  let url = "https://ecommerce.routemisr.com/api/v1/products"

  if (brand) {
    url += `?brand=${brand}`
  } else if (category) {
    url += `?category=${category}`
  }

  const response = await fetch(url)
  const { data: Products }: { data: ProductI[] } = await response.json()
  console.log(Products)
  return (
    <>
      <div className='p-4'>
        <h1 className='text-3xl font-bold mb-6'>
          {brand ? 'Brand Collection' : category ? 'Category Collection' : 'Products'}
        </h1>

        {Products.length === 0 ? (
          <div className='flex flex-col items-center justify-center min-h-[40vh] border rounded-xl bg-muted/20'>
            <p className='text-xl text-muted-foreground'>No products match this filter.</p>
            <Link href="/products">
              <Button variant="link" className="mt-2 font-bold text-lg">Clear All Filters</Button>
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Products.map((Product) => (
              <div key={Product.id}>
                <Card className='h-full flex flex-col hover:shadow-md transition-shadow'>
                  <Link href={'/products/' + Product.id} className="flex-1">
                    <CardHeader>
                      <Image src={Product.imageCover} className='w-full rounded-t-lg' alt={Product.title} width={300} height={300} />
                      <CardDescription className="mt-2 text-primary font-medium">{Product.brand.name}</CardDescription>
                      <CardTitle className="text-lg line-clamp-1">{Product.title.split(' ', 2).join(' ')}</CardTitle>
                      <CardDescription>{Product.category.name}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className='flex items-center gap-1 mb-2'>
                        <Mystaricon />
                        <span className="text-sm font-medium ml-1">{Product.ratingsAverage}</span>
                      </div>
                      <p className="text-xl font-bold text-foreground">
                        EGP {Product.price}
                      </p>
                    </CardContent>
                  </Link>
                  <CardFooter className='p-4 pt-0 gap-2'>
                    <AddToCart productId={Product._id} />
                    <WishlistButton productId={Product._id} />
                  </CardFooter>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
