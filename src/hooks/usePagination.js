import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

export const usePagination = () => {
  const dispatch = useDispatch();

  const pagination = useCallback((page, consultationList, total, setPageAction) => {
    if (consultationList.length < total) {
      dispatch(setPageAction(page + 1));
    }
  }, [dispatch]);

  return { pagination };
};
