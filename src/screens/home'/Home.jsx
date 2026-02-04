import Navbar from '../../components/navbar/Navbar'
import Header from '../../components/header/Header'
import Sidebar from '../../components/sidebar/Sidebar'
import Posts from '../../components/main/Posts'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from "axios"
import "./home.css"

export default function Home() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await axios.get('/posts')
      setPosts(res.data)
    }
    fetchPosts()
  }, [])

  return (
    <div className="home">
      <Navbar />
      <Header />
      <main className="home__content">
        <Posts posts={posts} />
        <Sidebar />
      </main>
    </div>
  )
}
