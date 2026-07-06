import { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from 'lucide-react';

import useAxiosPrivate from '../../hooks/useAxiosPrivate';
import ScoreBar from '../../components/ScoreBar';
import InterviewReportExpandableText from '../../components/InterviewReportExpandableText'
import FrostyGlass from "../../components/FrostyGlass"
import LoadingOverlay from '../../components/LoadingOverlay'
import CircularLoading from '../../components/CircularLoading';

const InterviewReport = () => {
    const { id } = useParams();
    const axiosPrivate = useAxiosPrivate();
    const navigate = useNavigate()

    const [report, setReport] = useState(null);
    const [reportGenerated, setReportGenerated] = useState(null);
    const retryFetchingReport = useRef(null)
    const isFetching = useRef(false);

    useEffect(() => {

        const fetchReport = async () => {
            if (isFetching.current) return;

            isFetching.current = true;

            try {
                const response = await axiosPrivate.get(`/interview/report/${id}`);

                if (response.data.success) {
                    setReport(response.data.response_data);
                    setReportGenerated(response.data.response_data.report_generated);

                    if (response.data.response_data.report_generated) {
                        clearInterval(retryFetchingReport.current);
                    }
                }
            } catch (error) {
                navigate("/interview/", { viewTransition: true });
            }

            isFetching.current = false;
        };

        fetchReport();

        retryFetchingReport.current = setInterval(fetchReport, 4000);

        return () => clearInterval(retryFetchingReport.current);

    }, [id, axiosPrivate]);

    if (!report) {
        return <LoadingOverlay label={"generating report......"} />
    }

    return (

        <div className="h-screen flex items-center">
            <FrostyGlass className="p-4 h-[98%]">

                {/* HEADER BAR */}
                <div className="flex justify-between mb-2 unselectable">
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white shadow text-gray-700 hover:shadow-md transition cursor-pointer"
                    >
                        <ArrowLeft /> Back
                    </button>

                    <div className="text-sm text-gray-500">
                        Interview Evaluation Report
                    </div>
                </div>

                <div className="h-[96%] overflow-y-auto custom-scroll rounded-xl space-y-4">



                    {/* MAIN HEADER */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl shadow-xl p-8 flex justify-between items-center unselectable">

                        <div>
                            <h1 className="text-3xl font-bold">
                                {report.role} Interview Report
                            </h1>
                            <p className="opacity-90 mt-1">
                                {report.date} • {report.time}
                            </p>
                        </div>

                        <div className="text-right border-l border-white/30 px-5">
                            <div className="text-sm opacity-80">Overall Score</div>
                            <div className="text-5xl font-bold">
                                {reportGenerated ? `${report.rating}/10` : "N/A"}
                            </div>
                        </div>

                    </div>


                    {/* META INFO */}
                    <div className="grid md:grid-cols-3 gap-6 unselectable">

                        <div className="bg-white rounded-2xl shadow p-6">
                            <div className="text-sm text-gray-500">Duration</div>
                            <div className="text-xl font-semibold text-gray-800">
                                {report.duration}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow p-6">
                            <div className="text-sm text-gray-500">Difficulty</div>
                            <div className="text-xl font-semibold text-gray-800">
                                {report.difficulty_level}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow p-6">
                            <div className="text-sm text-gray-500">Report Generated</div>
                            <div className="text-xl font-semibold text-green-600">
                                {report.report_generated ? "Yes" : "No"}
                            </div>
                        </div>

                    </div>


                    {/* ANALYTICS */}
                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* SKILL SCORES */}
                        <div className="bg-white rounded-2xl shadow p-7 space-y-5 unselectable">

                            <h2 className="text-xl font-semibold text-gray-800">
                                Skill Evaluation
                            </h2>

                            {reportGenerated ? (
                                <>
                                    <ScoreBar label="Domain Knowledge" value={report.domain_knowledge_rating} />
                                    <ScoreBar label="Problem Solving" value={report.problem_solving_rating} />
                                    <ScoreBar label="Communication" value={report.communication_rating} />
                                    <ScoreBar label="Reasoning" value={report.reasoning_score} />
                                    <ScoreBar label="Accuracy" value={report.accuracy_rating} />
                                </>
                            ) : (
                                <CircularLoading className="size-12" />
                            )}

                        </div>


                        {/* FEEDBACK */}
                        <div className="bg-white rounded-2xl shadow p-7 space-y-6">

                            <h2 className="text-xl font-semibold text-gray-800 unselectable">
                                Performance Insights
                            </h2>

                            <div className="space-y-5 max-h-150 overflow-y-auto pr-2 custom-scroll">

                                <div className="border-b border-gray-200 pb-3">
                                    <div className="font-semibold text-gray-800 mb-1">
                                        Domain Knowledge
                                    </div>
                                    {reportGenerated ? (
                                        <InterviewReportExpandableText
                                            text={report.domain_knowledge_feedback}
                                        />
                                    ) : (
                                        <CircularLoading className="size-5" />
                                    )}
                                </div>

                                <div className="border-b border-gray-200 pb-3">
                                    <div className="font-semibold text-gray-800 mb-1">
                                        Problem Solving
                                    </div>
                                    {reportGenerated ? (
                                        <InterviewReportExpandableText
                                            text={report.problem_solving_feedback}
                                        />
                                    ) : (
                                        <CircularLoading className="size-5" />
                                    )}
                                </div>

                                <div>
                                    <div className="font-semibold text-gray-800 mb-1 ">
                                        Communication
                                    </div>
                                    {reportGenerated ? (
                                        <InterviewReportExpandableText
                                            text={report.communication_feedback}
                                        />
                                    ) : (
                                        <CircularLoading className="size-5" />
                                    )}
                                </div>

                            </div>
                        </div>

                    </div>


                    {/* OVERALL FEEDBACK */}
                    <div className="bg-white rounded-2xl shadow p-7">

                        <h2 className="text-xl font-semibold text-gray-800 mb-3 unselectable">
                            Overall Interview Feedback
                        </h2>

                        {reportGenerated ? (
                            <div className="max-h-80 overflow-y-auto pr-2 whitespace-pre-wrap wrap-break-words leading-relaxed text-gray-700 custom-scroll cursor-pointer">
                                {report.feedback}
                            </div>
                        ) : (
                            <CircularLoading className="size-12" />
                        )}

                    </div>


                    {/* SKILLS */}
                    <div className="bg-white rounded-2xl shadow p-6 unselectable">
                        <div className='flex justify-between'>

                            <h2 className="text-xl font-semibold text-gray-800 mb-4 unselectable">
                                Technologies
                            </h2>

                            <p className='text-sm text-gray-400 text-center'>Total technologies: {report.skills?.length}</p>
                        </div>

                        <div className="flex flex-wrap gap-2 max-h-66 overflow-y-auto custom-scroll">

                            {report.skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 text-sm font-medium rounded-full border bg-blue-50 text-blue-700 border-blue-100"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </FrostyGlass>
        </div>
    );
};

export default InterviewReport;
