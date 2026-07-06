import { useState } from "react";

const InterviewReportExpandableText = ({ text, limit = 180 }) => {
    const [expanded, setExpanded] = useState(false);

    if (!text) return null;

    if (text.length <= limit) {
        return (
            <p className="text-gray-700 wrap-break-words whitespace-pre-wrap leading-relaxed">
                {text}
            </p>
        );
    }

    return (
        <div>
            <p className="text-gray-700 wrap-break-words whitespace-pre-wrap leading-relaxed ">
                {expanded ? text : text.slice(0, limit) + "..."}
            </p>

            <button
                className="text-blue-600 text-sm font-semibold mt-2 hover:underline unselectable cursor-pointer"
                onClick={() => setExpanded(!expanded)}
            >
                {expanded ? "Show Less" : "Show More"}
            </button>
        </div>
    );
};

export default InterviewReportExpandableText