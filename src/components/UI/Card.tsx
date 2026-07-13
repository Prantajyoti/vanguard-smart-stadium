import React from 'react';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'green' | 'red' | 'none';
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glowColor = 'none',
  onClick,
  style = {}
}) => {
  const glowClass = {
    green: 'glow-green',
    red: 'glow-red',
    none: ''
  }[glowColor];

  return (
    <div
      onClick={onClick}
      className={`glass-panel ${glowClass} ${className}`}
      style={{
        padding: '20px',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
        overflow: 'hidden',
        ...style
      }}
    >
      {children}
    </div>
  );
};
