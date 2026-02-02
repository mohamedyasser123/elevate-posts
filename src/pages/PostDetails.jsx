import { useParams } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import { usePostDetails } from "../hooks/usePostDetails";
import { Link } from 'react-router-dom'
import { FiUser, FiCalendar } from "react-icons/fi";

const PostDetails = () => {
  const { id } = useParams();
  const { post, error, loading } = usePostDetails(id);
  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
       
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}


        {post && (
          <div className="overflow-hidden rounded-2xl shadow-lg">

            
            <div className="bg-[#21609A] text-white p-6">
               <Link
          to="/"
          className="text-sm text-#000000 hover:underline mb-6 inline-block"
        >
          ← Back to posts
        </Link>
              <h1 className="text-2xl font-semibold mb-4">
                {post.title}
              </h1>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-sm">
                  <FiUser className="text-white/80" />
                  <span>User {post.userId}</span>
                </div>

                
                <div className="flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-sm">
                  <FiCalendar className="text-white/80" />
                  <span>Sun, August 24th, 2025</span>
                </div>
              </div>
            </div>

            
            <div className="bg-white p-6">
              <p className="text-gray-700 leading-relaxed">
                {post.body}
              </p>
            </div>

          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default PostDetails