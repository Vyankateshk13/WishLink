import React from 'react';

export default function WishDetail({ params }) {
  const { slug } = params;
  
  return (
    <div>
      <h1>Wish: {slug}</h1>
    </div>
  );
}
