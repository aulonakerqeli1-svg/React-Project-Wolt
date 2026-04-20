import { Link } from 'react-router-dom'
import { isActivePage } from '../helpers/general'

function CategoryCard({ idCategory, strCategory, strCategoryDescription, strCategoryThumb }) {

    return (
        <Link to={`/products/${strCategory}`} className="border border-gray-200 p-6 rounded-md shadow-md space-y-6">
            <img src={strCategoryThumb} alt={strCategory} />
            <h2 className="text-xl font-semibold">{strCategory}</h2>
            {
                isActivePage('categories') && <p>{strCategoryDescription.slice(0, 100)}</p>
            }
        </Link>
    )
}

export default CategoryCard



