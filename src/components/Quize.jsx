import { useMemo, useState } from 'react';
import QUESTIONS from '../questions.js';

import QuizTimmer from './QuizTimmer.jsx';
import Summary from './Summary.jsx';

export default function Quize() {

    const [userAnswer, setUserAnswer] = useState([]);

    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [answerState, setAnswerState] = useState('');

    const activeQuestionIndx = userAnswer.length;

    const quizeIsComplete = activeQuestionIndx >= QUESTIONS.length;


    const shuffeledans = useMemo(() => {
        if (quizeIsComplete) return [];

        const copied = [...QUESTIONS[activeQuestionIndx].answers];
        return copied.sort(() => Math.random() - 0.5);
    }, [activeQuestionIndx, quizeIsComplete]);


    if (quizeIsComplete) {
        return <Summary userAnswer={userAnswer} />
    }

    const isSkipped = selectedAnswer === null;
    const correctAnswer = QUESTIONS[activeQuestionIndx].answers[0];

    function handleAnswer(answer) {
        setSelectedAnswer(answer);
        setAnswerState('selected');

        setTimeout(() => {
            setAnswerState(answer === QUESTIONS[activeQuestionIndx].answers[0] ? 'correct' : 'wrong');

            setTimeout(() => {
                setUserAnswer((prev) => [...prev, answer]);
                setSelectedAnswer(null);
                setAnswerState('');
            }, 1000);
        }, 500);




    }




    return (
        <div id="quiz">
            <div id="question">

                <QuizTimmer
                    onTimeUp={() => handleAnswer(null)}
                    duration={10}
                    key={activeQuestionIndx}
                />

                <h2>{QUESTIONS[activeQuestionIndx].text}</h2>

                <ul id="answers">
                    {shuffeledans.map((answer) => (
                        <li key={answer} className="answer">
                            <button onClick={() => handleAnswer(answer)} className={
                                isSkipped
                                    ? ''
                                    : answerState === 'selected' && selectedAnswer === answer
                                        ? 'selected'
                                        : (answerState === 'correct' || answerState === 'wrong') &&
                                            answer === correctAnswer
                                            ? 'correct'
                                            : answerState === 'wrong' && selectedAnswer === answer
                                                ? 'wrong'
                                                : ''
                            } disabled={answerState !== ''}>
                                {answer}
                            </button>
                        </li>
                    ))}
                </ul>

            </div>
        </div>
    );
}