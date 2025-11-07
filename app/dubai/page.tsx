import DubaiItems from '@/components/DubaiItems'
import { dubaiProducts } from '@/lib/DubaiItems'
import React from 'react'

const page = () => {
  return (
    <div>
      <DubaiItems products={dubaiProducts}  />
    </div>
  )
}

export default page