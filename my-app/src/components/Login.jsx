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
        <div className="min-h-screen bg-red-200/10 p-20 flex flex-col justify-center items-center">
            <form onSubmit={formSubmit} className="border w-100 p-10 rounded ">
                <label>USERNAME</label>
                <input onChange={onFormData} name="username" value={formData.username} type="text" placeholder="Username" className="border block p-1 mb-5 outline-0 mt-1 w-70" />
                <label>PASSWORD</label>
                <input onChange={onFormData} name="password" value={formData.password} type="password" placeholder="Password" className="border block p-1 mb-5 outline-0 mt-1 w-70" />
                <button type="submit" className="border p-1">Login</button>
                <p>{error}</p>
            </form>
        </div>
    )
}
export default Login