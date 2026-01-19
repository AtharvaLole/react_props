import React from 'react'
import Card from './Card'

function MainPage(props) {
  return (
    
    <div className='flex'>
        <div className='w-170'>
            <div className='flex px-10 items-start mt-16 gap-200 shrink-0 '>
                <button className='bg-black rounded-l-full border-0 w-50 h-8 rounded-r-full'>
                    <p className='text-xs'>TARGET AUDIENCE</p>
                </button>
            </div>

            <div className='text-5xl px-20 leading-none tracking-tight font-sans w-50 mt-17'>
                <p className='font-semibold'>Prospective customer segmentation</p>
            </div>

            <div className='text-xs w-100 leading-normal px-20 mt-10 flex'>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                    Integer sagittis justo pretium, rhoncus nisl quis, feugiat arcu. 
                    Quisque eu mollis nunc. Curabitur bibendum, erat id volutpat iaculis, nibh sem aliquam enim, eget luctus nulla lorem vel ante. 
                    Duis dapibus purus at turpis gravida consequat.
                </p>
            </div>
        </div>

         <div className="w-2/3 flex overflow-x-auto gap-10">
            {props.users.map((user,idx)=>(
                <div key={idx} className='shrink-0'>
                    <Card img={user.img}/>
                    <p>{user.tag}</p>
                </div>

            ))}
        </div>
    </div>
    
  )
}

export default MainPage