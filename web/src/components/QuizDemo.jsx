import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

const questions = [
  ['Which data structure works on a first in, first out basis?', ['Stack', 'Queue', 'Tree', 'Graph'], 1],
  ['What is the time complexity of binary search?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1],
  ['Which structure stores key and value pairs?', ['Array', 'Linked list', 'Hash table', 'Heap'], 2],
];
const LIMIT = 60;

// A small version of the EduLMS quiz: the clock starts with the first answer,
// the quiz submits itself at zero, and marking is automatic.
export default function QuizDemo() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [endsAt, setEndsAt] = useState(null);
  const [left, setLeft] = useState(LIMIT);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!endsAt || done) return undefined;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(seconds);
      if (seconds === 0) setDone(true);
    }, 250);
    return () => clearInterval(timer);
  }, [endsAt, done]);

  const choose = (option) => {
    if (!endsAt) setEndsAt(Date.now() + LIMIT * 1000);
    setAnswers((old) => Object.assign([...old], { [step]: option }));
  };
  const next = () => (step < questions.length - 1 ? setStep(step + 1) : setDone(true));
  const restart = () => { setStep(0); setAnswers([]); setEndsAt(null); setLeft(LIMIT); setDone(false); };

  const score = questions.filter((q, i) => answers[i] === q[2]).length;
  const [text, options] = questions[step];

  return (
    <div className="demo quiz">
      <div className="demo-bar">
        <strong>Data Structures Quiz</strong>
        <span className={left <= 10 ? 'clock low' : 'clock'}><Clock size={16} aria-hidden="true" />{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
      </div>
      {done ? (
        <div className="demo-body" role="status">
          <p className="score"><b>{score}</b> of {questions.length} correct</p>
          <ul className="review">
            {questions.map(([q, opts, right], i) => (
              <li key={q} className={answers[i] === right ? 'ok' : 'no'}>
                {q}<span>{answers[i] === right ? `Correct: ${opts[right]}` : `Answer: ${opts[right]}`}</span>
              </li>
            ))}
          </ul>
          <button className="btn main" type="button" onClick={restart}>Take it again</button>
        </div>
      ) : (
        <div className="demo-body">
          <fieldset>
            <legend><small>Question {step + 1} of {questions.length}</small>{text}</legend>
            {options.map((option, i) => (
              <label key={option} className={answers[step] === i ? 'pick on' : 'pick'}>
                <input type="radio" name={`quiz-${step}`} checked={answers[step] === i} onChange={() => choose(i)} />{option}
              </label>
            ))}
          </fieldset>
          <button className="btn main" type="button" onClick={next} disabled={answers[step] === undefined}>
            {step < questions.length - 1 ? 'Next question' : 'Submit quiz'}
          </button>
        </div>
      )}
      <p className="demo-note">Small demo made for this page. The clock starts with your first answer.</p>
    </div>
  );
}
