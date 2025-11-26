import { Link } from 'react-router-dom';
import { blogs } from '../../data/mockData';
import Card from '../../components/common/Card';
import { Calendar, User } from 'lucide-react';

const BlogList = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Blog</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">Latest news, tips, and insights from the world of sports.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                    <Link key={blog.id} to={`/blog/${blog.id}`} className="group">
                        <Card className="h-full flex flex-col overflow-hidden" hover>
                            <div className="h-48 overflow-hidden">
                                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                                    <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> {blog.date}</span>
                                    <span className="flex items-center"><User className="h-4 w-4 mr-1" /> {blog.author}</span>
                                </div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                                    {blog.title}
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-1">
                                    {blog.excerpt}
                                </p>
                                <span className="text-primary font-medium hover:underline">Read More &rarr;</span>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default BlogList;
