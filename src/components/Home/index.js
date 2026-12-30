import {Component} from 'react'
import Dish from '../Dish'
import Header from '../Header'
import TableMenuList from '../TableMenuList'

class Home extends Component {
  state = {
    restaurantName: '',
    tableMenuList: [],
    activeMenuCategoryId: '',
  }

  componentDidMount() {
    this.getRestaurantMenuListDetails()
  }

  onChangeCategory = id => {
    this.setState({activeMenuCategoryId: id})
  }

  formattedMenu = eachMenu => ({
    menuCategory: eachMenu.menu_category,
    menuCategoryId: eachMenu.menu_category_id,
    menuCategoryImage: eachMenu.menu_category_image,
    categoryDishes: eachMenu.category_dishes.map(eachDish => ({
      dishId: eachDish.dish_id,
      dishName: eachDish.dish_name,
      dishPrice: eachDish.dish_price,
      dishImage: eachDish.dish_image,
      dishCurrency: eachDish.dish_currency,
      dishCalories: eachDish.dish_calories,
      dishDescription: eachDish.dish_description,
      dishAvailability: eachDish.dish_Availability,
      dishType: eachDish.dish_Type,
      addonCat: eachDish.addonCat,
    })),
  })

  getRestaurantMenuListDetails = async () => {
    const apiUrl =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(apiUrl)
    if (response.ok) {
      const data = await response.json()
      const restaurantDetails = data[0]
      const updatedTableMenuList = restaurantDetails.table_menu_list.map(
        eachMenu => this.formattedMenu(eachMenu),
      )

      this.setState({
        restaurantName: restaurantDetails.restaurant_name,
        tableMenuList: updatedTableMenuList,
        activeMenuCategoryId: updatedTableMenuList[0].menuCategoryId,
      })
    }
  }

  render() {
    const {restaurantName, tableMenuList, activeMenuCategoryId} = this.state

    const activeCategory = tableMenuList.find(
      each => each.menuCategoryId === activeMenuCategoryId,
    )
    const dishesList = activeCategory ? activeCategory.categoryDishes : []

    return (
      <div className="home-container">
        <Header restaurantName={restaurantName} />
        <TableMenuList
          tableMenuList={tableMenuList}
          activeMenuCategoryId={activeMenuCategoryId}
          onChangeCategory={this.onChangeCategory}
        />
        <ul className="dishes-list">
          {dishesList.map(eachDish => (
            <Dish key={eachDish.dishId} dishDetails={eachDish} />
          ))}
        </ul>
      </div>
    )
  }
}

export default Home
