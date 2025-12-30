'use client'

import React, { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Package, Truck, CheckCircle, Clock } from 'lucide-react'
import { getAllOrdersAction } from './_action/orders.action'
import Loading from '../loading'
import Image from 'next/image'
import Link from 'next/link'

export default function OrdersPage() {
    const { data: session, status }: any = useSession()
    const [orders, setOrders] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (session?.token) {
            try {
                // Manually decode JWT to get user ID (since jwt-decode is not installed)
                const payloadBase64 = session.token.split('.')[1]
                const decodedPayload = JSON.parse(atob(payloadBase64))
                const userId = decodedPayload.id

                const fetchOrders = async () => {
                    const data = await getAllOrdersAction(userId)
                    setOrders(data)
                    setIsLoading(false)
                }
                fetchOrders()
            } catch (error) {
                console.error("Failed to decode token", error)
                setIsLoading(false)
            }
        } else if (status === 'unauthenticated') {
            setIsLoading(false)
        }
    }, [session, status])

    if (isLoading) return <Loading />

    if (!session) {
        return <div className="text-center py-20 text-xl font-bold">Please login to view your orders</div>
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">My Orders</h1>

            {orders.length > 0 ? (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <Card key={order._id} className="overflow-hidden border-primary/20 hover:shadow-lg transition-shadow">
                            <CardHeader className="bg-muted/30 flex flex-row items-center justify-between py-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Package className="w-5 h-5 text-primary" />
                                        <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                                    </div>
                                    <CardDescription>Placed on {new Date(order.createdAt).toLocaleDateString()}</CardDescription>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Total Amount</p>
                                    <p className="text-xl font-bold">EGP {order.totalOrderPrice}</p>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-2 space-y-4">
                                        {order.cartItems.map((item: any) => (
                                            <div key={item._id} className="flex gap-4 p-3 rounded-lg border border-dashed hover:border-primary/50 transition-colors">
                                                <div className="relative h-20 w-20 flex-shrink-0">
                                                    <Image
                                                        src={item.product.imageCover}
                                                        alt={item.product.title}
                                                        fill
                                                        className="object-cover rounded-md"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-semibold line-clamp-1">{item.product.title}</h4>
                                                    <p className="text-sm text-muted-foreground">Qty: {item.count}</p>
                                                    <p className="font-bold text-primary">EGP {item.price}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <h4 className="font-bold mb-3 flex items-center gap-2">
                                                <Truck className="w-4 h-4" /> Shipping Status
                                            </h4>
                                            <div className="space-y-2">
                                                <Badge variant={order.isPaid ? "default" : "destructive"} className="w-full justify-center py-1">
                                                    {order.isPaid ? <><CheckCircle className="w-4 h-4 mr-2" /> Paid</> : <><Clock className="w-4 h-4 mr-2" /> Unpaid</>}
                                                </Badge>
                                                <Badge variant={order.isDelivered ? "default" : "secondary"} className="w-full justify-center py-1">
                                                    {order.isDelivered ? <><CheckCircle className="w-4 h-4 mr-2" /> Delivered</> : <><Clock className="w-4 h-4 mr-2" /> In Transit</>}
                                                </Badge>
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="font-bold mb-1">Payment Method</h4>
                                            <p className="text-sm capitalize">{order.paymentMethodType}</p>
                                        </div>

                                        <div>
                                            <h4 className="font-bold mb-1">Ship to</h4>
                                            <p className="text-sm text-muted-foreground">{order.shippingAddress.city}</p>
                                            <p className="text-sm text-muted-foreground line-clamp-2">{order.shippingAddress.details}</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 border rounded-xl bg-muted/20">
                    <p className="text-xl text-muted-foreground mb-4">You haven't placed any orders yet.</p>
                    <Link href="/products">
                        <Button>Start Shopping</Button>
                    </Link>
                </div>
            )}
        </div>
    )
}
