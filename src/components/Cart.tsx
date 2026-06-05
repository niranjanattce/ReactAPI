import { useContext } from 'react';
import { CartContext } from '../Features/ContextProvider';
import { Link } from 'react-router-dom';

interface Cart {
    id: number;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
}
function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  return (
    <div>
      <Link to="/">Back</Link>

      <h1>Shopping Cart</h1>

      {(cart.map((item: Cart) => (
          <div key={item.id}>
            <img
              src={item.thumbnail}
              width="150"
            />

            <h2>{item.title}</h2>

            <h3>₹{item.price}</h3>

            <button onClick={() =>dispatch({type: "REMOVE",payload: item.id})}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;