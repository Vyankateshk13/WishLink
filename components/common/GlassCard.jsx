import React from 'react';

export default function GlassCard({ children, ...props }) {
  return <div className="glass-card" {...props}>{children}</div>;
}
