import { Link } from 'react-router-dom';
import { blogs } from '../../data/mockData';
import Card from '../common/Card';
import Button from '../common/Button';

const BlogPreview = () => {
    return (
        <section className="py-16 bg-gray-50 dark:bg-dark">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Latest News</h2>
                    <Link to="/blog">
                        <Button variant="outline" size="sm">View All Posts</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {blogs.map((blog) => (
                        <Card key={blog.id} className="flex flex-col md:flex-row overflow-hidden h-full" hover>
                            <div className="md:w-1/2 h-48 md:h-auto relative">
                                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-6 md:w-1/2 flex flex-col justify-center">
                                <span className="text-sm text-primary font-bold mb-2">{blog.date}</span>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{blog.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{blog.excerpt}</p>
                                <Link to={`/blog/${blog.id}`} className="text-primary font-medium hover:underline">Read More</Link>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogPreview;
