import { memo } from 'react'
import { X } from 'lucide-react';
import { Link } from "react-router";
import { ToastContainer, toast } from 'react-toastify';

const InterviewStateOverlay = ({ interviewDetails, transcripts, setSelectedInterviewId }) => {
    const copy = () => {
        navigator.clipboard?.writeText(JSON.stringify(transcripts) || '');
        toast.info('Transcript copied');
    }
    return (
        <>
    <div className="fixed inset-0 z-50 flex items-center justify-center unselectable">

        <ToastContainer position="top-right" autoClose={500} />

        {/* BACKDROP */}
        <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedInterviewId(null)}
        />

        {/* MODAL */}
        <div
            role="dialog"
            className="relative bg-white w-[95%] md:w-[90%] max-w-6xl h-[95%] md:h-[90%] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >

            {/* HEADER */}
            <header className="flex sm:flex-row sm:items-center justify-between gap-3 p-3 border-b">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-lg">
                        {interviewDetails?.role?.charAt(0) || 'I'}
                    </div>

                    <div>
                        <h2 className="text-sm md:text-lg font-semibold text-gray-900">
                            {interviewDetails?.role}
                        </h2>
                        <p className="text-[10px] md:text-xs text-gray-500">
                            {interviewDetails?.date} • {interviewDetails?.time}
                        </p>
                    </div>
                </div>

                <div className="flex smflex-col items-center flex-wrap gap-2">
                    <div className="hidden sm:flex items-center gap-2 text-xs text-gray-600">
                        <span className="font-medium">Duration:</span>
                        <span>{interviewDetails?.duration}</span>
                    </div>

                    <div className="px-2 py-1 md:px-3 bg-blue-50 text-blue-700 rounded-full text-xs md:text-sm font-semibold">
                        Rating {interviewDetails?.rating
                            ? `${interviewDetails?.rating}/10`
                            : "N/A"}
                    </div>

                    <button
                        onClick={() => setSelectedInterviewId(null)}
                        className="p-2 rounded-md text-gray-500 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>
            </header>

            {/* BODY */}
            <main className="flex flex-col md:flex-row flex-1 overflow-hidden">

                {/* LEFT PANEL */}
                <aside className="w-full md:w-2/5 border-b md:border-b-0 md:border-r p-3 md:p-4 overflow-y-auto bg-white">

                    <div className="space-y-3">

                        <div className="bg-zinc-50 p-2 rounded-lg">
                            <h3 className="text-xs text-gray-500">Role</h3>
                            <p className="text-sm md:text-md font-semibold">{interviewDetails?.role}</p>
                        </div>

                        <div className="bg-zinc-50 p-2 rounded-lg">
                            <h3 className="text-xs text-gray-500">Date & Time</h3>
                            <p className="text-sm md:text-md font-semibold">
                                {interviewDetails?.date} • {interviewDetails?.time}
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-2 rounded-lg">
                            <h3 className="text-xs text-gray-500">Duration</h3>
                            <p className="text-sm md:text-md font-semibold">{interviewDetails?.duration}</p>
                        </div>

                        <div className="bg-zinc-50 p-2 rounded-lg max-h-40 md:max-h-60 overflow-y-auto custom-scroll">
                            <h3 className="text-xs text-gray-500">Feedback</h3>
                            <p className="text-gray-800 whitespace-pre-line text-xs md:text-sm">
                                {interviewDetails?.feedback || 'No feedback provided.'}
                            </p>
                        </div>

                        <Link to={`report/${interviewDetails?.id}`}>
                            <div className="bg-blue-500 w-full md:w-40 rounded-xl text-white text-sm text-center py-2 font-medium">
                                Detail Report
                            </div>
                        </Link>

                    </div>
                </aside>

                {/* RIGHT PANEL */}
                <section className="flex-1 p-3 md:p-4 flex flex-col overflow-hidden">

                    {/* TOP BAR */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <h3 className="text-base md:text-lg font-semibold text-gray-900">
                            Transcripts
                        </h3>

                        <div className="flex gap-2">
                            <button className="px-3 py-1.5 bg-gray-100 rounded-md text-xs md:text-sm hover:bg-gray-200">
                                Download
                            </button>
                            <button
                                onClick={copy}
                                className="px-3 py-1.5 bg-gray-100 rounded-md text-xs md:text-sm hover:bg-gray-200"
                            >
                                Copy
                            </button>
                        </div>
                    </div>

                    {/* TRANSCRIPTS */}
                    <div className="flex-1 overflow-y-auto rounded-lg bg-zinc-50 p-3 custom-scroll">

                        {transcripts.length > 0 ? (
                            transcripts.map((transcript, index) => (
                                <div
                                    key={index}
                                    className={`mb-3 flex ${transcript.sender === 'AiInterviewer'
                                            ? 'justify-start'
                                            : 'justify-end'
                                        }`}
                                >
                                    <div
                                        className={`max-w-[85%] md:max-w-[75%] p-2 md:p-3 rounded-2xl border ${transcript.sender === 'AiInterviewer'
                                                ? 'bg-blue-50 border-blue-200'
                                                : 'bg-green-50 border-green-200'
                                            }`}
                                    >
                                        <div className="flex justify-between text-[10px] md:text-xs text-gray-500 mb-1">
                                            <span className="font-semibold">{transcript.sender}</span>
                                            <span>{transcript.timestamp}</span>
                                        </div>

                                        <p className="text-gray-800 text-xs md:text-sm">
                                            {transcript.message}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500 text-sm">
                                No transcripts available.
                            </p>
                        )}
                    </div>
                </section>

            </main>
        </div>
    </div>
</>
    )
}

export default memo(InterviewStateOverlay)
