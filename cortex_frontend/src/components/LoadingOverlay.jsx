import CircularLoading from '../components/CircularLoading'

const LoadingOverlay = ({ label }) => {
    return (
        <>
            <div className='h-screen w-full bg-zinc-500 opacity-35 absolute top-0 z-99 '></div>
            <div className=" h-[calc(100vh-1rem)] w-full flex items-center justify-center flex-col">
                <CircularLoading className="size-12"/>
                <p>{label}</p>
            </div>
        </>
    )
}

export default LoadingOverlay
