import { useState } from "react";
import DefaultProfileIcon from "./DefaultProfileIcon";
import ProfileMenu from "./ProfileMenu";

const ProfileButton = () => {
    const [menuIsOpen, setMenuIsOpen] = useState(false);

    const toggleMenu = () => {
        setMenuIsOpen((prev) => !prev);
    };

    return (
        <>
            <span onClick={toggleMenu}>
                <DefaultProfileIcon />
            </span>
            {menuIsOpen ? <ProfileMenu /> : null}
        </>
    );
};

export default ProfileButton;
