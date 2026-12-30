import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiOutlineShoppingCart} from 'react-icons/ai'

import CartContext from '../../context/CartContext'

import './index.css'

const Header = props => {
  const {restaurantName = 'UNI Resto Cafe', history} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const onClickCartIcon = () => {
    history.push('/cart')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value

        return (
          <nav className="navbar">
            <Link to="/">
              <h1 className="restaurant-name">{restaurantName}</h1>
            </Link>
            <div className="my-orders-container">
              <p className="my-orders-text">My Orders</p>
              <button
                type="button"
                className="cart-icon-btn"
                onClick={onClickCartIcon}
                data-testid="cart"
              >
                <AiOutlineShoppingCart size={30} color="#646161" />
              </button>
              <p className="cart-count">{cartList.length}</p>
            </div>
            <button
              className="logout-btn"
              type="button"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </nav>
        )
      }}
    </CartContext.Consumer>
  )
}

export default withRouter(Header)
