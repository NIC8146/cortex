import React from 'react'

const CircularLoading = ({ className = "" }) => {
    return (
        <>
            <div className={`size-4 border-4 border-t-blue-600 rounded-full animate-spin ${ className }`}></div>
        </>
    )
}

export default CircularLoading
