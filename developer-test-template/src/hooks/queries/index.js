import { useQuery } from '@tanstack/react-query';
import { getResult } from '../../api/services';

export const useResultQuery = (type) =>
  useQuery({
    queryKey: ['result', type],
    queryFn: () => getResult(type),
    enabled: !!type,
  });
