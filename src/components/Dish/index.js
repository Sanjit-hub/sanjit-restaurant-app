import {Component} from 'react'
import CartContext from '../../context/CartContext'

import './index.css'

class Dish extends Component {
  state = {
    quantity: 0,
  }

  onIncrementQuantity = () => {
    this.setState(prevState => ({quantity: prevState.quantity + 1}))
  }

  onDecrementQuantity = () => {
    const {quantity} = this.state
    if (quantity > 0) {
      this.setState(prevState => ({quantity: prevState.quantity - 1}))
    }
  }

  render() {
    const {dishDetails} = this.props
    const {quantity} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {addCartItem} = value

          const onClickAddToCart = () => {
            addCartItem({...dishDetails, quantity})
          }

          return (
            <div className="dish-container">
              <div className="dish-details">
                <h1 className="dish-name">{dishDetails.dishName}</h1>
                <p className="dish-price">
                  {`${dishDetails.dishCurrency} ${dishDetails.dishPrice}`}
                </p>
                <p className="dish-description">
                  {dishDetails.dishDescription}
                </p>
                <div className="dish-availability-container">
                  {dishDetails.dishAvailability ? (
                    <div className="dish-availability-btns-container">
                      <button
                        className="dish-availability-btn decrement-dish-btn"
                        type="button"
                        onClick={this.onDecrementQuantity}
                      >
                        -
                      </button>
                      <p className="dish-quantity">{quantity}</p>
                      <button
                        className="dish-availability-btn increment-dish-btn"
                        type="button"
                        onClick={this.onIncrementQuantity}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <p className="not-available-text">Not available</p>
                  )}
                </div>
                {quantity > 0 && (
                  <button
                    type="button"
                    className="add-to-cart-btn"
                    onClick={onClickAddToCart}
                  >
                    ADD TO CART
                  </button>
                )}
                <div className="add-cat-container">
                  {dishDetails.addonCat.length > 0 && (
                    <p className="add-cat">Customizations available</p>
                  )}
                </div>
              </div>
              <div className="dish-calories-container">
                <p className="dish-calories">
                  {`${dishDetails.dishCalories} calories`}
                </p>
              </div>
              <div className="dish-image-container">
                <img
                  src={dishDetails.dishImage}
                  alt="dish"
                  className="dish-image"
                />
              </div>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Dish
