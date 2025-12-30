"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link";

export default function Home() {
  return (
   <>
<div className="contianer mx-auto text-center mt-25 px-4">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">Welcome to ShopMart</h1>
    <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">Discover the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.</p>

    <Link href="/products"><Button  className=" p-6 mx-2"> Shop Now</Button></Link>
    <Link href="/categories"><Button className=" p-6 mx-2"> Browse Categories</Button></Link>


</div>
   </>
  );
}
