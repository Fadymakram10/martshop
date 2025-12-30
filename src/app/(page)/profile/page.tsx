'use client'

import React, { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { User, Mail, Shield, LogOut, ShoppingBag, Heart, Package, Edit2, Loader, Phone } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { updateMeAction } from './_action/updateMe.action'
import toast from 'react-hot-toast'

export default function Profile() {
  const { data: session, status, update } = useSession()
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  if (status === 'unauthenticated') {
    redirect('/login')
  }

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const user = session?.user

  const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsUpdating(true)
    const formData = new FormData(e.currentTarget)
    const values = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
    }

    const data = await updateMeAction(values)

    if (data.message === "success") {
      toast.success("Profile updated successfully!")
      // Update session data
      await update({
        ...session,
        user: {
          ...session?.user,
          ...values
        }
      })
      setIsDialogOpen(false)
    } else {
      toast.error(data.message || "Failed to update profile")
    }
    setIsUpdating(false)
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Account Overview</h1>
        <p className="text-muted-foreground mt-2">Manage your profile and view your activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Info Card */}
        <Card className="md:col-span-2 shadow-lg border-primary/10 overflow-hidden">
          <CardHeader className="bg-primary/5 pb-8">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <CardTitle className="text-2xl">{user?.name}</CardTitle>
                <CardDescription className="text-lg">{user?.role?.toUpperCase()}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8 space-y-6">
            <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
              <div className="p-2 rounded-full bg-background border shadow-sm">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Email Address</p>
                <p className="text-base font-semibold">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
              <div className="p-2 rounded-full bg-background border shadow-sm">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Account Status</p>
                <p className="text-base font-semibold">Active & Secured</p>
              </div>
            </div>

            {user?.phone && (
              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
                <div className="p-2 rounded-full bg-background border shadow-sm">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                  <p className="text-base font-semibold">{user?.phone}</p>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="border-t bg-muted/10 flex justify-between px-6 py-4">
            <Button variant="outline" className="text-destructive hover:bg-destructive/10" onClick={() => signOut({ callbackUrl: '/' })}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="default">
                  <Edit2 className="h-4 w-4 mr-2" />
                  Update Profile
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile here. Click save when you're done.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleUpdateProfile}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">Name</Label>
                      <Input id="name" name="name" defaultValue={user?.name} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="email" className="text-right">Email</Label>
                      <Input id="email" name="email" defaultValue={user?.email} className="col-span-3" type="email" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="phone" className="text-right">Phone</Label>
                      <Input id="phone" name="phone" defaultValue={(user as any)?.phone || ""} className="col-span-3" required />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" disabled={isUpdating}>
                      {isUpdating ? <Loader className="animate-spin mr-2 h-4 w-4" /> : null}
                      Save changes
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </CardFooter>
        </Card>

        {/* Quick Links Card */}
        <div className="space-y-6">
          <Card className="shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Link href="/cart" className="w-full">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <ShoppingBag className="h-5 w-5" />
                  My Shopping Cart
                </Button>
              </Link>
              <Link href="/wishlist" className="w-full">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <Heart className="h-5 w-5" />
                  My Wishlist
                </Button>
              </Link>
              <Link href="/orders" className="w-full">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <Package className="h-5 w-5" />
                  My Orders
                </Button>
              </Link>
              <Link href="/products" className="w-full">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <Package className="h-5 w-5" />
                  Browse Products
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="shadow-md bg-primary text-primary-foreground">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Member Benefits</CardTitle>
            </CardHeader>
            <CardContent className="text-sm opacity-90">
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-white" />
                  Exclusive member discounts
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-white" />
                  Early access to sales
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-white" />
                  Free shipping on orders over $500
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

