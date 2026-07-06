import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import useAuth from "../../hooks/useAuth"

import axios from "../../api/axios"
import AuthPageCard from '../../components/AuthPageCard';

const Register = () => {
  const { setAuth } = useAuth();
  const navigate = useNavigate()

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [reEnterPassword, setReEnterPassword] = useState("");
  const [errMsg, setErrMsg] = useState(null);

  const handleNext = async (e) => {
    e.preventDefault();

    if (password !== reEnterPassword) {
      setErrMsg("Passwords do not match.");
      return
    } else {
      setErrMsg("");
    }

    try {
      const response = await axios.post("auth/register/",
        JSON.stringify({ "email": email, "first_name": firstName, "last_name": lastName, "password": password, "password2": reEnterPassword }),
        {
          "withCredentials": true
        }
      )

      const accessToken = response?.data?.response_data?.access_token;
      const user = response?.data?.response_data?.user;

      // adding access token in context
      setAuth({ accessToken, user });

      // navigate to last visited page or home page
      navigate("/profile/", { replace: true });
    } catch (error) {
      if (!error?.response) {
        setErrMsg('No Server Response');
      } else {
        setErrMsg(error.response.data.errors[0]);
      }
    }

  }


  return (
    <>
      <AuthPageCard >
        <span className='flex flex-col gap-1 mb-6 text-center text-blue-900 font-semibold'>
          <span className='text-2xl md:text-4xl'>Sign Up</span>
          <span className='text-sm md:text-lg'>to Cortex AI Interviewer</span>
        </span>

        {/* Error */}
        {errMsg && (
          <div className='bg-red-200 p-2 text-red-700 font-semibold text-sm md:text-base text-center rounded-md border border-red-400'>
            {errMsg}
          </div>
        )}

        <form onSubmit={handleNext} className="flex flex-col gap-4 w-full">

          <div className="flex flex-col">
            <label htmlFor="name" className="text-blue-700 text-sm md:text-md font-semibold">
              First Name
            </label>
            <input
              type="text"
              id="name"
              value={firstName}
              onChange={(e) => { setFirstName(e.target.value) }}
              className="border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-sm md:text-lg p-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter your first name"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="name" className="text-blue-700 text-sm md:text-md font-semibold">
              Last Name
            </label>
            <input
              type="text"
              id="name"
              value={lastName}
              onChange={(e) => { setLastName(e.target.value) }}
              className="border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-sm md:text-lg p-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter your last name"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="text-blue-700 text-sm md:text-md font-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value) }}
              className="border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-sm md:text-lg p-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="password" className="text-blue-700 text-sm md:text-md font-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-sm md:text-lg p-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="reEnterPassword" className="text-blue-700 text-sm md:text-md font-semibold">
              Re-enter Password
            </label>
            <input
              type="password"
              id="reEnterPassword"
              value={reEnterPassword}
              onChange={(e) => setReEnterPassword(e.target.value)}
              className="border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-sm md:text-lg p-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Re-enter your password"
              required
            />
          </div>

          {/* {
            step === 2 && <>
              <div className="flex flex-col">
                <p className="text-gray-700 text-sm md:text-md mb-4 text-center wrap-break-words">
                  Enter the one-time password sent to your email.
                </p>
                <label htmlFor="otp" className="text-blue-700 text-sm md:text-md font-semibold">
                  OTP
                </label>
                <input
                  type="text"
                  id="otp"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="border bg-white h-11 md:h-10 rounded-md text-[#005aad] text-xs md:text-lg p-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Enter the OTP sent to your email"
                  required
                />
              </div>
            </>
          } */}

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Submit
          </button>

          {/* Signup */}
          <span className='text-sm md:text-md text-left'>
            Already have an account?
            <span className='ml-1 text-blue-800 font-semibold cursor-pointer hover:underline'>
              <Link to="/auth/login/">Sign in</Link>
            </span>
          </span>
        </form>
      </AuthPageCard>
    </>
  );
};

export default Register
