'use server'

export async function registerAction(values: any) {
    try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: values.name,
                email: values.email,
                password: values.password,
                rePassword: values.rePassword,
                phone: values.phone
            })
        })
        const data = await response.json()
        return data
    } catch (error) {
        return { message: "Internal Server Error", statusMsg: "fail" }
    }
}
