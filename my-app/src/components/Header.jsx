import { Link, useNavigate } from "react-router-dom"
import Cookies from 'js-cookie'
import { FiLogOut } from "react-icons/fi";
import { IoMdHome } from "react-icons/io";
import { FaProductHunt } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";


const Header = () => {
    // const {cartItem} = useContext(CartContext)
    const navigate = useNavigate()
    const onLogOut = () => {
        Cookies.remove('jwt_token')
        navigate('/login', {replace: true})
    }
    return (
        <div className="md:flex md:justify-between md:items-center md:px-30 px-5 mt-5 md:mb-10 mb-5">
           
            <div className="flex justify-between items-center w-full">
                <img onClick={()=>navigate('/',{replace : true})} className="md:w-40 w-25 cursor-pointer" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png" />
                <FiLogOut onClick={onLogOut} size='21' className="md:hidden" />
            </div>
            <div className='bg-blue-50 md:hidden flex justify-around items-center p-3 mt-3'>
                <Link to='/'><IoMdHome size='23' /></Link>
                <Link to='/product'><FaProductHunt size='23' /></Link>
                <Link to='/cart'><FaCartArrowDown size='23'  /></Link>
            </div>
            <div className='md:block hidden'>
                <ul className="flex gap-3 font-medium">
                    <Link to='/'><li>Home</li></Link>
                    <Link to='/product'><li>Product</li></Link>
                    <Link to='/cart'><li>Cart</li></Link>
                    <button onClick={onLogOut} className="border px-3 py-0.5 bg-[#0967d2] text-white rounded cursor-pointer">LogOut</button>
                </ul>
            </div>
        </div>
    )
}
export default Header