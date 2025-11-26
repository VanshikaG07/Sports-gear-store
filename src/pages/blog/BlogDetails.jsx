import { useParams } from 'react-router-dom';
import { blogs } from '../../data/mockData';
import { Calendar, User, Share2 } from 'lucide-react';

const BlogDetails = () => {
    const { id } = useParams();
    const blog = blogs.find(b => b.id === parseInt(id));

    if (!blog) {
        return <div className="text-center py-20">Blog post not found</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-8">
                <span className="text-primary font-bold uppercase tracking-wider text-sm">Sports & Fitness</span>
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mt-2 mb-6 leading-tight">
                    {blog.title}
                </h1>
                <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-6">
                    <div className="flex items-center space-x-6 text-gray-600 dark:text-gray-400">
                        <span className="flex items-center"><Calendar className="h-5 w-5 mr-2" /> {blog.date}</span>
                        <span className="flex items-center"><User className="h-5 w-5 mr-2" /> {blog.author}</span>
                    </div>
                    <button className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                        <Share2 className="h-5 w-5 mr-2" /> Share
                    </button>
                </div>
            </div>

            <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
                <img src={blog.image} alt={blog.title} className="w-full h-auto" />
            </div>

            <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                <p>{blog.content}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <h3>Key Takeaways</h3>
                <ul>
                    <li>Practice consistently</li>
                    <li>Use proper equipment</li>
                    <li>Listen to your body</li>
                </ul>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>
        </div>
    );
};

export default BlogDetails;
