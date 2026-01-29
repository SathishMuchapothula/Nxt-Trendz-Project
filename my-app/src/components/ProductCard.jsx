import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({items}) => {
    return (
        <li>
            <Link to={`/products/${items.id}`}>
                <img className="w-70 rounded" src={items.image_url} />
                <h1 className="font-medium mt-1 mb-3">{items.title}</h1>
                <p className="text-sm mb-1">by{items.brand}</p>
                <p>Rs {items.price}/-</p>
                <div className="inline-flex gap-3 items-center  bg-blue-500  rounded px-3">
                    <button className=" text-white">{items.rating}</button>
                    <FaStar className="text-white" />
                </div>
            </Link>
        </li>
)
}
export default ProductCard