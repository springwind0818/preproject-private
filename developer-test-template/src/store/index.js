import { create } from 'zustand';

const useAnswerStore = create((set) => ({
  answers: [],
  setAnswers: (answers) => set({ answers }),
  addAnswer: (answer) => set((state) => ({ answers: [...state.answers, answer] })),
  resetAnswers: () => set({ answers: [] }),
}));

export default useAnswerStore;
