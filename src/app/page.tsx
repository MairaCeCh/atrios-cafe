import React from 'react'
import Banner from '@/components/Banner/banner'
import Cards from '@/components/Cards/Cards'
import Words from '@/components/Words/Words'
import Info from '@/components/Info/Info'
import Button from '@/components/Button/Button'



const page = () => {
  return (
    <div className='min-h-screen md:min-h-full bg-pink-50'>
   <Banner/>
   <Words/>
   <Cards/>
   <Button/>
   <Info/>
    </div>
  )
}

export default page
