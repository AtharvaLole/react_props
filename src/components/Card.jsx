import React from 'react'

function Card(props) {
  return (
    <div className='bg-red-900 w-50 rounded-4xl h-100 mt-24 overflow-hidden'>
        <img src={props.img} alt="" className='h-full w-full object-cover'/>
    </div>
  )
}

export default Card