
import { createContext, useCallback, useState } from "react"
export const Posting = createContext()

export const PostListing = ({ children }) => {
  const [view, setView] = useState('home');
  const [post, setPost] = useState([]);
  const [Loading, setLoading] = useState(false);

  const addNewPost = useCallback((newPost) => {
    setLoading(true);
    setPost([...post, { id: Date.now(), name: newPost }])
    console.log(newPost, post);
    setLoading(false);
    setView('home');
  }, [post])
  const handleDelete = useCallback((id) => {
    const updatedposts = post.filter((p) => p.id !== id);
    setPost(updatedposts);
    return updatedposts;
  }, [post])
  const handleEdit = useCallback((id, updatedName) => {
    const updatedPosts = post.map((p) =>
      p.id === id ? { ...p, name: updatedName } : p
    )
    setPost(updatedPosts);
  }, [post])
  return (
    <Posting.Provider value={{ post, setPost, view, setView, addNewPost, handleDelete, handleEdit, Loading, setLoading }}>
      {children}
    </Posting.Provider>
  )
}
