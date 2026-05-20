import { useEffect, useState } from "react"

export default function QuizTimmer({ duration, onTimeUp }) {

    const [timeLeft, setTimeLeft] = useState(duration);

    useEffect(() => {
        const timmer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timmer);
                    onTimeUp();
                    return 0;
                }
                return prev - 1;
            })
        }, 2000)

        return () => clearInterval(timmer);
    }, [onTimeUp])

    return <progress id="question-time" max={duration} value={timeLeft} />
}