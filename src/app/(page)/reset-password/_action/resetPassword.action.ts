'use server'

export async function forgotPasswordAction(email: string) {
    try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email })
        })
        const data = await response.json()
        return data
    } catch (error) {
        return { message: "Internal Server Error", statusMsg: "fail" }
    }
}

export async function verifyResetCodeAction(resetCode: string) {
    try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ resetCode })
        })
        const data = await response.json()
        return data
    } catch (error) {
        return { message: "Internal Server Error", statusMsg: "fail" }
    }
}

export async function resetPasswordAction(values: { email: string, newPassword: string }) {
    try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: values.email,
                newPassword: values.newPassword
            })
        })
        const data = await response.json()
        return data
    } catch (error) {
        return { message: "Internal Server Error", statusMsg: "fail" }
    }
}
