import { useNavigate } from "react-router";
import hamster from "../assets/icon.webp";

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <img src={hamster} className="w-40 h-40 object-contain" alt="hamster" />
      <div className="text-2xl font-bold">나는 어떤 개발자일까??</div>
      <div>5개의 질문으로 알아보는 나의 개발자 성향</div>
      <button
        onClick={() => navigate("/question")}
        className="mt-4 px-8 py-3 bg-primary text-white font-bold rounded-2xl hover:bg-primary-hover transition-colors"
      >
        시작하기
      </button>
    </div>
  );
}
