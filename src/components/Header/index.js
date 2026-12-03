import {AiOutlineShoppingCart} from 'react-icons/ai'

import './index.css'

const Header = ({restaurantName, cartCount}) => (
  <nav className="navbar">
    <h1 className="restaurant-name">{restaurantName}</h1>
    <div className="my-orders-container">
      <h2 className="my-orders-text">My Orders</h2>
      <AiOutlineShoppingCart size={30} color="#646161" />
      <p className="cart-count">{cartCount}</p>
    </div>
  </nav>
)

export default Header
