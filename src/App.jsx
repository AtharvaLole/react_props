import React from 'react'
import MainPage from './components/MainPage'

function App() {
  const users=[
        {
            img:"https://imgs.search.brave.com/Nc1Eo3sCbEFHEmXff2FRjXqTVNu-mV1xlfK6ybuadlc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQw/MTc2MTg1MS9waG90/by9mZW1hbGUtZmlu/YW5jaWFsLWFkdmlz/b3ItcmV2aWV3cy1k/b2N1bWVudHMtb24t/ZGlnaXRhbC10YWJs/ZXQuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPTk0enVHUld0/bjJOZVZTdWJhbGpF/Zjh6ZHpuQmM5blJW/VW1Ob1BCZnBLQkE9",
            tag:"Satisfied"
        },
        {
            img:"https://imgs.search.brave.com/SQjVUO7rxr4UVf5M9lJAMPEYkp_BHums5W4KzFZE9d8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE0LzExLzcyLzI0/LzM2MF9GXzE0MTE3/MjI0NjZfYVExaGE3/TTNoaDNkNm55Y0dM/Vzc1MVpUcTNzbHRk/NG8uanBn",
            tag:"Not satisfied"
        },
        {
            img:"https://imgs.search.brave.com/SQjVUO7rxr4UVf5M9lJAMPEYkp_BHums5W4KzFZE9d8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE0LzExLzcyLzI0/LzM2MF9GXzE0MTE3/MjI0NjZfYVExaGE3/TTNoaDNkNm55Y0dM/Vzc1MVpUcTNzbHRk/NG8uanBn",
            tag:"Not satisfied"
        },
        {
            img:"https://imgs.search.brave.com/SQjVUO7rxr4UVf5M9lJAMPEYkp_BHums5W4KzFZE9d8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE0LzExLzcyLzI0/LzM2MF9GXzE0MTE3/MjI0NjZfYVExaGE3/TTNoaDNkNm55Y0dM/Vzc1MVpUcTNzbHRk/NG8uanBn",
            tag:"Not satisfied"
        }

    ]
  return (
    <div>
      <MainPage users={users}/>
    </div>
  )
}

export default App