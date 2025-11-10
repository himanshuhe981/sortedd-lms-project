import React from 'react';

const PlusIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={2.5} 
    stroke="currentColor" 
    className="w-6 h-6"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

function FloatingCreateButton({ onClick }) {

  const buttonClasses = `
    fixed bottom-8 right-8 z-50 
    group 
    flex items-center 
    
    h-16 
    w-16           /* Default width (circle) */
    hover:w-48     /* Expanded width (pill) */
    
    rounded-full   /* This makes it a circle or pill */
    overflow-hidden/* This is CRITICAL */

    bg-[#BCE94C]  /* Default colors */
    text-black
    
    hover:bg-black  /* Hover colors */
    hover:text-white 
    
    shadow-lg hover:shadow-xl
    focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2
    transition-all duration-300 ease-in-out
  `;

  // --- THIS IS THE CHANGE ---
  const textClasses = `
    font-medium
    whitespace-nowrap
    pl-2 /* Reduced padding from pl-3 to pl-2 */
    
    /* Animation classes */
    max-w-0
    opacity-0
    group-hover:max-w-full
    group-hover:opacity-100

    transition-all duration-300 ease-in-out
  `;
  // --- END OF CHANGE ---

  return (
    <button
      onClick={onClick}
      className={buttonClasses}
      aria-label="Create new course"
    >
      {/* This div centers the icon and keeps it in place */}
      <div className="w-16 h-16 flex items-center justify-center flex-shrink-0">
        <PlusIcon />
      </div>
      
      {/* This text will appear to the right of the icon div */}
      <span className={textClasses}>
        Create Course
      </span>
    </button>
  );
}

export default FloatingCreateButton;