import { CiStar, CiSearch } from "react-icons/ci"
import { FaStar } from "react-icons/fa"

const Category = [
    {id:1, name : 'Clothe'},
    {id:2, name : 'Elecrtonics'},
    {id:3, name : 'Appliences'},
    {id:4, name : 'Grocery'},
    {id:5, name : 'Toys'}
]

const FlitersGroup = ({onChangeCategory,onChangeRating,onFilterItems, onChangeSearch, search}) => {

    return (
        <div className="">
            <div className="mb-4">
                <div className="flex items-center justify-between w-full p-2 rounded bg-blue-100">
                    <input value={search} onChange={(e) => onChangeSearch(e.target.value)} placeholder="Search" type="search" className="border-0 outline-0 flex-1 px-2 bg-transparent" />
                    <CiSearch size={18} />
                </div>
            </div>
            <ul className="flex flex-col gap-2 mt-2 mb-5 text-gray-500 font-lg">
                <h1 className="font-bold text-black">Category</h1>
                {
                    Category.map(item => (
                        <li onClick={() => onChangeCategory(item.id)} key={item.id}>{item.name}</li>
                    ))
                }
            </ul>

            <h1 className="font-bold text-black">Rating</h1>
        
            <div className="flex gap-3 items-center" onClick={() => onChangeRating(4)}>
                <FaStar className="text-blue-600" />
                <FaStar className="text-blue-600" />
                <FaStar className="text-blue-600" />
                <FaStar className="text-blue-600" />
                <CiStar />
                <p>& Up</p>
            </div>

            <div className="flex gap-3 items-center" onClick={() => onChangeRating(3)}>
                <FaStar className="text-blue-600" />
                <FaStar className="text-blue-600" />
                <FaStar className="text-blue-600" />
                <CiStar />
                <CiStar />
                <p>& Up</p>
            </div>
            <div className="flex gap-3 items-center" onClick={() => onChangeRating(2)}>
                <FaStar className="text-blue-600" />
                <FaStar className="text-blue-600" />
                <CiStar />
                <CiStar />
                <CiStar />
                <p>& Up</p>
            </div>
            <div className="flex gap-3 items-center" onClick={() => onChangeRating(1)}>
                <FaStar className="text-blue-600" />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <p>& Up</p>
            </div>
            <button onClick={onFilterItems} className="border-blue-500 border px-3 rounded py-0.5 mt-3 text-sm text-blue-500 font-bold">Clear Filters</button>
        </div>
    )
}
export default FlitersGroup