import React from 'react'

function PostList({ state }) {
  return (
    <div>
      {state.map((post, index) => (
        <div key={index} className='post'>

          <h3>{post.name}</h3>
          <h3>{post.pass}</h3>
        </div>

      ))}
    </div>
  )
}

export default PostList