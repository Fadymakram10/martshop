import { Loader } from 'lucide-react'
import React from 'react'

export default function Loading() {
  return (
     <div className='min-h-screen flex justify-center items-center'>
      <h1> Your items are loading… hang tight! 🛒⚡ <Loader/>   </h1>
    </div>
  )
}
