import React, { useState } from 'react'
import Header from './components/Header'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Footer from './components/Footer';
import SideBar from './components/SideBar';
import CreatePost from './components/CreatePost';
import PostList from './components/PostList';
function App() {
  const [state, setState] = useState([])


  function addPost(newPost, Pass) {
    setState([...state, { name: newPost, Pass: Pass }])
    console.log(state)
  }

  return (
    <div className='app-container'>
      <SideBar />
      <div className='content-container'>
        <Header />
        <CreatePost addPost={addPost} />
        <PostList state={state} />
        <Footer />
      </div>

    </div>
  )
}

export default App