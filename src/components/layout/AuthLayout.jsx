import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <Link to="/" className="text-3xl font-bold text-primary tracking-tighter">
                        SPORT<span className="text-gray-900 dark:text-white">GEAR</span>
                    </Link>
                </div>
                <div className="bg-white dark:bg-secondary py-8 px-4 shadow-xl rounded-xl sm:px-10 border border-gray-100 dark:border-gray-700">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
