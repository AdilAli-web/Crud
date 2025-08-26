
import { createContext, useState } from "react"
export const Posting = createContext()

export const PostListing = ({ children }) => {
  const [view, setView] = useState('home');
  const [post, setPost] = useState([]);
  function addNewPost(newPost) {
    setPost([...post, { id: Date.now(), name: newPost }])
    console.log(newPost, post);

    setView('home');
  }
  function handleDelete(id) {
    const updatedposts = post.filter((p) => p.id !== id);
    setPost(updatedposts);
    return updatedposts;
  }
  function handleEdit(id, updatedName) {
    const updatedPosts = post.map((p) =>
      p.id === id ? { ...p, name: updatedName } : p
    );
    setPost(updatedPosts);
  }
  return (
    <Posting.Provider value={{ post, setPost, view, setView, addNewPost, handleDelete, handleEdit }}>
      {children}
    </Posting.Provider>
  )
}
