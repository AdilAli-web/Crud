import React, { useContext } from 'react'
import Post from './Post'
import Loading from '../components/Loading'
import { Posting } from './StoreData'

function PostList() {
  const { post } = useContext(Posting)
  const { Loading } = useContext(Posting);
  return (
    <>
      {Loading && <Loading />}
      {!Loading && post && post.length > 0 ? (
        post.map((p, index) => (
          <Post
            key={p.id || index}
            index={index}
            post={p}

          />
        ))
      ) : (
        <p>No posts available</p>
      )}
    </>
  )
}

export default PostList
