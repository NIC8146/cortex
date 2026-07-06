
const DefaultProfileIcon = () => {
    return (
        <>
            <div className='w-10 h-10 cursor-pointer'>
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="50" fill="#E5E7EB" />
                    <circle cx="50" cy="40" r="15" fill="#9CA3AF" />
                    <path d="M20 85C20 71.1929 31.1929 60 45 60H55C68.8071 60 80 71.1929 80 85V90H20V85Z" fill="#9CA3AF" />
                </svg>
            </div>
        </>
    )
}

export default DefaultProfileIcon
