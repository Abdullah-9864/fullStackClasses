import React,{useState} from 'react'

const Feed = () => {

    const[posts,setPosts]=useState([
        {
            _id:"1",
            caption:"Beautiful girl"
        }

    ])



  return (

    

    <section className='feed-section'>
        <h1>Feed</h1>
    </section>
  )
}

export default Feed 
