import i18next from "i18next";
import { showToast } from "./toast/showToast";

export const Errors = (message: string) => {
  const messageErrors = () => {
    switch (message) {
      case "EMAIL_CONFLICT":
        return i18next.t("email_in_use");
      case "VERIFICATION_PASSED":
        return i18next.t("verification_already");
      case "INVALID_VERIFICATION_TOKEN":
        return i18next.t("wrong_token");
      case "BAD_LOGIN":
        return i18next.t("wrong_email_or_password");
      case "INVALID_GOOGLE_TOKEN":
        return i18next.t("google_verification_error");
      case "BAD_GOOGLE_LOGIN":
        return i18next.t("bad_google_login");
      case "FORBIDDEN":
        return i18next.t("denied_access");
      case "USER_NOT_FOUND":
        return i18next.t("user_not_found");
      case "EXPERT_NOT_FOUND":
        return i18next.t("expert_not_found")  
      case "SCHEDULE_NOT_FOUND":
        return i18next.t("schedule_not_found");
      case "TOO_MANY_REQUESTS":
        return i18next.t("too_many_requests");
      case "UNVERIFIED_EMAIL":
        return i18next.t("email_not_verified");
      case "CONSULTATION_NOT_FOUND":
        return i18next.t("consultation_not_found");
      case "UNAVAILABLE_CONSULTATION":
        return i18next.t("consultation_not_avalable");
      case "CONSULTATION_PASSED":
        return i18next.t("consultation_passed");
      case "CONSULTATION_NOT_PASSED":
        return i18next.t("consultation_not_passed");
      case "CONSULTATION_FAILED":
        return i18next.t("consultation_failed");
      case "CONSULTATION_CANCELED":
        return i18next.t("consultation_canceled");
      case "CONSULTATION_FINISHED":
        return i18next.t("consultation_finished");
      case "CONSULTATION_FAILED":
        return i18next.t("consultation_failed");
      case "CONSULTATION_NOT_APPROVED":
        return i18next.t("not_approved");
      case "CONSULTATION_RESCHEDULE_LIMIT":
        return i18next.t("reschedule_limit");
      case "CONSULTATION_EDIT_LIMIT":
        return i18next.t("edit_limit");
      case "INVALID_STATUS":
        return i18next.t("invalid_status");
      case "CONSULTATION_EDIT_LIMIT":
        return i18next.t("edit_limit");
      case "UNAUTHORIZED":
        return i18next.t("not_authorized");
      case "TOKEN_EXPIRED":
        return i18next.t("token_expired");
        case "SCHEDULE_ALREADY_EXISTS":
          return i18next.t("schedule_exists");  
      case "BANNED":
        return i18next.t("banned");
        case "DEACTIVATED":
          return i18next.t("deactivated");  
      case "MISSING_FIELDS":
        return i18next.t("missing_fields");
      case "UPLOAD_ERROR":
        return i18next.t("upload_error");
      case "DOWNLOAD_ERROR":
        return i18next.t("download_error");
      case "INVALID_FILE_FORMAT":
        return i18next.t("invalid_format");
      case "FILE_SIZE_EXCEEDED":
        return i18next.t("file_size");
      case "ALREADY_COMPLINED":
        return i18next.t("already_complined");
      case "ALREADY_RATED":
        return i18next.t("already_reated");
      default:
        return i18next.t("unknown_error");
    }
  };
  showToast("err", i18next.t("common_error"), messageErrors());
};
