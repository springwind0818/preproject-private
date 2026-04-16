import { useNavigate } from "react-router";
import hamster from "../assets/icon.webp";

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100">
      <div
        className="bg-white rounded-2xl flex flex-col items-center justify-center gap-4 p-8
          shadow-[0_8px_40px_0_rgba(236,72,153,0.15)]
          hover:shadow-[0_16px_60px_0_rgba(236,72,153,0.30)]
          transition-shadow duration-500"
        style={{ width: "326.02px", height: "524px" }}
      >
        <img src={hamster} className="w-36 h-36 object-contain" alt="hamster" />
        <div className="text-2xl font-bold text-center">나는 어떤 개발자일까?</div>
        <div className="text-base text-gray-500">햄스터 개발자 유형 테스트</div>
        <div className="bg-pink-100 w-full py-3 text-center flex flex-col justify-center rounded-2xl text-sm">
          <span>✨ 5개의 질문으로 알아보는</span>
          <span>나의 개발자 성향</span>
        </div>
        <button
          onClick={() => navigate("/question")}
          className="w-full py-3 bg-pink-300 text-black font-bold rounded-4xl hover:bg-primary-hover transition-colors"
        >
          시작하기
        </button>
        <div className="text-xs text-gray-400">made with ❤️ Ozcoding</div>
      </div>
    </div>
  );
}
