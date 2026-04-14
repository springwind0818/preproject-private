import instance from '../instance';

export const getResult = (type) =>
  instance.get(`/api/results/${type}`).then((res) => res.data);
