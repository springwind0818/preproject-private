import instance from '../instance';

export const getQuestions = () =>
  instance.get('/api/questions').then((res) => res.data);

export const getResult = (type) =>
  instance.get(`/api/results/${type}`).then((res) => res.data);
