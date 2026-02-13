import { useNavigate } from "react-router-dom"
import Header from "./Header"
import Cookies from 'js-cookie'

const Home = () => {
    const navigate = useNavigate()

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
        navigate('/login', {replace : ture})
    }

    return (
        <div className="px-10 md:px-30">
            <div className="md:flex gap-7">
                <div>
                    <h1 className="text-4xl font-bold text-center md:text-left">Clothes That You Get <br className="hidden md:block"/> Noticed</h1>
                    <div className="flex justify-center mt-3 md:mt-0">
                        <img className="w-70 md:hidden" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png" />
                    </div>
                    <p className="text-gray-400 text-lg mt-5 mb-5 md:mb-7 text-center md:text-left">Fashion is a dynamic cultural phenomenon, more than just clothes, reflecting personal identity, societal shifts, and artistic expression through style, trends, and aesthetics in clothing, accessories, and grooming, serving as both a form of self-expression and a huge global industry driven by creativity and the desire for newness. It's a way to communicate, adapt, and stand out, ranging from haute couture to everyday looks, influencing culture and the economy while evolving with technology and sustainability concerns. </p>
                    <button onClick={() => navigate('/product')} className="bg-[#0967d2] hidden md:block text-white px-3 py-0.5 rounded">Shop Now</button>
                    <div className="flex justify-center md:hidden mb-3">
                        <button onClick={() => navigate('/product')} className="bg-[#0967d2] text-white px-3 py-0.5 rounded cursor-pointer">Shop Now</button>
                    </div>
                </div>
                <img className="w-100 hidden md:block" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png" />
            </div>
            {/* <div className="flex justify-center items-center mt-10 p-5">
                <div>  
                    <h1 className="text-5xl font-bold">Clothes That You Get Noticed</h1>
                    <p className="text-gray-400 text-lg mt-5 mb-5">Fashion is a dynamic cultural phenomenon, more than just clothes, reflecting personal identity, societal shifts, and artistic expression through style, trends, and aesthetics in clothing, accessories, and grooming, serving as both a form of self-expression and a huge global industry driven by creativity and the desire for newness. It's a way to communicate, adapt, and stand out, ranging from haute couture to everyday looks, influencing culture and the economy while evolving with technology and sustainability concerns. </p>
                    <button onClick={() => navigate('/product')} className="bg-[#0967d2] text-white px-3 py-0.5 rounded">Shop Now</button>
                </div>
                <img className="w-100" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png" />
            </div> */}
        </div>
    )
}
export default Home