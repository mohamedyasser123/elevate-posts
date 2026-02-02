import { FiEdit3, FiSearch } from "react-icons/fi";
import MainLayout from "../components/layout/MainLayout";
import { usePosts } from "../hooks/usePost";
import { Link } from 'react-router-dom'
import { useState } from "react";

const Posts = () => {
  const { posts, loading, error } = usePosts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAuthor = selectedAuthor === "" || post.author === selectedAuthor;

    return matchesSearch && matchesAuthor;
  });

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold">Post List</h1>
        <Link
          to="/create-post"
         className="text-sm text-#000000 hover:underline"
        >
          + Create a new post
        </Link>
      </div>
      <div>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search posts by title..."
              className="w-full border rounded-[50px] pl-10 pr-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>


          <div className="w-full md:w-48">
            <select
              className="w-full border rounded-[32px] px-5 py-2 focus:outline-none shadow-sm bg-white"
              value={selectedAuthor}
              onChange={(e) => setSelectedAuthor(e.target.value)}
            >
              <option value="">All</option>
              <option value="Ahmed">Ahmed</option>
              <option value="Mohamed">Mohamed</option>
            </select>
          </div>
        </div>
        <div className="divide-y divide-gray-300/40">
          {filteredPosts.length > 0 ? (
            filteredPosts.slice(0, 10).map((post) => (
              <Link key={post.id} to={`/posts/${post.id}`} className="block py-4 px-2 hover:bg-white/40 transition">
                <p className="font-medium">{post.title}</p>
                <p className="text-xs text-gray-500">By: {post.author}</p>
              </Link>
            ))
          ) : (
            <p>No posts found matching your search. 🔍</p>
          )}
        </div>



        <div className="divide-y divide-gray-300/40">
          {loading && <p className="py-4">Loading...</p>}
          {error && <p className="py-4 text-red-500">{error}</p>}

          {!loading && !error && filteredPosts.length === 0 && (
            <p className="py-4 text-sm text-gray-500">
              No posts found matching your search 🔍
            </p>
          )}

          {!loading &&
            !error &&
            filteredPosts.slice(0, 10).map((post) => (
              <Link
                key={post.id}
                to={`/posts/${post.id}`}
                className="block py-4 px-2 hover:bg-white/40 transition"
              >
                <p className="text-sm font-medium text-gray-800">
                  {post.title}
                </p>
                <p className="text-xs text-gray-500">
                  By: {post.author}
                </p>
              </Link>
            ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Posts;