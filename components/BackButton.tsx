import React from 'react';
import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  className?: string;
  label?: string;
  to?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ className = '', label = 'Retour', to }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <button 
      onClick={handleBack} 
      className={`inline-flex items-center text-gray-500 hover:text-askool-blue transition-colors duration-200 group ${className}`}
      aria-label="Retourner à la page précédente"
    >
      <div className="mr-2 p-1 rounded-full group-hover:bg-askool-blue/10 transition-colors duration-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </div>
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
};

export default BackButton;