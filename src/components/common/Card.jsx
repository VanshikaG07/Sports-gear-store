import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Card = ({ children, className, hover = false, ...props }) => {
    return (
        <div
            className={twMerge(clsx(
                'bg-white dark:bg-secondary rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700',
                hover && 'transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl',
                className
            ))}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
