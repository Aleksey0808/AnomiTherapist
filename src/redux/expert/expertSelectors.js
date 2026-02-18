export const selectConsultations = state => state.expert.consultations;
export const selectTotalConsultations = state => state.expert.totalConsultations;
export const selectPageConsultations = state => state.expert.page;

export const selectCompletedConsultations = state => state.expert.consultationsCompleted;
export const selectTotalCompletedConsultations = state => state.expert.totalConsultationsCompleted;
export const selectPageCompletedConsultations = state => state.expert.pageCompleted;

export const selectCanceledConsultations = state => state.expert.consultationsCanceled;
export const selectTotalCanceledConsultations = state => state.expert.totalConsultationsCanceled;
export const selectPageCanceledConsultations = state => state.expert.pageCanceled;
export const selectCanceled = state => state.expert.consultationCanceled;

export const selectIsError = state => state.expert.isError;

export const selectNotifications = state => state.expert.notifications;
export const selectTotalNotifications = state => state.expert.totalNotifications;
export const selectNotificationsIsLoading = state => state.expert.isLoading;
export const selectNotificationsLoadOnPage = state => state.expert.loadOnPage;
export const selectPageNot = state => state.expert.pageNot;

