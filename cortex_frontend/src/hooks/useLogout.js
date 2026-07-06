import axios from '../api/axios';
import useAuth from '../hooks/useAuth';

const useLogout = () => {
    const {setAuth} = useAuth();


    const Logout = async() => {
        try {
            const response = await axios.post("/auth/logout/",null,{
                withCredentials: true
            });
            setAuth({});
        } catch (error) {
            
        }
    }

  return Logout
}

export default useLogout
