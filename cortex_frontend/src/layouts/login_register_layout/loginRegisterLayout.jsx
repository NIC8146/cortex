import { useLocation, Navigate, Outlet } from 'react-router'
import useAuth from '../../hooks/useAuth'

const LoginRegisterLayout = () => {
  const { auth } = useAuth();
  const location = useLocation();

  return (
    <>
      {
        auth?.accessToken ? <Navigate to="/" state={{ from: location }} replace />
          : <Outlet />
      }
    </>
  )
}

export default LoginRegisterLayout
