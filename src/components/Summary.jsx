import quizeComplete from '../assets/quiz-complete.png';
import QUESTIONS from '../questions.js';

export default function Summary({ userAnswer }) {

    const skippedAnswer = userAnswer.filter((answer) => answer === null);
    const correctAnswer = userAnswer.filter((answer, index) =>
        answer === QUESTIONS[index].answers[0]
    );
    const incorrectAnswer = userAnswer.filter(
        (answer, index) =>
            answer !== null &&
            answer !== QUESTIONS[index].answers[0]
    );

    const skippedPercentage = Math.round((skippedAnswer.length / userAnswer.length) * 100);
    const correctPercentage = Math.round((correctAnswer.length / userAnswer.length) * 100);
    const incorrectPercentage = Math.round((incorrectAnswer.length / userAnswer.length) * 100);
    return (
        <div id="summary">
            <img src={quizeComplete} alt="complete!" />
            <h2>Quiz completed!</h2>
            <div id="summary-stats">
                <p>
                    <span className="number">{skippedPercentage}%</span>
                    <span className="text">skipped</span>
                </p>

                <p>
                    <span className="number">{correctPercentage}%</span>
                    <span className="text">answered correctly</span>
                </p>

                <p>
                    <span className="number">{incorrectPercentage}%</span>
                    <span className="text">answered incorrectly</span>
                </p>
            </div>

            <ol>
                {userAnswer.map((answer, indx) => {

                    let cssClass = 'user-answer';
                    if (answer === null) {
                        cssClass += ' skipped';
                    } else if (answer === QUESTIONS[indx].answers[0]) {
                        cssClass += ' correct';
                    } else {
                        cssClass += ' wrong';
                    }

                    return (
                        <li key={answer}>
                            <h3>{indx + 1}</h3>
                            <p className="question">{QUESTIONS[indx].text}</p>
                            <p className={cssClass}>{answer ?? 'Skipped'}</p>
                        </li>
                    );
                })}

            </ol>
        </div>
    );
}