import { CategoryI } from '@/interfaces'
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

export default async function categories() {

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories")
  const { data: categories }: { data: CategoryI[] } = await response.json()
  console.log(categories)
  return (
    <>
      <h1 className='w-6xl p-4'>categories</h1>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((category) => <div key={category._id}>
          <Link href={`/products?category=${category._id}`}>
            <Card className='cursor-pointer hover:shadow-lg transition-shadow'>
              <CardHeader>
                <Image src={category.image} className='w-4xl' alt='' width={300} height={300} />
                <CardDescription className='justify-center flex'>{category.slug}</CardDescription>



              </CardHeader>
            </Card>
          </Link>
        </div>)}
      </div>
    </>
  )
}