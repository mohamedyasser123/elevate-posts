
import './App.css'
import { usePosts } from './hooks/usePost';
import { Link } from "react-router-dom";

function App() {
  const { posts, loading, error } = usePosts();

  return (
    <></>

  )
}

export default App
