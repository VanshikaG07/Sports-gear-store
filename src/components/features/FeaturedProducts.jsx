import { products } from '../../data/mockData';
import ProductCard from './ProductCard';

const FeaturedProducts = ({ title = "Featured Products", filter = "featured" }) => {
    // Mock filtering logic
    const displayProducts = products.slice(0, 4);

    return (
        <section className="py-16 bg-white dark:bg-secondary">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">{title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {displayProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
