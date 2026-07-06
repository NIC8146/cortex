import WaveThreads from "../components/WaveThreads"

const AuthPageCard = ({ children, className }) => {
    return (
        <>
        <div className="hidden   absolute sm:block md:top-70 sm:top-80 lg:top55 w-full"><WaveThreads /></div>
        <div className={`fixed inset-0 flex items-center justify-center px-4 ${className}`}>
            <div className='w-full max-w-md bg-white/50 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-10'>
                {children}
            </div>
        </div>
        </>
    )
}

export default AuthPageCard