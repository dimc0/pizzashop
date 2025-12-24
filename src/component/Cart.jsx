export function Cart({ cart, setCart, showCart }) {
  if (!showCart) return null;

  function removeFromCart(indexToRemove) {
    const newCart = cart.filter((_, i) => i !== indexToRemove);
    setCart(newCart);
  }

  const total = cart.reduce((sum, pizza) => sum + pizza.price, 0);

  if (cart.length === 0) {
    return (
      <div>
        <h2>Panier :</h2>
        <p>Votre panier est vide</p>
        <div className="total">Total : 0 €</div>
      </div>
    );
  }

  return (
    <div>
      <h2>Panier :</h2>
      <div className="total">Total : {total.toFixed(2)} €</div>
      <ul>
        {cart.map((pizza, index) => (
          <li key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{pizza.name} - {pizza.price} € </span>
            <button onClick={() => removeFromCart(index)} className="button-remove">🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
