

const Product = ({ name, price, description }) => {
  return (
    <div>
      <h1>{name}</h1>
      <p>Price: ${price}</p>
      <p>Description: {description}</p>
    </div>
  )
}

export default Product
