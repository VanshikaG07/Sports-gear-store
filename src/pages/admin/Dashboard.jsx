import Card from '../../components/common/Card';
import { DollarSign, ShoppingBag, Users, Package, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const stats = [
        { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/20' },
        { title: 'Total Orders', value: '2,345', change: '+15.2%', icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/20' },
        { title: 'Total Users', value: '12,345', change: '+5.4%', icon: Users, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/20' },
        { title: 'Total Products', value: '543', change: '+2.1%', icon: Package, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/20' },
    ];

    return (
        <div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={index} className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-full ${stat.bg}`}>
                                    <Icon className={`h-6 w-6 ${stat.color}`} />
                                </div>
                                <span className="text-sm font-medium text-green-500 flex items-center bg-green-50 dark:bg-green-900/10 px-2 py-1 rounded-full">
                                    <TrendingUp className="h-3 w-3 mr-1" />
                                    {stat.change}
                                </span>
                            </div>
                            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{stat.title}</h3>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                        </Card>
                    );
                })}
            </div>

            {/* Recent Activity / Charts Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Orders</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-500">
                                        JD
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white">John Doe</p>
                                        <p className="text-xs text-gray-500">Ordered 2 items</p>
                                    </div>
                                </div>
                                <span className="font-bold text-gray-900 dark:text-white">$129.99</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Sales Overview</h3>
                    <div className="h-64 flex items-end justify-between space-x-2">
                        {[40, 60, 45, 70, 50, 80, 65].map((h, i) => (
                            <div key={i} className="w-full bg-primary/20 rounded-t-lg relative group">
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all duration-500 group-hover:bg-primary-hover"
                                    style={{ height: `${h}%` }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-sm text-gray-500">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
