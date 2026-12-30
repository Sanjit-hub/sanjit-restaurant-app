import Header from '../Header'

import CartContext from '../../context/CartContext'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {
        cartList,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeCartItem,
        removeAllCartItems,
      } = value

      const renderEmptyView = () => (
        <div className="empty-cart-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
            alt="empty cart"
            className="empty-cart-image"
          />
        </div>
      )

      const renderCartItemsView = () => (
        <div className="cart-content-container">
          <div className="cart-header-container">
            <h1 className="cart-heading">Cart Items</h1>
            <button
              type="button"
              className="remove-all-btn"
              onClick={removeAllCartItems}
            >
              Remove All
            </button>
          </div>
          <ul className="cart-list">
            {cartList.map(cartItem => (
              <li className="cart-item" key={cartItem.dishId}>
                <img
                  className="cart-item-image"
                  src={cartItem.dishImage}
                  alt={cartItem.dishName}
                />
                <div className="cart-item-details-container">
                  <p className="cart-item-name">{cartItem.dishName}</p>
                  <p className="cart-item-price">
                    {cartItem.dishCurrency}{' '}
                    {(cartItem.dishPrice * cartItem.quantity).toFixed(2)}
                  </p>
                </div>
                <div className="cart-quantity-controls">
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => decrementCartItemQuantity(cartItem.dishId)}
                  >
                    -
                  </button>
                  <p className="cart-item-quantity">{cartItem.quantity}</p>
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => incrementCartItemQuantity(cartItem.dishId)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => removeCartItem(cartItem.dishId)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )

      return (
        <>
          <Header />
          <div className="cart-container">
            {cartList.length > 0 ? renderCartItemsView() : renderEmptyView()}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)

export default Cart
