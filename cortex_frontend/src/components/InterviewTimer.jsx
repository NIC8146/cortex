import { memo, useEffect, useState, useRef } from 'react'

const InterviewTimer = memo(({ startTimer }) => {
    const [time, setTime] = useState(0);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (!startTimer) {
            clearInterval(intervalRef.current);
            return;
        }

        const interval = setInterval(() => {
            setTime(prev => prev + 1);
        }, 1000);

        intervalRef.current = interval;

        return () => clearInterval(interval);
    }, [startTimer]);

    const formatTime = (seconds) => {
        const hour = Math.floor(seconds / 3600);
        seconds %= 3600;
        const mins = Math.floor(seconds / 60);
        seconds %= 60;
        const secs = seconds % 60;
        return `${hour.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    return (
        <div>
            <p>{formatTime(time)}</p>
        </div>
    )
})

export default InterviewTimer
