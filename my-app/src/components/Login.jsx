import { useEffect, useState, } from "react"
import Cookies from 'js-cookie'
import { useNavigate } from "react-router-dom"

const Login = () => {
    const [formData, setFormData] =useState({
        username : '',
        password : ''
    })
    const [error, setError] = useState('')
    const navigate = useNavigate()
    
    const onFormData = (e) => {
        const {name, value} = e.target 
        setFormData(prev=>({...prev,[name]:value}))
    }

    useEffect(() => {
        const jwtToken = Cookies.get('jwt_token')
        if (jwtToken) {
            navigate('/', {replace : true})
        }
    })

    const formSubmit = async (e) => {
        e.preventDefault()

        let options = {
            method : 'POST',
            body : JSON.stringify(formData)
        }
        const response = await fetch('https://apis.ccbp.in/login',options)
        const data = await response.json()
        
        if(response.ok) {
            setError('')
            const jwtToken = data.jwt_token 
            Cookies.set('jwt_token',jwtToken,{expires : 1})
            navigate('/',{replace : true})
        }
        setError(data.error_msg)
    }
    return (
        <div className="min-h-screen bg-red-200/10 flex flex-col justify-center items-center">
            <div className="grid md:grid-cols-2">
                <div className="flex flex-col justify-center items-center md:mr-25">
                    <img className="w-60 md:hidden mb-10" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png" />
                    <img className="w-80 md:mt-10 md:w-100 mb-1 md:mb-5" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png" />
                </div>
                <form onSubmit={formSubmit} className="md:shadow w-100 p-10 rounded ">
                    <img className="w-60 md:w-50 hidden md:inline mb-10 md:mb-5 md:ml-15" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png" />
                    <label className="font-medium">USERNAME</label>
                    <input onChange={onFormData} name="username" value={formData.username} type="text" placeholder="Username" className="rounded block p-2 mb-5 outline-0 mt-1 w-full bg-[#d7dfe9]" />
                    <label className="font-medium">PASSWORD</label>
                    <input onChange={onFormData} name="password" value={formData.password} type="password" placeholder="Password" className="rounded block p-2 mb-5 outline-0 mt-1 w-full bg-[#d7dfe9]" />
                    <div>
                        <button type="submit" className="rounded w-full p-2 bg-[#0b69ff] text-white text-center cursor-pointer">Login</button>
                    </div>
                    <p className="text-red-600 mt-1 font-semibold">{error}</p>
                </form>
            </div>
        </div>
    )
}
export default Login


// #0967d2

// #0b69ff