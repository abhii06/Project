import React from 'react';
import CustomKeyboard from '../components/UI/Keyboard';

const KeyboardProvider = ({ children }) => {
  return (
    <>
      {children}
      <CustomKeyboard />
    </>
  );
};

export default KeyboardProvider;