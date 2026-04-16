import { useQuery } from '@tanstack/react-query';
import { getQuestions, getResult } from '../../api/services';

export const useQuestionsQuery = () =>
  useQuery({
    queryKey: ['questions'],
    queryFn: getQuestions,
  });

export const useResultQuery = (type) =>
  useQuery({
    queryKey: ['result', type],
    queryFn: () => getResult(type),
    enabled: !!type,
  });
