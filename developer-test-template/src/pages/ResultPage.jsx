import { useMemo } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';
import useAnswerStore from '../store';
import { useResultQuery } from '../hooks/queries';
import frontendImg from '../assets/frontend.webp';
import backendImg from '../assets/backend.webp';
import fullstackImg from '../assets/fullstack.webp';
import dataImg from '../assets/data.webp';
import mobileImg from '../assets/mobile.webp';
import devopsImg from '../assets/devops.webp';
import gamedevImg from '../assets/gamedev.webp';
import aiImg from '../assets/ai.webp';

const TYPE_ORDER = ['frontend', 'backend', 'fullstack', 'data', 'mobile', 'devops', 'gamedev', 'ai'];

const ANIMAL_IMAGES = {
  frontend: frontendImg,
  backend: backendImg,
  fullstack: fullstackImg,
  data: dataImg,
  mobile: mobileImg,
  devops: devopsImg,
  gamedev: gamedevImg,
  ai: aiImg,
};

function calculateResultType(answers) {
  if (!answers || answers.length === 0) return null;

  const counts = {};
  answers.forEach((type) => {
    counts[type] = (counts[type] || 0) + 1;
  });

  const maxCount = Math.max(...Object.values(counts));
  const topTypes = TYPE_ORDER.filter((type) => counts[type] === maxCount);

  return topTypes[0];
}

export default function ResultPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const typeFromUrl = searchParams.get('type');

  const { answers, resetAnswers } = useAnswerStore();
  const calculatedType = useMemo(() => calculateResultType(answers), [answers]);
  const resultType = typeFromUrl || calculatedType;

  const { data: result, isLoading, isError } = useResultQuery(resultType);

  if (!resultType) {
    return <Navigate to="/" replace />;
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/result?type=${resultType}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: '나의 개발자 유형 결과',
          text: `나는 ${result?.name}! 나의 개발자 유형을 확인해보세요.`,
          url: shareUrl,
        });
      } catch (e) {
        if (e.name !== 'AbortError') {
          await navigator.clipboard.writeText(shareUrl);
          alert('링크가 복사되었습니다!');
        }
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      alert('링크가 복사되었습니다!');
    }
  };

  const handleRetry = () => {
    resetAnswers();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-400 text-sm">결과를 불러오는 중...</p>
      </div>
    );
  }

  if (isError || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-400 text-sm">결과를 불러오지 못했습니다.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-[136.25px] pb-16 px-4">
      {/* 결과 카드 */}
      <div className="w-[448px] min-h-[947.5px] bg-white rounded-card shadow-card flex flex-col items-center py-10 px-8">

        {/* 헤더 */}
        <header className="w-full text-center mb-2">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">
            당신의 개발자 유형
          </p>
          <h1 className="text-4xl font-extrabold text-primary leading-tight">
            {result.name}
          </h1>
        </header>

        {/* 3D 동물 캐릭터 */}
        <div className="my-6">
          <img
            src={ANIMAL_IMAGES[resultType]}
            alt={result.name}
            className="w-52 h-52 object-contain drop-shadow-2xl"
          />
        </div>

        {/* 타입 설명 제목 */}
        <h2 className="text-lg font-semibold text-gray-800 text-center mb-3">
          {result.title}
        </h2>

        {/* 상세 설명 */}
        <p className="text-gray-500 text-center text-sm leading-relaxed mb-7">
          {result.description}
        </p>

        {/* 해시태그 리스트 */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {result.hashtags.map((tag) => (
            <span
              key={tag}
              className="bg-badge text-badge-text text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 특징 리스트 */}
        <div className="w-full mb-9">
          <h3 className="text-base font-bold text-gray-700 text-center mb-4">나의 특징</h3>
          <ul className="flex flex-col gap-3">
            {result.characteristics.map((char, index) => (
              <li
                key={index}
                className="bg-card rounded-2xl px-5 py-3.5 text-gray-700 text-sm flex items-start gap-2"
              >
                <span className="text-primary font-bold mt-0.5">✓</span>
                <span>{char}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 버튼 */}
        <div className="flex flex-col w-full gap-3 mb-8">
          <button
            onClick={handleShare}
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3.5 rounded-2xl transition-colors text-sm"
          >
            결과 공유하기
          </button>
          <button
            onClick={handleRetry}
            className="w-full bg-secondary hover:bg-secondary/70 text-secondary-text font-bold py-3.5 rounded-2xl transition-colors text-sm border border-primary/20"
          >
            다시 테스트하기
          </button>
        </div>

        {/* 크레딧 */}
        <footer className="mt-auto text-xs text-gray-300 text-center space-y-1">
          <p>© 2024 OZ Developer Test</p>
          <p>Made with 💙 by Team 4</p>
        </footer>

      </div>
    </div>
  );
}
