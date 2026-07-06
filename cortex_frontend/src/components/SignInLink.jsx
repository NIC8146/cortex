import { Link } from "react-router";
import DefaultProfileIcon from "./DefaultProfileIcon";

const SignInLink = ({link}) => {
    return (
        <>
            <Link to={link}>
                <div className='flex items-center gap-3 text-blue-700'>
                    <span className=' font-medium '>Sign in</span>
                    <DefaultProfileIcon />
                </div>
            </Link>
        </>
    )
}

export default SignInLink
