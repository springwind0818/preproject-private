import { useNavigate } from 'react-router-dom';
import useAnswerStore from '../store';
import iconImg from '../assets/Icon.webp';

export default function HomePage() {
  const navigate = useNavigate();
  const { resetAnswers } = useAnswerStore();

  const handleStart = () => {
    resetAnswers();
    navigate('/question');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="w-[448px] bg-white rounded-card shadow-card flex flex-col items-center py-12 px-8 text-center">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
          OZ Developer Test
        </p>
        <h1 className="text-4xl font-extrabold text-primary leading-tight mb-4">
          나는 어떤<br />개발자일까?
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-8">
          10가지 질문에 답하고<br />나의 개발자 유형을 알아보세요!
        </p>

        <img
          src={iconImg}
          alt="개발자 테스트 아이콘"
          className="w-36 h-36 object-contain mb-8 drop-shadow-lg"
        />

        <button
          onClick={handleStart}
          className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3.5 rounded-2xl transition-colors text-sm"
        >
          테스트 시작하기
        </button>
        <p className="mt-4 text-xs text-gray-300">약 2분 소요 · 10문항</p>
      </div>
    </div>
  );
}
