import React from 'react';

const ProductList = ({ items, titleColor, itemColor }) => {
  return (
    <div>
      <h2 style={{ color: titleColor }}>🛍️ Product List</h2>
      <ul>
        {items.map(product => (
          <li key={product.id} style={{ color: itemColor }}>
            {product.name}: ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
