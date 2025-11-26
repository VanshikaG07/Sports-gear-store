import { useState } from 'react';
import { categories } from '../../data/mockData';
import Button from '../common/Button';

const FilterSidebar = ({ filters, setFilters, className }) => {
    const [priceRange, setPriceRange] = useState(filters.priceRange || [0, 1000]);

    const handleCategoryChange = (category) => {
        setFilters(prev => ({
            ...prev,
            category: prev.category === category ? null : category
        }));
    };

    const handlePriceChange = (e) => {
        const value = parseInt(e.target.value);
        setPriceRange([0, value]);
        setFilters(prev => ({ ...prev, priceRange: [0, value] }));
    };

    return (
        <aside className={`w-full md:w-64 space-y-8 ${className}`}>
            {/* Categories */}
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Categories</h3>
                <ul className="space-y-2">
                    {categories.map((cat) => (
                        <li key={cat.id}>
                            <button
                                onClick={() => handleCategoryChange(cat.name)}
                                className={`text-sm hover:text-primary transition-colors ${filters.category === cat.name ? 'text-primary font-bold' : 'text-gray-600 dark:text-gray-400'
                                    }`}
                            >
                                {cat.name}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Price Range */}
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Price Range</h3>
                <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={handlePriceChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary"
                />
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-2">
                    <span>$0</span>
                    <span>${priceRange[1]}</span>
                </div>
            </div>

            {/* Ratings */}
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Rating</h3>
                {[4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center mb-2">
                        <input
                            type="checkbox"
                            id={`rating-${rating}`}
                            className="mr-2 rounded text-primary focus:ring-primary"
                            checked={filters.rating === rating}
                            onChange={() => setFilters(prev => ({ ...prev, rating: prev.rating === rating ? null : rating }))}
                        />
                        <label htmlFor={`rating-${rating}`} className="text-sm text-gray-600 dark:text-gray-400 flex items-center cursor-pointer">
                            {rating}+ Stars
                        </label>
                    </div>
                ))}
            </div>

            <Button variant="outline" className="w-full" onClick={() => setFilters({})}>
                Clear Filters
            </Button>
        </aside>
    );
};

export default FilterSidebar;
