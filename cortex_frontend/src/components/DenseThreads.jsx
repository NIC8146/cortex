import React from 'react'

const DenseThreads = () => {
    return (
        <>
            <svg
                viewBox="0 0 1440 240"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
            >
                <defs>
                    <linearGradient id="blueThread" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#155dfc" stopOpacity="0.12" />
                        <stop offset="50%" stopColor="#155dfc" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#155dfc" stopOpacity="0.12" />
                    </linearGradient>
                </defs>
                {Array.from({ length: 18 }).map((_, i) => {
                    const y = 50 + i * 6;
                    return (
                        <path
                            key={i}
                            d={`M0,${y} 
                 C200,${y - 30} 400,${y + 30} 600,${y} 
                 C800,${y - 30} 1000,${y + 30} 1200,${y} 
                 C1320,${y - 15} 1400,${y + 15} 1440,${y}`}
                            stroke="url(#blueThread)"
                            strokeWidth="0.7"
                            fill="none"
                            opacity={0.25 + i * 0.02}
                        />
                    );
                })}
            </svg>
        </>
    )
}

export default DenseThreads
