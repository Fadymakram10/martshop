'use client'

import React, { useContext } from 'react'
import { WishlistContext } from '@/components/context/WishlistContext'
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Loader, Trash2, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import AddToCart from '@/components/addToCart/AddToCart'
import Loading from '../loading'

export default function WishlistPage() {
    const { wishlistData, isLoading, removeFromWishlist } = useContext(WishlistContext)

    if (isLoading && !wishlistData) return <Loading />

    return (
        <div className="container mx-auto py-8">
            <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

            {wishlistData?.data && wishlistData.data.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {wishlistData.data.map((product) => (
                        <Card key={product.id} className="h-full flex flex-col hover:shadow-lg transition-shadow">
                            <Link href={`/products/${product.id}`} className="flex-1">
                                <CardHeader>
                                    <div className="relative aspect-square w-full">
                                        <Image
                                            src={product.imageCover}
                                            alt={product.title}
                                            fill
                                            className="object-cover rounded-t-lg"
                                        />
                                    </div>
                                    <CardDescription className="mt-2 text-primary font-medium">
                                        {product.brand.name}
                                    </CardDescription>
                                    <CardTitle className="text-lg line-clamp-1">
                                        {product.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-xl font-bold">EGP {product.price}</p>
                                </CardContent>
                            </Link>
                            <CardFooter className="flex flex-col gap-2 p-4 pt-0">
                                <AddToCart productId={product._id} />
                                <Button
                                    variant="destructive"
                                    className="w-full"
                                    onClick={() => removeFromWishlist(product._id)}
                                >
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Remove
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center min-h-[50vh] border rounded-xl bg-muted/20">
                    <p className="text-xl text-muted-foreground mb-4">Your wishlist is empty</p>
                    <Link href="/products">
                        <Button variant="default" size="lg">Explore Products</Button>
                    </Link>
                </div>
            )}
        </div>
    )
}
