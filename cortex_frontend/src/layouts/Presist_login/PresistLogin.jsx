import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import useAuth from "../../hooks/useAuth";
import useRefreshToken from "../../hooks/useRefreshToken";
import LoadingOverlay from "../../components/LoadingOverlay";

const PersistLogin = () => {
    const { auth } = useAuth();
    const refresh = useRefreshToken();

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const verifyRefreshToken = async () => {
            try {
                await refresh();
            } catch (err) {
                console.error("Failed to refresh token");
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        if (!auth?.accessToken) {
            verifyRefreshToken();
        } else {
            setIsLoading(false);
        }

        return () => {
            isMounted = false;
        }
    }, [auth?.accessToken, refresh]);


    return isLoading
        ? <LoadingOverlay />
        : <Outlet />;
};

export default PersistLogin;
