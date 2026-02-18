export const selectIsLogin = state => state.auth.persisted.isLogin;
export const selectExpert = state => state.auth.expert;
export const selectIsError = state => state.auth.isError;
export const selectToken = state => state.auth.persisted.token;
export const selectIsLoading = state => state.auth.isLoading;
