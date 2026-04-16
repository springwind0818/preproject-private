import { http, HttpResponse } from 'msw';
import questions from '../data/questions.json';
import results from '../data/results.json';

export const handlers = [
  http.get('http://localhost:3000/api/questions', () => {
    return HttpResponse.json(questions);
  }),

  http.get('http://localhost:3000/api/results/:type', ({ params }) => {
    const { type } = params;
    const result = results[type];

    if (!result) {
      return HttpResponse.json({ error: '해당 개발자 타입을 찾을 수 없습니다.' }, { status: 404 });
    }

    return HttpResponse.json(result);
  }),
];
