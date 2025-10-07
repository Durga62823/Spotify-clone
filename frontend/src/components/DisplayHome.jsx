import React from 'react'
import Navbar from './Navbar'
import { albumsData, songsData } from '../assets/assets'
import Albumitem from './Albumitem'

import SongsItems from './SongsItems'

const DisplayHome = () => {
  return (
    <>
      <Navbar />
      <div className='mb-4'>
        <h1 className='my-5 font-bold text-2xl'>Featured charts</h1>
        <div className='flex overflow-auto'>
          {albumsData.map((items, index) => (<SongsItems key={index} name={items.name} desc={items.desc} id={items.id} image={items.image} />))}
        </div>

      </div>
      <div className='mb-4'>
        <h1 className='my-5 font-bold text-2xl'>Recently played</h1>
        <div className='flex overflow-auto'>
          {songsData.map((items, index) => (<SongsItems key={index} name={items.name} desc={items.desc} id={items.id} image={items.image} />))}
        </div>
      </div>
      
    </>
  )
}

export default DisplayHome