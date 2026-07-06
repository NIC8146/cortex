import { memo } from 'react';
import { MicOff, PhoneOff, Timer } from 'lucide-react';
import InterviewTimer from './InterviewTimer';

const InterviewCallMenu = memo(({startTimer, setInterviewOngoing }) => {
  return (
    <div className='bg-gray-100 h-14 w-full rounded-full flex justify-center items-center gap-6 shadow-md border border-gray-200'>

      {/* Timer */}
      <div className='flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm'>
        <Timer size={20} className="text-gray-600" />
        <span className="text-gray-700 font-medium"><InterviewTimer startTimer={startTimer} /></span>
      </div>

      {/* Mute */}
      <button className='flex items-center gap-2 bg-white hover:bg-gray-50 px-5 py-2 rounded-full shadow-sm transition'>
        <MicOff size={20} className="text-gray-700" />
        <span className='text-gray-700 font-medium'>Mute</span>
      </button>

      {/* End Call */}
      <button className='bg-red-500 hover:bg-red-600 px-6 py-3 rounded-full shadow-md transition' onClick={() => setInterviewOngoing(false) }>
        <PhoneOff size={20} className="text-white" />
      </button>

    </div>
  )
})

export default InterviewCallMenu