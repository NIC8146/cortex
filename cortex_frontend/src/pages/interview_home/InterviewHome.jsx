import { useEffect, useState } from "react";

import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import CortexLogo from "../../components/CortexLogo";
import FrostyGlass from "../../components/FrostyGlass";
import PrepareInterviewCard from "../../components/PrepareInterviewCard";
import InterviewStateOverlay from "../../components/InterviewStateOverlay";
const inputClasses =
    "border border-gray-300 rounded-xl p-2 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition text-sm";

const btnPrimary =
    "px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg active:scale-[0.98] transition duration-200";

const btnDanger =
    "p-2 bg-red-500 text-white rounded-xl font-semibold shadow-md hover:bg-red-600 hover:shadow-lg active:scale-[0.98] transition duration-200 cursor-pointer text-sm";

const statLabel =
    "text-sm font-medium text-gray-500 tracking-wide";

const statValue =
    "text-3xl font-bold text-blue-600";

const cardClasses =
    "bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-xl hover:border-blue-200 transition duration-300 cursor-pointer flex flex-col justify-between";

const InterviewHome = () => {
    const axiosPrivate = useAxiosPrivate();
    const [interviews, setInterviews] = useState([]);
    const [filteredInterviews, setFilteredInterviews] = useState([]);
    const [roleFilter, setRoleFilter] = useState("");
    const [dateFilter, setDateFilter] = useState("");
    const [stats, setStats] = useState({});
    const [transcripts, setTranscripts] = useState([]);
    const [interviewDetails, setInterviewDetails] = useState(null);
    const [selectedInterviewId, setSelectedInterviewId] = useState(null);
    const [isPreparing, setIsPreparing] = useState(false);

    useEffect(() => {
        const fetchInterviewesDetails = async () => {
            try {
                const [interviewResponse, interviewStatsResponse] = await Promise.all([
                    axiosPrivate("/interview/getinterviews/"),
                    axiosPrivate("/interview/getinterviewstats/")
                ]);

                setInterviews(interviewResponse.data?.response_data?.interviews || []);
                setFilteredInterviews(interviewResponse.data?.response_data?.interviews || []);
                setStats(interviewStatsResponse.data?.response_data || {});
            } catch (error) {
            }
        };

        fetchInterviewesDetails();
    }, []);

    const formatDate = (dateString) => {
        const options = { day: "2-digit", month: "short", year: "numeric" };
        return new Date(dateString).toLocaleDateString("en-GB", options).replace(/ /g, " ");
    };

    useEffect(() => {
        // const handleFilter = () => {
        let filtered = interviews;

        if (roleFilter) {
            filtered = filtered.filter(interview => interview.role.toLowerCase().includes(roleFilter.toLowerCase()));
        }

        if (dateFilter) {
            const formattedDate = formatDate(dateFilter);
            filtered = filtered.filter(interview => interview.date === formattedDate);
        }

        setFilteredInterviews(filtered);
    }, [roleFilter, dateFilter, interviews]);

    useEffect(() => {
        if (selectedInterviewId) {
            const getinterviewTranscript = async (interviewId) => {
                try {
                    const response = await axiosPrivate.get(`/interview/getinterviewtranscripts/${interviewId}`);
                    setTranscripts(response.data?.response_data.transcripts || []);
                }
                catch (error) {
                    console.error("Error fetching interview transcripts");
                }
            }

            const interview = interviews.find(interview => interview.id === selectedInterviewId);
            setInterviewDetails(interview);
            getinterviewTranscript(selectedInterviewId);

        } else {
            setInterviewDetails(null);
            setTranscripts([]);
        }
    }, [selectedInterviewId]);

    return (
        <>
            {/* FLOATING START INTERVIEW */}
            <button
                className="fixed bottom-5 right-5 md:bottom-8 md:right-8 px-4 py-3 md:px-6 md:py-4 bg-blue-600 text-white text-sm md:text-md font-semibold rounded-full shadow-2xl hover:bg-blue-700 hover:scale-105 transition z-50"
                onClick={() => setIsPreparing(true)}
            >
                Start Interview
            </button>

            {/* Interview Details Overlay */}
            {selectedInterviewId && (
                <InterviewStateOverlay
                    interviewDetails={interviewDetails}
                    transcripts={transcripts}
                    setSelectedInterviewId={setSelectedInterviewId}
                />
            )}

            {/* Prepare Interview */}
            {isPreparing && (
                <PrepareInterviewCard setIsPreparing={setIsPreparing} />
            )}

            {/* MAIN DASHBOARD */}
            <div className="h-screen flex items-center overflow-hidden unselectable">

                <FrostyGlass className="h-[98%] px-2 md:px-4">

                    {/* HEADER */}
                    <div className="flex justify-between items-center mb-2 p-2">
                        <CortexLogo className="w-36 md:w-60 h-auto" />
                    </div>

                    {/* CONTENT */}
                    <div className="h-full flex justify-center">
                        <div className="bg-white rounded-2xl w-full md:w-[98%] h-[90%] overflow-hidden p-3 md:p-6 shadow-lg flex flex-col gap-3">

                            {/* ✅ STATS BAR */}
                            <div className="flex gap-3 overflow-x-auto pb-2 custom-scroll">

                                <div className="min-w-50 flex-1 bg-blue-50 flex flex-col justify-center items-center text-center shadow rounded-xl py-3">
                                    <span className={statLabel}>Interviews</span>
                                    <span className={statValue}>{stats.total_interviews || 0}</span>
                                </div>

                                <div className="min-w-50 flex-1 bg-blue-50 flex flex-col justify-center items-center text-center shadow rounded-xl py-3">
                                    <span className={statLabel}>Avg Rating</span>
                                    <span className={statValue}>{stats.average_rating || 0}/10</span>
                                </div>

                                <div className="min-w-50 flex-1 bg-blue-50 flex flex-col justify-center items-center text-center shadow rounded-xl py-3">
                                    <span className={statLabel}>Total Time</span>
                                    <span className={statValue}>
                                        {stats.duration?.hours || 0}h {stats.duration?.minutes || 0}m
                                    </span>
                                </div>

                            </div>

                            {/* ✅ MAIN CONTENT */}
                            <div className="flex-1 flex flex-col overflow-hidden">

                                {/* FILTERS */}
                                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-2">

                                    <input
                                        type="text"
                                        placeholder="Filter by role"
                                        value={roleFilter}
                                        onChange={(e) => setRoleFilter(e.target.value)}
                                        className={inputClasses + " w-full sm:w-64"}
                                    />

                                    <input
                                        type="date"
                                        value={dateFilter}
                                        onChange={(e) => setDateFilter(e.target.value)}
                                        className={inputClasses + " w-full sm:w-48 cursor-pointer"}
                                    />

                                    <button
                                        onClick={() => {
                                            setRoleFilter("");
                                            setDateFilter("");
                                            setFilteredInterviews(interviews);
                                        }}
                                        className={btnDanger + " w-full sm:w-auto"}
                                    >
                                        Clear
                                    </button>

                                </div>

                                {/* COUNT */}
                                <div className="text-gray-600 text-xs md:text-sm font-medium mb-2">
                                    {filteredInterviews.length} interviews found
                                </div>

                                {/* INTERVIEW LIST */}
                                <div className="flex-1 custom-scroll overflow-y-auto bg-gray-50 rounded-lg p-2">

                                    {filteredInterviews.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

                                            {filteredInterviews.map((interview, index) => (
                                                <div
                                                    key={index}
                                                    className={cardClasses}
                                                    onClick={() => setSelectedInterviewId(interview.id)}
                                                >
                                                    <div>
                                                        <div className="flex justify-between items-center">
                                                            <h2 className="text-base md:text-lg font-bold text-gray-800">
                                                                {interview.role}
                                                            </h2>

                                                            <span className="text-[10px] md:text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                                                                {interview.rating
                                                                    ? `${interview.rating}/10`
                                                                    : "N/A"}
                                                            </span>
                                                        </div>

                                                        <div className="text-[10px] md:text-xs text-gray-500">
                                                            <span className="font-medium">Date:</span> {interview.date}
                                                            <span className="font-medium border-l-2 pl-2 ml-2 border-zinc-400">
                                                                Time:
                                                            </span>{" "}
                                                            {interview.time}
                                                        </div>

                                                        <div className="text-[10px] md:text-xs text-gray-600">
                                                            <span className="font-medium">Duration:</span> {interview.duration}
                                                        </div>
                                                    </div>

                                                    <button className="mt-4 w-full py-2 rounded-xl bg-blue-50 text-blue-700 text-sm font-medium hover:bg-blue-100 transition">
                                                        View Details
                                                    </button>
                                                </div>
                                            ))}

                                        </div>
                                    ) : (
                                        <div className="text-center text-gray-500 text-base md:text-lg font-semibold">
                                            No interviews found. Start your interview now!
                                        </div>
                                    )}

                                </div>
                            </div>

                        </div>
                    </div>
                </FrostyGlass>
            </div>
        </>
    );
};

export default InterviewHome;
