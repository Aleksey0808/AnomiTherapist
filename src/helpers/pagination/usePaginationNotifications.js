import { useDispatch, useSelector } from "react-redux";
import { selectNotifications, selectPageNot, selectTotalNotifications } from "../../redux/expert/expertSelectors";
import { setPageNot } from "../../redux/expert/expertSlice";

export const usePaginationNotifacitions = () => {
  const page = useSelector(selectPageNot);
  const notifications = useSelector(selectNotifications);
  const total = useSelector(selectTotalNotifications);

  const dispatch = useDispatch();
  return () => {
    if (notifications.length === total) {
      dispatch(setPageNot(1));
      return;
    }
    dispatch(setPageNot(page + 1));
  };
};
