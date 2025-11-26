import { useState } from 'react';
import { Star } from 'lucide-react';

const ProductTabs = ({ description, specs, reviews }) => {
    const [activeTab, setActiveTab] = useState('description');

    return (
        <div className="mt-12">
            <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
                {['description', 'specifications', 'reviews'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-3 font-medium text-sm md:text-base capitalize transition-colors border-b-2 ${activeTab === tab
                                ? 'border-primary text-primary'
                                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="animate-fade-in">
                {activeTab === 'description' && (
                    <div className="prose dark:prose-invert max-w-none">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{description}</p>
                    </div>
                )}

                {activeTab === 'specifications' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(specs).map(([key, value]) => (
                            <div key={key} className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                                <span className="font-medium text-gray-900 dark:text-white capitalize">{key}</span>
                                <span className="text-gray-600 dark:text-gray-400">{value}</span>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="space-y-6">
                        {reviews.length > 0 ? (
                            reviews.map((review, index) => (
                                <div key={index} className="border-b border-gray-100 dark:border-gray-800 pb-6 last:border-0">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
                                                {review.user[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 dark:text-white">{review.user}</h4>
                                                <span className="text-xs text-gray-500">{review.date}</span>
                                            </div>
                                        </div>
                                        <div className="flex text-yellow-400">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500 italic">No reviews yet. Be the first to review!</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductTabs;
