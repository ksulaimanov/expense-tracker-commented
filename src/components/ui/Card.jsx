import React from 'react';
import './Card.css';

/**
 * Generic layout wrapper that composes shared card styling with local classes.
 * @param {{children: React.ReactNode, className?: string}} props
 */
const Card = ({ children, className }) => {
  return <div className={`${className} card`}>{children}</div>;
};

export default Card;
