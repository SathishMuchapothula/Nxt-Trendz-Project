import { CiSearch } from "react-icons/ci"
import { MdOutlineSegment } from "react-icons/md";

const ProductsHeader = ({sortbyOptions, onChangeSort, search,sort, onChangeSearch}) => {
    return (
        <div className="flex flex-col md:flex-row justify-between gap-3 md:gap-0">
            <div className="flex flex-col md:flex-row gap-3 md:gap-7 w-full md:w-auto">
                {/* <div className="flex items-center justify-between w-full md:w-64 p-2 rounded bg-blue-100">
                    <input value={search} onChange={(e)=>onChangeSearch(e.target.value)} placeholder="Search" type="search" className="border-0 outline-0 flex-1 px-2 bg-transparent" />
                    <CiSearch size={20} />
                </div> */}
                <h1 className="font-medium text-2xl block">All Products</h1>
            </div>
            <div className="flex items-center gap-5 mt-2 md:mt-0">
                <div className="flex items-center gap-2">
                    <MdOutlineSegment />
                    <h1>Sort By</h1>
                </div>
                <div>
                    <select value={sort} className="outline-0 border-0 bg-transparent" onChange={(e) => onChangeSort(e.target.value)}>
                    {sortbyOptions.map(item => (
                            <option key={item.optionId} value={item.optionId} >{item.displayText}</option>
                        ))}
                    </select>

                </div>
            </div>
        </div>
    )
}
export default ProductsHeader