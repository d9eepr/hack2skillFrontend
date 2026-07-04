import React, { createContext, useState, useContext } from 'react';

const BackgroundContext = createContext();

export const useBackground = () => useContext(BackgroundContext);

export const BackgroundProvider = ({ children }) => {
  const [globalBackground, setGlobalBackground] = useState(null);

  return (
    <BackgroundContext.Provider value={{ globalBackground, setGlobalBackground }}>
      {children}
    </BackgroundContext.Provider>
  );
};
