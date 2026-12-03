import {Component} from 'react'

import Header from './components/Header'
import TableMenuList from './components/TableMenuList'
import Dish from './components/Dish'

import './App.css'

class App extends Component {
  state = {
    restaurantMenuListDetails: {},
    tableMenuList: [],
    activeCategoryId: '',
    cartItems: {},
  }

  componentDidMount() {
    this.getRestaurantMenuListDetails()
  }

  getRestaurantMenuListDetails = async () => {
    const apiUrl =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const options = {
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const data = fetchedData[0]

      this.setState({
        restaurantMenuListDetails: data,
        tableMenuList: data.table_menu_list,
        activeCategoryId: data.table_menu_list[0].menu_category_id,
      })
    }
  }

  changeActiveCategoryId = id => {
    this.setState({activeCategoryId: id})
  }

  addItemToCart = dishId => {
    this.setState(prevState => {
      const currentQty = prevState.cartItems[dishId] || 0
      return {
        cartItems: {
          ...prevState.cartItems,
          [dishId]: currentQty + 1,
        },
      }
    })
  }

  removeItemFromCart = dishId => {
    this.setState(prevState => {
      const currentQty = prevState.cartItems[dishId] || 0
      if (currentQty <= 0) {
        return null
      }
      return {
        cartItems: {
          ...prevState.cartItems,
          [dishId]: currentQty - 1,
        },
      }
    })
  }

  render() {
    const {
      restaurantMenuListDetails,
      tableMenuList,
      activeCategoryId,
      cartItems,
    } = this.state

    const activeCategory = tableMenuList.find(
      eachCategory => eachCategory.menu_category_id === activeCategoryId,
    )

    const categoryDishes = activeCategory ? activeCategory.category_dishes : []

    const cartCount = Object.values(cartItems).reduce(
      (sum, qty) => sum + qty,
      0,
    )

    return (
      <div className="app-container">
        <Header
          restaurantName={restaurantMenuListDetails.restaurant_name}
          cartCount={cartCount}
        />
        <TableMenuList
          tableMenuList={tableMenuList}
          activeCategoryId={activeCategoryId}
          changeActiveCategoryId={this.changeActiveCategoryId}
        />
        <ul className="dishes-list">
          {categoryDishes.map(eachDish => (
            <Dish
              key={eachDish.dish_id}
              dishDetails={eachDish}
              dishCount={cartItems[eachDish.dish_id] || 0}
              addItemToCart={this.addItemToCart}
              removeItemFromCart={this.removeItemFromCart}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default App
