"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { Loader, Mail, ShieldCheck, KeyRound } from "lucide-react"
import toast from "react-hot-toast"
import { forgotPasswordAction, verifyResetCodeAction, resetPasswordAction } from "./_action/resetPassword.action"
import Link from "next/link"

const emailSchema = z.object({
    email: z.string().email('Invalid email address'),
})

const codeSchema = z.object({
    resetCode: z.string().min(1, 'Reset code is required'),
})

const resetSchema = z.object({
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
})

type Step = 'FORGOT' | 'VERIFY' | 'RESET'

export default function ResetPassword() {
    const [step, setStep] = useState<Step>('FORGOT')
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    // Forms
    const forgotForm = useForm<z.infer<typeof emailSchema>>({
        resolver: zodResolver(emailSchema),
        defaultValues: { email: "" },
    })

    const verifyForm = useForm<z.infer<typeof codeSchema>>({
        resolver: zodResolver(codeSchema),
        defaultValues: { resetCode: "" },
    })

    const resetForm = useForm<z.infer<typeof resetSchema>>({
        resolver: zodResolver(resetSchema),
        defaultValues: { newPassword: "", confirmPassword: "" },
    })

    // Handlers
    async function onForgotSubmit(values: z.infer<typeof emailSchema>) {
        setIsLoading(true)
        const data = await forgotPasswordAction(values.email)
        if (data.statusMsg === "success" || data.message === "success") {
            toast.success("Reset code sent to your email!")
            setEmail(values.email)
            setStep('VERIFY')
        } else {
            toast.error(data.message || "Failed to send reset code")
        }
        setIsLoading(false)
    }

    async function onVerifySubmit(values: z.infer<typeof codeSchema>) {
        setIsLoading(true)
        const data = await verifyResetCodeAction(values.resetCode)
        if (data.status === "Success") {
            toast.success("Code verified!")
            setStep('RESET')
        } else {
            toast.error(data.message || "Invalid reset code")
        }
        setIsLoading(false)
    }

    async function onResetSubmit(values: z.infer<typeof resetSchema>) {
        setIsLoading(true)
        const data = await resetPasswordAction({
            email,
            newPassword: values.newPassword
        })
        if (data.token) {
            toast.success("Password reset successfully!")
            router.push('/login')
        } else {
            toast.error(data.message || "Failed to reset password")
        }
        setIsLoading(false)
    }

    return (
        <div className='flex flex-col justify-center items-center min-h-[80vh] py-10'>
            <Card className="w-full max-w-md shadow-xl border-primary/10">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex justify-center mb-4 text-primary">
                        {step === 'FORGOT' && <Mail className="h-12 w-12" />}
                        {step === 'VERIFY' && <ShieldCheck className="h-12 w-12" />}
                        {step === 'RESET' && <KeyRound className="h-12 w-12" />}
                    </div>
                    <CardTitle className="text-3xl font-bold tracking-tight text-primary">
                        {step === 'FORGOT' && "Forgot Password"}
                        {step === 'VERIFY' && "Verify Code"}
                        {step === 'RESET' && "New Password"}
                    </CardTitle>
                    <CardDescription>
                        {step === 'FORGOT' && "Enter your email to receive a reset code"}
                        {step === 'VERIFY' && `Enter the code sent to ${email}`}
                        {step === 'RESET' && "Set your new account password"}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {step === 'FORGOT' && (
                        <Form {...forgotForm}>
                            <form onSubmit={forgotForm.handleSubmit(onForgotSubmit)} className="space-y-4">
                                <FormField
                                    control={forgotForm.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input placeholder="name@example.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button className="w-full h-11 text-lg font-semibold mt-4" type="submit" disabled={isLoading}>
                                    {isLoading ? <Loader className="animate-spin mr-2" /> : "Send Code"}
                                </Button>
                            </form>
                        </Form>
                    )}

                    {step === 'VERIFY' && (
                        <Form {...verifyForm}>
                            <form onSubmit={verifyForm.handleSubmit(onVerifySubmit)} className="space-y-4">
                                <FormField
                                    control={verifyForm.control}
                                    name="resetCode"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Reset Code</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Enter your 6-digit code" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button className="w-full h-11 text-lg font-semibold mt-4" type="submit" disabled={isLoading}>
                                    {isLoading ? <Loader className="animate-spin mr-2" /> : "Verify Code"}
                                </Button>
                                <Button variant="ghost" className="w-full" onClick={() => setStep('FORGOT')}>
                                    Back
                                </Button>
                            </form>
                        </Form>
                    )}

                    {step === 'RESET' && (
                        <Form {...resetForm}>
                            <form onSubmit={resetForm.handleSubmit(onResetSubmit)} className="space-y-4">
                                <FormField
                                    control={resetForm.control}
                                    name="newPassword"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>New Password</FormLabel>
                                            <FormControl>
                                                <Input type="password" placeholder="••••••••" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={resetForm.control}
                                    name="confirmPassword"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Confirm New Password</FormLabel>
                                            <FormControl>
                                                <Input type="password" placeholder="••••••••" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button className="w-full h-11 text-lg font-semibold mt-4" type="submit" disabled={isLoading}>
                                    {isLoading ? <Loader className="animate-spin mr-2" /> : "Update Password"}
                                </Button>
                            </form>
                        </Form>
                    )}

                    <div className="mt-6 text-center text-sm">
                        <Link href="/login" className="text-primary font-bold hover:underline">
                            Back to Login
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
