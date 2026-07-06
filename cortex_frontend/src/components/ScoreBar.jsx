const ScoreBar = ({ label, value }) => {
    const percent = (value / 10) * 100;

    return (
        <div className="space-y-1">
            <div className="flex justify-between text-sm font-medium text-gray-700">
                <span>{label}</span>
                <span>{value}/10</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className="h-2 rounded-full bg-blue-600 transition-all"
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
};

export default ScoreBar;