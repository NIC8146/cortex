import React from 'react'
import axios from '../api/axios'
import useAuth from '../hooks/useAuth'

const useRefreshToken = () => {
    const { setAuth } = useAuth();

    const refresh = async () => {
        const response = await axios.get('/auth/refresh/', {
            withCredentials: true
        });

        const accessToken = response?.data?.response_data?.access_token;
        const user = response?.data?.response_data?.user;

        setAuth({ accessToken, user });
        return accessToken;
    }
    return refresh;
}

export default useRefreshToken;
