import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from "react-router";
import AuthPageCard from '../../components/AuthPageCard';
import axios from '../../api/axios';
import useAuth from '../../hooks/useAuth'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errMsg, setErrMsg] = useState('')
    const [disabled, setDisabled] = useState(false)

    // clear error message on input change
    useEffect(() => {
        setErrMsg('');
    }, [email, password])

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";
    const { setAuth } = useAuth()

    const loginuser = async (e) => {
        e.preventDefault();

        try {
            setDisabled("disabled");
            const response = await axios.post("auth/login/",
                JSON.stringify({ email, password }), {
                withCredentials: true
            }
            );

            const accessToken = response?.data?.response_data?.access_token;
            const user = response?.data?.response_data?.user;

            // adding access token in context
            setAuth({ accessToken, user });

            // clearing state
            setEmail('');
            setPassword('');

            // navigate to last visited page or home page
            navigate(from, { replace: true });

        } catch (error) {
            if (!error?.response) {
                setErrMsg('No Server Response');
            } else {
                setErrMsg(error.response.data.message);
            }
        }
        finally {
            setDisabled(false);

        }
    }

    return (
        <AuthPageCard>
            <span className='flex flex-col gap-1 mb-6 text-center text-blue-900 font-semibold'>
                <span className='text-2xl md:text-4xl'>Sign In</span>
                <span className='text-sm md:text-lg'>to Cortex AI Interviewer</span>
            </span>

            <form onSubmit={loginuser} className='flex flex-col gap-3 w-full'>

                {/* Error */}
                {errMsg && (
                    <div className='bg-red-200 p-2 text-red-700 font-semibold text-sm md:text-base text-center rounded-md border border-red-400'>
                        {errMsg}
                    </div>
                )}

                {/* Email */}
                <div className='flex flex-col'>
                    <label className='text-blue-700 text-sm md:text-md font-semibold'>Email</label>
                    <input
                        className='border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-sm md:text-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder='Email'
                        required
                    />
                </div>

                {/* Password */}
                <div className='flex flex-col'>
                    <label className='text-blue-700 text-sm md:text-md font-semibold'>Password</label>
                    <input
                        className='border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-sm md:text-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='Password'
                        required
                    />
                </div>

                {/* Forgot */}
                <div className='text-xs md:text-base text-blue-800 font-medium text-right cursor-pointer hover:underline'>
                    Forgot your password?
                </div>

                {/* Button */}
                <button
                    className={`bg-blue-500 text-white py-2 rounded-md text-sm md:text-lg transition ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}
                    type="submit"
                    disabled={disabled}
                >
                    {disabled ? "Logging in..." : "Login"}
                </button>

                {/* Signup */}
                <span className='text-sm md:text-md text-left'>
                    Don't have an account?
                    <span className='ml-1 text-blue-800 font-semibold cursor-pointer hover:underline'>
                        <Link to="/auth/register/">Create an account</Link>
                    </span>
                </span>

            </form>
        </AuthPageCard>
    )
}

export default Login
