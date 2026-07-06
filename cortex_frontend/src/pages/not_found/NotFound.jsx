import { useNavigate } from "react-router"

const NotFound = () => {
    const navigate = useNavigate();
    return (
        <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 relative overflow-hidden">

            {/* BACKGROUND GLOW */}
            <div className="absolute w-[500px] h-[500px] bg-blue-400 opacity-30 blur-3xl rounded-full top-[-100px] left-[-100px] animate-pulse"></div>
            <div className="absolute w-[400px] h-[400px] bg-purple-400 opacity-30 blur-3xl rounded-full bottom-[-100px] right-[-100px] animate-pulse"></div>

            {/* CARD */}
            <div className="relative z-10 backdrop-blur-xl bg-white/40 border border-white/30 shadow-2xl rounded-3xl px-8 py-10 flex flex-col items-center text-center max-w-md w-[90%]">

                {/* 404 TEXT */}
                <h1 className="text-7xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse">
                    404
                </h1>

                {/* MESSAGE */}
                <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mt-4">
                    Page Not Found
                </h2>

                <p className="text-gray-600 text-sm md:text-base mt-2">
                    Oops! The page you're looking for doesn’t exist or has been moved.
                </p>

                {/* BUTTONS */}
                <div className="flex gap-3 mt-6 flex-wrap justify-center">

                    <span
                        onClick={() => navigate("/")}
                        className="px-5 py-2.5 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 hover:scale-105 transition"
                    >
                        Go Home
                    </span>

                </div>

                {/* DECORATIVE ICON */}
                <div className="mt-8 text-5xl animate-bounce">
                    🚀
                </div>

            </div>
        </div>
    )
}

export default NotFound