import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = ({ label, error, className, ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {label}
                </label>
            )}
            <input
                className={twMerge(clsx(
                    'w-full px-4 py-2 rounded-lg border bg-white dark:bg-secondary dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 outline-none',
                    error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300',
                    className
                ))}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default Input;
