import { BrandI } from '@/interfaces'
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
import Link from 'next/link'

export default async function brands() {

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands")
  const { data: brands }: { data: BrandI[] } = await response.json()
  console.log(brands)
  return (
    <>
      <h1 className='w-6xl p-4'>Brands</h1>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {brands.map((brand) => <div key={brand._id}>
          <Link href={`/products?brand=${brand._id}`}>
            <Card className='cursor-pointer hover:shadow-lg transition-shadow'>
              <CardHeader>
                <Image src={brand.image} className='w-full' alt='' width={300} height={300} />
                <CardDescription className='justify-center flex'>{brand.slug}</CardDescription>



              </CardHeader>
            </Card>
          </Link>
        </div>)}
      </div>
    </>
  )
}