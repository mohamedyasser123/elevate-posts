import React from 'react'

function PostDetails() {
    const { posts, loading, error } = usePosts();
    if (loading) return <p>جاري تحميل البيانات...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;
  return (
   <></>
  )
}

export default PostDetails