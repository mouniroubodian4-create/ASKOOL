import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, loading = false, ...props }) => {
  const baseClasses = "font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg inline-flex items-center justify-center";
  
  const variantClasses = {
    primary: 'bg-askool-accent hover:bg-orange-600 text-white',
    secondary: 'bg-white text-askool-blue border-2 border-askool-blue hover:bg-gray-100',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${loading ? 'cursor-not-allowed' : ''} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;