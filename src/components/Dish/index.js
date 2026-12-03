import './index.css'

const Dish = ({dishDetails, dishCount, addItemToCart, removeItemFromCart}) => {
  const onIncrementCount = () => {
    addItemToCart(dishDetails.dish_id)
  }

  const onDecrementCount = () => {
    removeItemFromCart(dishDetails.dish_id)
  }

  return (
    <div className="dish-container">
      <div className="dish-details">
        <h1 className="dish-name">{dishDetails.dish_name}</h1>
        <p className="dish-price">
          {dishDetails.dish_currency} {dishDetails.dish_price}
        </p>
        <p className="dish-description">{dishDetails.dish_description}</p>
        <div className="dish-availability-container">
          {dishDetails.dish_Availability ? (
            <div className="dish-availability-btns-container">
              <button
                className="dish-availability-btn decrement-dish-btn"
                type="button"
                onClick={onDecrementCount}
              >
                -
              </button>
              <p className="dish-count">{dishCount}</p>
              <button
                className="dish-availability-btn increment-dish-btn"
                type="button"
                onClick={onIncrementCount}
              >
                +
              </button>
            </div>
          ) : (
            <p className="not-available-text">Not available</p>
          )}
        </div>
        <div className="add-cat-container">
          {dishDetails.addonCat.length > 0 && (
            <p className="add-cat">Customizations available</p>
          )}
        </div>
      </div>
      <div className="dish-calories-container">
        <p className="dish-calories">{dishDetails.dish_calories} calories</p>
      </div>
      <div className="dish-image-container">
        <img src={dishDetails.dish_image} alt="dish" className="dish-image" />
      </div>
    </div>
  )
}

export default Dish
