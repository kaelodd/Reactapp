const ProductList = () => {
    const Product = [
        { id: 1, name: 'Phone', price: "$699" },
        { id: 2, name: 'Laptop', price: "$1,200" },
        { id: 3, name: 'Headphones', price: "$199" },
    ];
  return (
    <div>
      {Product.map(product => (
        <div key={product.id}>
          <p>Name: {product.name}</p>
          <p>Price: {product.price}</p>
        </div>
      ))}
    </div>
  )
}

export default ProductList