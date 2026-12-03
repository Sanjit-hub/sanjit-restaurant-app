import MenuCategory from '../MenuCategory'

import './index.css'

const TableMenuList = ({
  tableMenuList,
  activeCategoryId,
  changeActiveCategoryId,
}) => {
  const activeTab = id => {
    changeActiveCategoryId(id)
  }
  return (
    <ul className="table-menu-list">
      {tableMenuList.map(eachCategory => (
        <li key={eachCategory.menu_category_id} className="category-item">
          <MenuCategory
            categoryName={eachCategory.menu_category}
            menuCategoryId={eachCategory.menu_category_id}
            activeTab={activeTab}
            activeCategoryId={activeCategoryId}
          />
        </li>
      ))}
    </ul>
  )
}

export default TableMenuList
