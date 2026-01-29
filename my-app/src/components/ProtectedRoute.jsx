import Cookies from 'js-cookie'
import { Navigate, Outlet } from 'react-router-dom'
import Header from './Header'

const ProtectedRoute = () => {
    const token = Cookies.get('jwt_token')

    if (!token) {
        return <Navigate to='/login' replace />
    }
    return <>
    <Header />
    <Outlet />
    </>
}
export default ProtectedRoute