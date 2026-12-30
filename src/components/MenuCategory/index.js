import './index.css'

const MenuCategory = ({
  menuCategory,
  menuCategoryId,
  isActive,
  onChangeCategory,
}) => {
  const onClickCategory = () => {
    onChangeCategory(menuCategoryId)
  }

  return (
    <button
      type="button"
      className={`category-btn ${isActive ? 'active-category' : ''}`}
      onClick={onClickCategory}
    >
      {menuCategory}
    </button>
  )
}

export default MenuCategory
