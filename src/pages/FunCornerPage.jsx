import { useState } from 'react';
import { FUN_QUOTES, FUN_MEMES, CAMPUS_FACTS, WEB_DEV_QUIZ } from '../data/campusData';
import Button from '../components/Button';

export default function FunCornerPage() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [factIdx, setFactIdx] = useState(0);
  const [memes, setMemes] = useState(FUN_MEMES);

  // Interactive Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuote = FUN_QUOTES[quoteIdx];
  const currentQuestion = WEB_DEV_QUIZ[quizIndex];

  const handleSelectOption = (optionIndex) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.answerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 >= WEB_DEV_QUIZ.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Fun Corner</h1>
          <p className="page-subtitle">
            Take a 2-minute break with daily quotes, relatable engineering memes, campus facts, and a Web Dev quiz.
          </p>
        </div>
      </div>

      <div className="grid-2">
        <article className="card stack-sm" style={{ backgroundColor: 'var(--color-surface-alt)' }}>
          <div className="row-between">
            <span className="badge badge-primary">Quote of the Day</span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % FUN_QUOTES.length)}
            >
              Next Quote
            </Button>
          </div>
          <blockquote style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '0.25rem' }}>
            “{currentQuote.text}”
          </blockquote>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            — {currentQuote.author}
          </p>
        </article>

        <article className="card stack-sm">
          <div className="row-between">
            <span className="badge badge-info">Interesting Campus Fact</span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setFactIdx((prev) => (prev + 1) % CAMPUS_FACTS.length)}
            >
              Another Fact
            </Button>
          </div>
          <p style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: '0.25rem' }}>
            {CAMPUS_FACTS[factIdx]}
          </p>
        </article>
      </div>

      <section>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>Meme of the Day</h2>
        <div className="grid-3">
          {memes.map((meme) => (
            <article key={meme.id} className="meme-card stack-sm">
              <div className="meme-caption">{meme.title}</div>
              <div className="meme-punchline">{meme.punchline}</div>
              <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setMemes((prev) =>
                      prev.map((m) => (m.id === meme.id ? { ...m, likes: m.likes + 1 } : m))
                    )
                  }
                >
                  😂 Relatable ({meme.likes})
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card stack-md">
        <div className="row-between">
          <div>
            <h2 style={{ fontSize: '1.2rem' }}>Quick Web Dev Syllabus Trivia</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
              Test your HTML, CSS, ES6+, and React knowledge for viva!
            </p>
          </div>
          <span className="badge badge-primary">
            Score: {score} / {WEB_DEV_QUIZ.length}
          </span>
        </div>

        {quizFinished ? (
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <h3>Quiz Complete! You scored {score} out of {WEB_DEV_QUIZ.length} 🎉</h3>
            <p style={{ color: 'var(--color-text-secondary)', margin: '0.5rem 0 1rem' }}>
              {score >= 4 ? 'Viva-ready! Great grasp of the Web Dev syllabus.' : 'Good effort—review the Study Hub notes and try again!'}
            </p>
            <Button onClick={handleRestartQuiz}>Play Again</Button>
          </div>
        ) : (
          <div className="stack-sm">
            <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>
              Q{quizIndex + 1}. {currentQuestion.question}
            </div>
            <div className="grid-2">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.answerIndex;
                let variant = 'secondary';
                if (selectedOption !== null) {
                  if (isCorrect) variant = 'primary';
                  else if (isSelected) variant = 'danger';
                }

                return (
                  <Button
                    key={opt}
                    variant={variant}
                    onClick={() => handleSelectOption(idx)}
                    style={{ justifyContent: 'flex-start', textAlign: 'left', whiteSpace: 'normal' }}
                  >
                    {opt}
                  </Button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="row-between" style={{ marginTop: '0.5rem' }}>
                <span style={{ fontWeight: 600 }}>
                  {selectedOption === currentQuestion.answerIndex ? 'Correct! ✓' : 'Not quite! Check the highlighted option.'}
                </span>
                <Button size="sm" onClick={handleNextQuestion}>
                  {quizIndex + 1 >= WEB_DEV_QUIZ.length ? 'Finish Quiz' : 'Next Question →'}
                </Button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
