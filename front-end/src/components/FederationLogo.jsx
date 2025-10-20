import React from 'react';

const FederationLogo = ({ className = "w-12 h-12", showText = true }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circle */}
        <circle cx="50" cy="50" r="45" fill="#1e40af" stroke="#fff" strokeWidth="2"/>
        
        {/* Inner Circle */}
        <circle cx="50" cy="50" r="35" fill="#fff" stroke="#1e40af" strokeWidth="1"/>
        
        {/* Central Symbol - Abstract representation of unity/empowerment */}
        <g fill="#1e40af">
          {/* Central circle representing unity */}
          <circle cx="50" cy="50" r="12" fill="#1e40af"/>
          
          {/* Surrounding elements representing growth/empowerment */}
          <path d="M50 25 L55 35 L65 35 L57 42 L60 52 L50 47 L40 52 L43 42 L35 35 L45 35 Z" fill="#dc2626"/>
          
          {/* Smaller surrounding elements */}
          <circle cx="35" cy="35" r="3" fill="#fff"/>
          <circle cx="65" cy="35" r="3" fill="#fff"/>
          <circle cx="40" cy="65" r="3" fill="#fff"/>
          <circle cx="60" cy="65" r="3" fill="#fff"/>
        </g>
        
        {/* Text around the circle */}
        <path id="circlePath" d="M 25,50 a 25,25 0 1,1 50,0 a 25,25 0 1,1 -50,0" fill="none"/>
        <text fill="#fff" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="bold">
          <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
            ETHIOPIAN WOMEN'S
          </textPath>
        </text>
        
        {/* Bottom text */}
        <text x="50" y="85" fill="#1e40af" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="bold" textAnchor="middle">
          FEDERATION
        </text>
      </svg>
      
      {showText && (
        <div className="ml-3">
          <h1 className="font-bold text-gray-800 text-lg leading-tight">
            Ethiopian Women's Federation
          </h1>
          <p className="text-xs text-gray-600 mt-0.5">
            Empowering Women, Transforming Communities
          </p>
        </div>
      )}
    </div>
  );
};

// Alternative simplified version for smaller spaces
const SimplifiedLogo = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circle */}
        <circle cx="50" cy="50" r="45" fill="#1e40af" stroke="#fff" strokeWidth="2"/>
        
        {/* Inner Circle */}
        <circle cx="50" cy="50" r="35" fill="#fff" stroke="#1e40af" strokeWidth="1"/>
        
        {/* Central Symbol */}
        <g fill="#1e40af">
          <circle cx="50" cy="50" r="15" fill="#1e40af"/>
          <path d="M50 30 L60 45 L75 45 L62 55 L67 70 L50 60 L33 70 L38 55 L25 45 L40 45 Z" fill="#dc2626"/>
        </g>
        
        {/* Simple text */}
        <text x="50" y="90" fill="#1e40af" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="bold" textAnchor="middle">
          EWF
        </text>
      </svg>
    </div>
  );
};

export { FederationLogo, SimplifiedLogo };