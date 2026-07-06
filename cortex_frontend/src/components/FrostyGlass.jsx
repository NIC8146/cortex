const FrostyGlass = ({ children, className }) => {
    return (
        <>
        <div className={`mx-auto w-[95%] rounded-3xl bg-white/50 shadow-xl shadow-zinc-800/20 backdrop-blur-2xl border-4 border-white ${className}`}>
          {children}
        </div>
        </>
    )
}

export default FrostyGlass
