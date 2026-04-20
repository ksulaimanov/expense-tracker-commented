import React from 'react';

/**
 * Shared button primitive keeps interaction styling consistent across forms.
 * @param {{children: React.ReactNode, onClick?: React.MouseEventHandler<HTMLButtonElement>}} props
 */
const Button = ({ children, onClick }) => {
  return <button onClick={onClick}>{children}</button>;
};

export default Button;
