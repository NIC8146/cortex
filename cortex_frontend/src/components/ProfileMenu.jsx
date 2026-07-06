import useAuth from '../hooks/useAuth';
import DefaultProfileIcon from './DefaultProfileIcon';
import { Link, useNavigate } from 'react-router';
import useLogout from '../hooks/useLogout';

const ProfileMenu = () => {
  const { auth } = useAuth();
  const logout = useLogout();
  const navigate = useNavigate();

  const logoutUser = async () => {
    try {
      await logout();
      navigate('/');

    } catch (error) {
    }
  }

  return (
    <>
      <div className="h-50 w-70 absolute top-18 right-0 rounded-2xl bg-white/95 shadow-md">
        <ul className="flex flex-col p-4 font-medium text-zinc-600">
          <li className="hover:bg-zinc-200 p-2 rounded-lg cursor-pointer">
            <div className="flex items-center gap-2">
              <div ><DefaultProfileIcon /></div>
              <span>{auth.user.first_name} {auth.user.last_name}</span>
            </div>
          </li>
          <hr className="border-t border-gray-300 w-full mt-1 mb-1" />
          <Link to="/profile">
            <li className="hover:bg-zinc-200 p-2 rounded-lg cursor-pointer">
              Profile
            </li>
          </Link>
          <li className="hover:bg-zinc-200 p-2 rounded-lg cursor-pointer" onClick={logoutUser}>Logout</li>
        </ul>
      </div>

    </>
  )
}

export default ProfileMenu
