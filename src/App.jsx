
import Header from './components/Header'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Footer from './components/Footer';
import SideBar from './components/SideBar';
import CreatePost from './components/CreatePost';
import PostList from './components/PostList';
import { useState } from 'react';
function App() {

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
    <div className='app-container'>
      <SideBar view={view} setView={setView} />
      <div className='content-container'>
        <Header />
        {view === 'home' ? <PostList post={post} handleEdit={handleEdit} handleDelete={handleDelete} /> : <CreatePost addNewPost={addNewPost} />}

        <Footer />
      </div>

    </div>
  )
}

export default App