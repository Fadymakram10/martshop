'use client'
import React, { useRef, useState } from 'react'
import { Button } from '../ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { useSession } from 'next-auth/react'
import { createCashOrderAction } from '@/app/(page)/orders/_action/orders.action'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Loader } from 'lucide-react'

export default function CheckOut({ cartId }: { cartId: string }) {
  const { data: session }: any = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isCashLoading, setIsCashLoading] = useState(false)

  let detailsInPut = useRef<HTMLInputElement | null>(null)
  let citysInPut = useRef<HTMLInputElement | null>(null)
  let phonesInPut = useRef<HTMLInputElement | null>(null)

  async function checkOutSession() {
    setIsLoading(true)
    const shippingAddres = {
      details: detailsInPut.current?.value,
      phone: phonesInPut.current?.value,
      city: citysInPut.current?.value,
    }
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`, {
      method: 'post',
      body: JSON.stringify({ shippingAddres }),
      headers: {
        token: session?.token,
        'Content-type': 'application/JSON'
      }
    })
    const data = await response.json()
    console.log(data);
    if (data.status == 'success') {
      window.location.href = data.session.url
    } else {
      toast.error(data.message || "Failed to create checkout session")
    }
    setIsLoading(false)
  }

  async function handleCashOrder(e: React.FormEvent) {
    e.preventDefault()
    setIsCashLoading(true)
    const shippingAddress = {
      details: detailsInPut.current?.value || "",
      phone: phonesInPut.current?.value || "",
      city: citysInPut.current?.value || "",
    }

    const data = await createCashOrderAction(cartId, shippingAddress)

    if (data.status === 'success') {
      toast.success("Order placed successfully with Cash!")
      router.push('/orders')
    } else {
      toast.error(data.message || "Failed to place cash order")
    }
    setIsCashLoading(false)
  }

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className='w-full text-lg mt-4'>proceed to checkout</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Shipping Address</DialogTitle>
            <DialogDescription>
              Make sure that you entered the correct data
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCashOrder} className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="city">City</Label>
              <Input ref={citysInPut} id="city" name="city" required placeholder="Cairo" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="details">Address Details</Label>
              <Input ref={detailsInPut} id="details" name="details" required placeholder="Street name, Building No..." />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="phone">Phone</Label>
              <Input ref={phonesInPut} id="phone" name="phone" required placeholder="01XXXXXXXXX" />
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-2 mt-4">
              <DialogClose asChild>
                <Button type="button" variant="outline">Back to Cart</Button>
              </DialogClose>
              <Button type="submit" disabled={isCashLoading}>
                {isCashLoading ? <Loader className="animate-spin mr-2" /> : null}
                Cash
              </Button>
              <Button onClick={(e) => { e.preventDefault(); checkOutSession() }} type="button" variant="secondary" disabled={isLoading}>
                {isLoading ? <Loader className="animate-spin mr-2" /> : null}
                Pay with Card
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
