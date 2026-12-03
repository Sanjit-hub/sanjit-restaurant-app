import './index.css'

const MenuCategory = ({
  categoryName,
  menuCategoryId,
  activeTab,
  activeCategoryId,
}) => {
  const onClickActiveTab = () => {
    activeTab(menuCategoryId)
  }

  const className = activeCategoryId === menuCategoryId ? 'active-category' : ''

  return (
    <button
      type="button"
      className={`${className} category-btn`}
      onClick={onClickActiveTab}
    >
      <p className="category-name">{categoryName}</p>
    </button>
  )
}

export default MenuCategory
