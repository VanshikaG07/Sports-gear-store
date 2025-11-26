import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import ProductCard from '../../components/features/ProductCard';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Package, Heart, Settings, MapPin, LogOut } from 'lucide-react';

const Profile = () => {
    const { user, logout, updateProfile } = useAuth();
    const { wishlist } = useWishlist();
    const [activeTab, setActiveTab] = useState('orders');
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '+1 (555) 123-4567',
    });

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        updateProfile(profileData);
        setIsEditing(false);
    };

    const tabs = [
        { id: 'orders', label: 'My Orders', icon: Package },
        { id: 'wishlist', label: 'Wishlist', icon: Heart },
        { id: 'addresses', label: 'Addresses', icon: MapPin },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <div className="w-full md:w-64 space-y-4">
                    <div className="bg-white dark:bg-secondary p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                            {user?.name[0]}
                        </div>
                        <h2 className="font-bold text-gray-900 dark:text-white">{user?.name}</h2>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>

                    <nav className="bg-white dark:bg-secondary rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center space-x-3 px-6 py-4 transition-colors ${activeTab === tab.id
                                            ? 'bg-primary/10 text-primary border-l-4 border-primary'
                                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                                        }`}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span className="font-medium">{tab.label}</span>
                                </button>
                            );
                        })}
                        <button
                            onClick={logout}
                            className="w-full flex items-center space-x-3 px-6 py-4 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors border-t border-gray-200 dark:border-gray-700"
                        >
                            <LogOut className="h-5 w-5" />
                            <span className="font-medium">Logout</span>
                        </button>
                    </nav>
                </div>

                {/* Content */}
                <div className="flex-1 bg-white dark:bg-secondary rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 min-h-[500px]">
                    {activeTab === 'orders' && (
                        <div className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order History</h2>
                            <div className="space-y-4">
                                {[1, 2].map((order) => (
                                    <div key={order} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                                        <div className="flex justify-between items-center mb-4">
                                            <div>
                                                <span className="font-bold text-gray-900 dark:text-white">Order #{1000 + order}</span>
                                                <p className="text-sm text-gray-500">Placed on Oct {10 + order}, 2023</p>
                                            </div>
                                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold">
                                                Delivered
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex -space-x-2">
                                                {[1, 2, 3].map((i) => (
                                                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white dark:border-secondary" />
                                                ))}
                                            </div>
                                            <Button variant="outline" size="sm">View Details</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'wishlist' && (
                        <div className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Wishlist</h2>
                            {wishlist.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {wishlist.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500">Your wishlist is empty.</p>
                            )}
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="animate-fade-in max-w-lg">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Account Settings</h2>
                                <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                                    {isEditing ? 'Cancel' : 'Edit Profile'}
                                </Button>
                            </div>

                            <form onSubmit={handleUpdateProfile} className="space-y-6">
                                <Input
                                    label="Full Name"
                                    value={profileData.name}
                                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                    disabled={!isEditing}
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    value={profileData.email}
                                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                    disabled={!isEditing}
                                />
                                <Input
                                    label="Phone Number"
                                    type="tel"
                                    value={profileData.phone}
                                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                    disabled={!isEditing}
                                />

                                {isEditing && (
                                    <Button type="submit" variant="primary">Save Changes</Button>
                                )}
                            </form>
                        </div>
                    )}

                    {activeTab === 'addresses' && (
                        <div className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Saved Addresses</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="border border-primary bg-primary/5 rounded-lg p-4 relative">
                                    <span className="absolute top-4 right-4 text-xs font-bold text-primary bg-white px-2 py-1 rounded">Default</span>
                                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Home</h4>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">123 Sport St, New York, NY 10001</p>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">+1 (555) 123-4567</p>
                                    <div className="mt-4 flex space-x-2">
                                        <button className="text-sm text-primary font-medium hover:underline">Edit</button>
                                        <button className="text-sm text-red-500 font-medium hover:underline">Delete</button>
                                    </div>
                                </div>
                                <button className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 flex flex-col items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-colors min-h-[150px]">
                                    <Plus className="h-8 w-8 mb-2" />
                                    <span className="font-medium">Add New Address</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Import Plus icon for address section
import { Plus } from 'lucide-react';

export default Profile;
