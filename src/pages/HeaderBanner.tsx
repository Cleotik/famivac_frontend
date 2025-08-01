import React from 'react';

const HeaderBanner: React.FC = () => {
  return (
    <div className="w-full h-64 relative overflow-hidden" style={{ margin: 0, padding: 0 }}>
      <img 
        src="/photo3.png" 
        alt="Bannière Famivac" 
        className="w-full h-full object-cover"
        style={{ display: 'block' }} /* Élimine les espaces blancs potentiels */
      />
    </div>
  );
};

export default HeaderBanner;
