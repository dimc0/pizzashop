import { useState } from "react";
import { Cart } from "./cart";

export const pizzas = [
  {
    name: "Pizza Reine",
    price: 9.99,
    description: "Sauce tomate, mozzarella, jambon blanc et champignons frais.",
    image: "https://tse3.mm.bing.net/th/id/OIP.dyHcqsqKLuj7H_JxKhlOYQHaFj?pid=Api&P=0&h=180",
  },
  {
    name: "Pizza 4 Fromages",
    price: 12.0,
    description: "Mozzarella, gorgonzola, emmental et parmesan fondants.",
    image: "https://tse2.mm.bing.net/th/id/OIP.6F0SiW1uE9cb07_jAMhYNwHaFj?pid=Api&P=0&h=180",
  },
  {
    name: "Pizza Margherita",
    price: 8.99,
    description: "Sauce tomate, mozzarella et basilic frais.",
    image: "https://tse4.mm.bing.net/th/id/OIP.86Y1g1N1ds1WeREt8NLxEAHaFp?pid=Api&P=0&h=180",
  },
  {
    name: "Pizza Pepperoni",
    price: 11.5,
    description: "Sauce tomate, mozzarella et pepperoni légèrement épicé.",
    image: "https://tse2.mm.bing.net/th/id/OIP.hQO4pTb_XhWo1rWAfsSowgHaE8?pid=Api&P=0&h=180",
  },
  {
    name: "Pizza Végétarienne",
    price: 10.5,
    description: "Poivrons, oignons, champignons, olives et mozzarella.",
    image: "https://tse3.mm.bing.net/th/id/OIP.pe1zNVUmFNM9wyuChYvpmAHaHZ?pid=Api&P=0&h=180",
  },
];

export function ListePizza() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  function clickedAddCart(pizza) {
    setCart([...cart, pizza]);
  }

  function toggleCart() {
    setShowCart(!showCart);
  }

  return (
    <>
      <h1>Notre liste de pizzas</h1>

      <ul className="pizza-list">
        {pizzas.map((pizza, index) => (
          <li key={index} className="pizza-item">
            <img src={pizza.image} alt={pizza.name} className="pizza-image" />
            <div className="pizza-info">
              <h3>
                {pizza.name} - {pizza.price}€
              </h3>
              <p className="description">{pizza.description}</p>
            </div>
            <button onClick={() => clickedAddCart(pizza)} className="button">
              Ajouter au panier
            </button>
          </li>
        ))}
      </ul>

      <button onClick={toggleCart} className="button">
        {showCart ? "Cacher le panier" : "Voir le panier"}
      </button>

      <Cart cart={cart} setCart={setCart} showCart={showCart} />

      <button
        onClick={() => {
          console.log("Commande passée");
          setCart([]);
        }}
        className="button"
      >
        Commander
      </button>
    </>
  );
}
