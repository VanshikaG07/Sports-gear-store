import { Link } from 'react-router-dom';
import { categories } from '../../data/mockData';
import Card from '../common/Card';

const CategorySlider = () => {
    return (
        <section className="py-16 bg-gray-50 dark:bg-dark">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Shop by Sport</h2>
                        <p className="text-gray-600 dark:text-gray-400">Find the perfect gear for your game</p>
                    </div>
                    <Link to="/shop" className="text-primary font-medium hover:underline">View All Categories</Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                    {categories.map((category) => (
                        <Link key={category.id} to={`/shop?category=${category.name}`} className="group">
                            <Card className="h-full text-center hover:border-primary transition-colors" hover>
                                <div className="aspect-square overflow-hidden rounded-t-xl mb-3">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-sm md:text-base">{category.name}</h3>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategorySlider;
