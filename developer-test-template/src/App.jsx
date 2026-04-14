import { BrowserRouter, Routes, Route } from 'react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/query';
import ResultPage from './pages/ResultPage';
import './App.css';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* 메인 페이지 - 팀원 구현 예정 */}
          {/* <Route path="/" element={<HomePage />} /> */}
          {/* 퀴즈 페이지 - 팀원 구현 예정 */}
          {/* <Route path="/quiz" element={<QuizPage />} /> */}
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
