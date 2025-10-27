import React from 'react'
import Banner from '@/components/Banner/banner'
import Cards from '@/components/Cards/Cards'
import Words from '@/components/Words/Words'
import Info from '@/components/Info/Info'




const page = () => {
  return (
    <div className='min-h-screen md:min-h-full '>
   <Banner/>
   <Words/>
   <Cards/>
   
   <Info/>
    </div>
  )
}

export default page
