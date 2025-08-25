import React from 'react'
import Post from './Post'

function PostList({ post, handleDelete, handleEdit }) {
  return (
    <>
      {post && post.length > 0 ? (
        post.map((p, index) => (
          <Post
            key={p.id || index}
            index={index}
            post={p}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        ))
      ) : (
        <p>No posts available</p>
      )}
    </>
  )
}

export default PostList
