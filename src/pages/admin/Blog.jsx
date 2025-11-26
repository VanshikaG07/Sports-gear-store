import { blogs } from '../../data/mockData';
import Button from '../../components/common/Button';
import { Plus, Edit, Trash2 } from 'lucide-react';

const Blog = () => {
    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Blog Posts</h1>
                <Button variant="primary">
                    <Plus className="h-5 w-5 mr-2" /> New Post
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                    <div key={blog.id} className="bg-white dark:bg-secondary rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden group">
                        <div className="h-48 overflow-hidden relative">
                            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 bg-white rounded-full shadow-sm hover:text-blue-500">
                                    <Edit className="h-4 w-4" />
                                </button>
                                <button className="p-2 bg-white rounded-full shadow-sm hover:text-red-500">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                        <div className="p-6">
                            <span className="text-xs text-primary font-bold mb-2 block">{blog.date}</span>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">{blog.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">{blog.excerpt}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blog;
