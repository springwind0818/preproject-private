import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuestionsQuery } from '../hooks/queries';
import useAnswerStore from '../store';

const TYPE_ORDER = ['frontend', 'backend', 'fullstack', 'data', 'mobile', 'devops', 'gamedev', 'ai'];

const PROGRESS_WIDTHS = ['w-0', 'w-1/5', 'w-2/5', 'w-3/5', 'w-4/5', 'w-full'];

function calculateResultType(answers) {
  const counts = {};
  answers.forEach((type) => {
    counts[type] = (counts[type] || 0) + 1;
  });
  const maxCount = Math.max(...Object.values(counts));
  const topTypes = TYPE_ORDER.filter((type) => counts[type] === maxCount);
  return topTypes[0];
}

const TOTAL_STEPS = 5;

export default function QuestionPage() {
  const navigate = useNavigate();
  const { answers, addAnswer } = useAnswerStore();
  const { data: questions, isLoading } = useQuestionsQuery();
  const [step, setStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([null, null]);

  if (isLoading || !questions) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-400 text-sm">질문을 불러오는 중...</p>
      </div>
    );
  }

  const stepQuestions = questions.slice(step * 2, step * 2 + 2);
  const allSelected = selectedAnswers.every((a) => a !== null);

  const handleSelect = (qIndex, type) => {
    setSelectedAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = type;
      return next;
    });
  };

  const handleNext = () => {
    selectedAnswers.forEach((type) => addAnswer(type));

    if (step === TOTAL_STEPS - 1) {
      const allAnswers = [...answers, ...selectedAnswers];
      const resultType = calculateResultType(allAnswers);
      navigate(`/result?type=${resultType}`);
    } else {
      setStep((s) => s + 1);
      setSelectedAnswers([null, null]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-16 pb-16 px-4">
      <div className="w-[448px] bg-white rounded-card shadow-card flex flex-col p-8">
        {/* 헤더 */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span className="font-semibold text-primary">
              {step + 1} / {TOTAL_STEPS}
            </span>
            <span>{step * 20}% 완료</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className={`bg-primary h-2 rounded-full transition-all duration-300 ${PROGRESS_WIDTHS[step]}`}
            />
          </div>
        </div>

        {/* 질문 목록 */}
        <div className="flex flex-col gap-7">
          {stepQuestions.map((q, qIndex) => (
            <div key={q.id}>
              <p className="text-sm font-bold text-gray-800 mb-3">
                Q{step * 2 + qIndex + 1}. {q.text}
              </p>
              <div className="flex flex-col gap-2">
                {q.options.map((option) => (
                  <button
                    key={option.type}
                    onClick={() => handleSelect(qIndex, option.type)}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl border text-sm transition-all ${
                      selectedAnswers[qIndex] === option.type
                        ? 'border-primary bg-secondary text-secondary-text font-semibold'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-primary/50 hover:bg-card'
                    }`}
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 다음 버튼 */}
        <button
          onClick={handleNext}
          disabled={!allSelected}
          className="mt-8 w-full bg-primary hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-2xl transition-colors text-sm"
        >
          {step === TOTAL_STEPS - 1 ? '결과 보기' : '다음'}
        </button>
      </div>
    </div>
  );
}
