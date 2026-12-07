import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AI_QA_KNOWLEDGE } from '../data/campusData';
import Button from '../components/Button';

const SUGGESTED_QUESTIONS = [
  'Where is the library?',
  'How do I calculate CGPA?',
  'How do I calculate attendance?',
  'Where can I find notes?',
  'How should I prepare for exams?',
  'Where can I find upcoming events?',
];

function findPredefinedReply(question) {
  const lower = question.toLowerCase();
  const match = AI_QA_KNOWLEDGE.find((entry) =>
    entry.keywords.some((keyword) => lower.includes(keyword))
  );

  if (match) {
    return { text: match.answer, link: match.link };
  }

  return {
    text: 'I am a predefined JavaScript campus helper! Try asking about the library, CGPA calculation, 75% attendance, exam prep, study materials, budget, food, transport, or emergency contacts.',
    link: { label: 'Explore Study Hub', to: '/app/study-hub' },
  };
}

export default function AiAssistantPage() {
  const [messages, setMessages] = useState([
    {
      id: 'msg-init',
      sender: 'bot',
      text: 'Hi! I am your Campus Study Assistant. Ask me any common question about attendance, CGPA, library, exams, or campus facilities.',
      link: null,
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendQuestion = (questionText) => {
    const clean = questionText.trim();
    if (!clean) return;

    const userMessage = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    const reply = findPredefinedReply(clean);
    const botMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      link: reply.link,
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput('');
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Study Assistant</h1>
          <p className="page-subtitle">
            Rule-based JavaScript Q&A chatbot built strictly with syllabus React state and keyword matching.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            setMessages([
              {
                id: 'msg-reset',
                sender: 'bot',
                text: 'Chat cleared! Ask me about the library, CGPA, attendance, exams, or study materials.',
                link: null,
              },
            ])
          }
        >
          Clear Chat
        </Button>
      </div>

      <div className="alert alert-info">
        <span>
          <strong>Note:</strong> This assistant uses simple JavaScript predefined keyword responses (no external LLM or backend API).
        </span>
      </div>

      <div className="row-wrap">
        {SUGGESTED_QUESTIONS.map((q) => (
          <Button key={q} size="sm" variant="secondary" onClick={() => sendQuestion(q)}>
            {q}
          </Button>
        ))}
      </div>

      <section className="chat-window" aria-label="Study assistant chat">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
              <p>{msg.text}</p>
              {msg.link && (
                <div style={{ marginTop: '0.5rem' }}>
                  <Link to={msg.link.to}>
                    <Button size="sm" variant="outline">
                      {msg.link.label} →
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          className="chat-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
        >
          <input
            type="text"
            className="form-control"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question (e.g. How do I calculate CGPA?)"
            aria-label="Ask study assistant"
          />
          <Button type="submit">Send</Button>
        </form>
      </section>
    </div>
  );
}
