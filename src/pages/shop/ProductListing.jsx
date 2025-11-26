import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../../data/mockData';
import ProductCard from '../../components/features/ProductCard';
import FilterSidebar from '../../components/features/FilterSidebar';
import { Filter, SlidersHorizontal } from 'lucide-react';
import Button from '../../components/common/Button';

const ProductListing = () => {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category');
    const initialSearch = searchParams.get('search');

    const [filters, setFilters] = useState({
        category: initialCategory || null,
        priceRange: [0, 1000],
        rating: null,
        search: initialSearch || '',
    });

    const [sortBy, setSortBy] = useState('popularity');
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [filteredProducts, setFilteredProducts] = useState(products);

    useEffect(() => {
        let result = products;

        // Filter by Category
        if (filters.category) {
            result = result.filter(p => p.category === filters.category);
        }

        // Filter by Price
        if (filters.priceRange) {
            result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
        }

        // Filter by Rating
        if (filters.rating) {
            result = result.filter(p => p.rating >= filters.rating);
        }

        // Filter by Search
        if (filters.search) {
            const query = filters.search.toLowerCase();
            result = result.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
        }

        // Sorting
        if (sortBy === 'price-low-high') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high-low') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'newest') {
            result.sort((a, b) => (b.new === a.new ? 0 : b.new ? 1 : -1));
        } else {
            // Popularity (mock by rating for now)
            result.sort((a, b) => b.rating - a.rating);
        }

        setFilteredProducts(result);
    }, [filters, sortBy]);

    // Update filters when URL params change
    useEffect(() => {
        const category = searchParams.get('category');
        const search = searchParams.get('search');
        setFilters(prev => ({
            ...prev,
            category: category || null,
            search: search || ''
        }));
    }, [searchParams]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Mobile Filter Toggle */}
                <div className="md:hidden flex justify-between items-center mb-4">
                    <Button variant="outline" onClick={() => setShowMobileFilters(!showMobileFilters)}>
                        <Filter className="h-4 w-4 mr-2" /> Filters
                    </Button>
                    <select
                        className="bg-white dark:bg-secondary border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="popularity">Popularity</option>
                        <option value="price-low-high">Price: Low to High</option>
                        <option value="price-high-low">Price: High to Low</option>
                        <option value="newest">Newest</option>
                    </select>
                </div>

                {/* Sidebar Filters */}
                <div className={`${showMobileFilters ? 'block' : 'hidden'} md:block`}>
                    <FilterSidebar filters={filters} setFilters={setFilters} />
                </div>

                {/* Main Content */}
                <div className="flex-1">
                    {/* Desktop Sort & Count */}
                    <div className="hidden md:flex justify-between items-center mb-6">
                        <p className="text-gray-600 dark:text-gray-400">
                            Showing <span className="font-bold text-gray-900 dark:text-white">{filteredProducts.length}</span> results
                        </p>
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Sort by:</span>
                            <select
                                className="bg-white dark:bg-secondary border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="popularity">Popularity</option>
                                <option value="price-low-high">Price: Low to High</option>
                                <option value="price-high-low">Price: High to Low</option>
                                <option value="newest">Newest</option>
                            </select>
                        </div>
                    </div>

                    {/* Product Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No products found</h3>
                            <p className="text-gray-600 dark:text-gray-400">Try adjusting your filters or search query.</p>
                            <Button variant="primary" className="mt-4" onClick={() => setFilters({})}>Clear All Filters</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductListing;
