import { useState } from "react";
import { Menu } from 'lucide-react';

import SignInLink from "./SignInLink";
import NavButton from "./NavButton";
import useAuth from "../hooks/useAuth";
import ProfileButton from "./ProfileButton";
import CortexLogo from "./CortexLogo";

const Navbar = () => {
  const { auth } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed top-0 z-50 left-0 right-0 w-[95%] h-16 mx-auto backdrop-blur-2xl bg-white/50 shadow-md rounded-b-2xl unselectable">

        <div className="max-w-500 mx-auto flex items-center justify-between h-full px-5">

          {/* LOGO */}
          < CortexLogo/>


          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-10 text-zinc-600 text-md">

            <ul className="flex gap-8 font-medium ">
              <NavButton link="/" name="Home" />

              {auth?.accessToken && (
                <NavButton link="/interview" name="Interviewer" />
              )}

              {/* <NavButton link="/howitwork" name="How it works?" /> */}
              <NavButton link="/aboutus" name="About" />
            </ul>

            {auth?.accessToken
              ? <ProfileButton />
              : <SignInLink link="/auth/login" />
            }

          </div>


          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden flex flex-col gap-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu color="#144796" size={25} />


          </button>

        </div>


        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="lg:hidden rounded-2xl bg-blue-50/90 backdrop-blur-1xl px-6 py-6 space-y-6">
            <div>
              {auth?.accessToken
                ? <ProfileButton />
                : <SignInLink link="/auth/login" />
              }
            </div>

            <ul className="flex flex-col gap-5 text-zinc-700 font-medium">

              <NavButton link="/" name="Home" />

              {auth?.accessToken && (
                <NavButton link="/interview" name="Interviewer" />
              )}

              <NavButton link="/howitwork" name="How it works?" />
              <NavButton link="/aboutus" name="About" />

            </ul>

            

          </div>
        )}

      </div>
    </>
  );
};

export default Navbar;