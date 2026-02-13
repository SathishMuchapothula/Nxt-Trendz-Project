
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import FlitersGroup from "./FlitersGroup";
import ProductsHeader from "./ProductsHeader";
import { ThreeDots } from 'react-loader-spinner'
import PrimeDealsSection from "./PrimeDealsSection";

const sortbyOptions = [
 {
   optionId: 'PRICE_HIGH',
   displayText: 'Price (High-Low)',
 },
 {
   optionId: 'PRICE_LOW',
   displayText: 'Price (Low-High)',
 },
]

const Product = () => {
    const [products, setProducts] = useState([])
    const [loader, setLoader] = useState(true)
    const [sort, setSort] = useState('PRICE_HIGH')
    const [category, setCategory] = useState('')
    const [rating, setRating] = useState('')
    const [search, setSearch] = useState('')

    const onChangeSort = (id) => setSort(id)
    const onChangeCategory = (cat) => setCategory(cat)
    const onChangeRating = (rating) => setRating(rating)
    const onChangeSearch = (text) => setSearch(text)

    const filteredProducts = products.filter(pro => pro.title.toLowerCase().includes(search.toLowerCase()))

    useEffect(() => {
        const fetchData =async () => {
            let options =  {
                headers: {
                    Authorization : "bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhaHVsIiwicm9sZSI6IlBSSU1FX1VTRVIiLCJpYXQiOjE2MjMwNjU1MzJ9.D13s5wN3Oh59aa_qtXMo3Ec4wojOx0EZh8Xr5C5sRkU"
                }
            }
            const response = await fetch(`https://apis.ccbp.in/products?sort_by=${sort}&category=${category}&title_search=${search}&rating=${rating}`,options)
            const data = await response.json()
            setLoader(false)
            setProducts(data.products)
        }
        fetchData()
    },[sort, category, rating])

    const onFilterItems = () => {
        setSort('PRICE_HIGH')
        setCategory('')
        setRating('')
        setSearch('')
    }

    return (
        <div className="md:px-30 px-5">
            <PrimeDealsSection/>
            <div className="flex flex-col md:flex-row gap-10 md:mt-10">
                <FlitersGroup className="md:w-1/4 order-1 md:order-1" onChangeCategory={onChangeCategory} onChangeRating = {onChangeRating} onFilterItems={onFilterItems} onChangeSearch={onChangeSearch} search={search} />
                <div className="flex-1 order-2 md:order-2">
                <ProductsHeader sortbyOptions={sortbyOptions} onChangeSort={onChangeSort} search={search} sort={sort} onChangeSearch={onChangeSearch} />
                {
                    loader ? 
                        <div className="h-screen flex justify-center">
                            <ThreeDots
                                visible={true}
                                height="80"
                                width="80"
                                color="blue"
                                radius="9"
                                ariaLabel="three-dots-loading"
                                wrapperStyle={{}}
                                wrapperClass=""
                            /> 
                        </div>
                    : 
                        <ul className="grid md:grid-cols-3 grid-cols-2 gap-10 mt-5">
                            {filteredProducts.map(product => <ProductCard key={product.id} items={product}/>)}</ul>
                }
                </div>
            </div>
        </div>
    )
}
export default Product


