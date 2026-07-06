import { Link } from "react-router";

const NavButton = ({ link, name }) => {
  return (
    <>
      <Link to={link}>
        <div>

          <li className='border-b-2 border-transparent hover:text-blue-600 hover:border-b-blue-600'>{name}</li>
        </div>
      </Link>
    </>
  )
}

export default NavButton
