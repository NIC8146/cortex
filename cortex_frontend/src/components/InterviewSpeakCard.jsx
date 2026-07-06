import { memo } from "react";

const InterviewSpeakCard = memo(({ name, active, speaking }) => {

  return (
    <div className={` flex-1  bg-linear-to-br from-blue-50 to-blue-100 rounded-lg flex flex-col items-center justify-center relative transition-all duration-300 ${speaking ? "ring-2 ring-blue-400 shadow-lg scale-[1.02]" : "shadow-md"}`}>

      {/* Avatar */}
      <div className={`rounded-full ${active ? "bg-blue-300" : "bg-gray-300"} size-22 flex items-center justify-center text-white text-3xl font-semibold shadow-md`}>
        {name?.charAt(0)}
      </div>

      {/* Name */}
      <p className="mt-4 text-md font-medium text-gray-700">{name}</p>

    </div>
  )
})

export default InterviewSpeakCard