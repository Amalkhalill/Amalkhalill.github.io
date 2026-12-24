import { useEffect, useRef, useState } from 'react';
import { FlaskConical } from 'lucide-react';

const MENU = ['Book an appointment', 'Lab timings', 'Fasting before a test', 'Get my report', 'Talk to a person'];
const TESTS = ['Blood test', 'X-ray', 'MRI', 'CT scan'];
const DAYS = ['Tomorrow morning', 'Tomorrow evening'];
const ANSWERS = {
  'Lab timings': 'Our lab is open from 9 AM to 8 PM.',
  'Fasting before a test': 'For fasting sugar and lipid profile, please fast for 8 to 12 hours. Water is fine.',
  'Get my report': 'You can collect your report from the lab, or ask support to share its status.',
  'Talk to a person': 'I have opened a support ticket. Someone from the lab will reply to you.',
};
const hello = [{ from: 'bot', text: 'Welcome to ABC Lab. How can I help you today?' }];

// A small version of the lab chatbot: guided choices, FAQ answers and a booking flow.
export default function ChatDemo() {
  const [log, setLog] = useState(hello);
  const [choices, setChoices] = useState(MENU);
  const [test, setTest] = useState('');
  const box = useRef(null);

  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [log]);

  const pick = (choice) => {
    let reply = ANSWERS[choice];
    let next = MENU;
    if (choice === 'Book an appointment') { reply = 'Which test do you need?'; next = TESTS; }
    if (TESTS.includes(choice)) { setTest(choice); reply = 'When would you like to come?'; next = DAYS; }
    if (DAYS.includes(choice)) reply = `Done. ${test}, ${choice.toLowerCase()}. Anything else?`;
    setLog((old) => [...old, { from: 'me', text: choice }, { from: 'bot', text: reply }]);
    setChoices(next);
  };

  return (
    <div className="demo chat-demo">
      <div className="demo-bar"><strong><FlaskConical size={18} aria-hidden="true" />ABC Lab assistant</strong></div>
      <div className="log" ref={box} role="log" aria-label="Conversation" tabIndex={0}>
        {log.map((line, i) => <p key={i} className={line.from}>{line.text}</p>)}
      </div>
      <div className="choices">
        {choices.map((choice) => <button key={choice} type="button" onClick={() => pick(choice)}>{choice}</button>)}
      </div>
      <p className="demo-note">Small demo made for this page with sample answers. Nothing is booked or sent.</p>
    </div>
  );
}
