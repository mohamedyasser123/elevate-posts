import { Link } from 'react-router-dom'

export const PostCard = ({ post }) => {

    return (
        <Link to={`/posts/${post.id}`}>
            <div className="bg-white rounded-lg border p-4 hover:shadow transition">
                <h2 className="font-semibold text-lg mb-2 line-clamp-1">
                    {post.title}
                </h2>
                <p className="text-sm text-gray-600 line-clamp-2">
                    {post.body}
                </p>
            </div>
        </Link>
    )
}
