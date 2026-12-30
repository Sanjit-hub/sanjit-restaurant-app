import MenuCategory from '../MenuCategory'

import './index.css'

const TableMenuList = ({
  tableMenuList,
  activeMenuCategoryId,
  onChangeCategory,
}) => (
  <ul className="menu-list">
    {tableMenuList.map(eachCategory => (
      <li key={eachCategory.menuCategoryId} className="category-item">
        <MenuCategory
          menuCategory={eachCategory.menuCategory}
          menuCategoryId={eachCategory.menuCategoryId}
          isActive={eachCategory.menuCategoryId === activeMenuCategoryId}
          onChangeCategory={onChangeCategory}
        />
      </li>
    ))}
  </ul>
)

export default TableMenuList
