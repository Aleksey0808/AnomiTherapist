import Cancel from "../../assets/icons/Cancel";
import Reschedule from "../../assets/icons/Reschedule";
import Successful from "../../assets/icons/Successful";
import System from "../../assets/icons/System";
import Payment from "../../assets/icons/Payment";
import Account from "../../assets/icons/Account";
import Clock from "../../assets/icons/Clock";
import CheckMark from "../../assets/icons/CheckMark";
import { useTranslation } from "react-i18next";

export const time = (date) => {
	const { t } = useTranslation();
	switch (date) {
		case "01":
			return t("january");
		case "02":
			return t("february");
		case "03":
			return t("march");
		case "04":
			return t("april");
		case "05":
			return t("may");
		case "06":
			return t("june");
		case "07":
			return t("july");
		case "08":
			return t("august");
		case "09":
			return t("september");
		case "10":
			return t("october");
		case "11":
			return t("november");
		case "12":
			return t("december");

		default:
			break;
	}
};

export const icons = (date) => {
	switch (date) {
		case "RESCHEDULE":
		case "CONSULTAION_NEED_APPROVAL":
		case "RESCHEDULE_NEED_APPROVAL":	
			return <Clock />;
		case "CONSULTATION_CREATED":
		case "CONSULTATION_NEW":	
		case "SCHEDULE_UPDATED":
		case "CONSULTATION_NEW":
		case "RESCHEDULE_APPROVED":
			return <Successful />;
		case "SYSTEM":
			return <System />;
		case "PAYMENT_ADDED":
			return <Payment />;
		case "ACCOUNT_CREATED":
		case "ACCOUNT_UPDATED":
		case "AVATAR_ADDED":
		case "AVATAR_UPDATED":
		case "DOCUMENTS_ADDED":
		case "DOCUMENTS_REMOVED":
		case "REVIEW_RECEIVED":				
			return <Account />;
		case "CONSULTAION_APPROVED":
		case "CONSULTAION_FINISH":
		case "PASSWORD_SET":
		case "PASSWORD_UPDATED":
		case "RESCHEDULE_APPROVED":		
		case "REVIEW_ADDED":	
		case "REVIEW_APPROVED":
			return <CheckMark />;
		case "CONSULTAION_CANCELLED_USER":
		case "CONSULTAION_CANCELLED_EXPERT":
		case "CONSULTAION_CANCELLED_ADMIN":	
		case "CONSULTAION_FAILED_EXPERT":
		case "CONSULTAION_FAILED_USER":
		case "CONSULTAION_FAILED_TECHNICAL":		
		case "CONSULTAION_REJECTED":
		case "CONSULTAION_REJECTED_DATE":
		case "CONSULTAION_REJECTED_SPECIALIZATION":			
		case "ACCOUNT_DEACTIVATED":
		case "RESCHEDULE_REJECTED":	
		case "REVIEW_REJECTED":
			return <Cancel />;

		default: <System />;
		break
			
	}
};

export const getCodeMessage = (code) => {
	const { t } = useTranslation();
	let message;

	switch (code) {
		case "ACCOUNT_CREATED":
			message = t("new_account_created");
			break;
		case "ACCOUNT_UPDATED":
			message = t("existed_accounted_personal_info_updated");
			break;
		case "ACCOUNT_ACTIVATED":
			message = t("account_activated");
			break;
		case "ACCOUNT_DEACTIVATED":
				message = t("account_deactivated");
				break;	
		case "AVATAR_ADDED":
			message = t("new_avatar_added");
			break;
		case "AVATAR_UPDATED":
			message = t("avatar_updated");
			break;
		case "DOCUMENTS_ADDED":	
			message = t("documents_added");
			break;
		case "DOCUMENTS_REMOVED":	
			message = t("removed");
			break;	
		case "PASSWORD_SET":
			message = t("password_has_been_set");
			break;
		case "PASSWORD_UPDATED":
			message = t("password_updated");
			break;
		case "PAYMENT_ADDED":
			message = t("user_added_new_payment_method");
			break;
		case "PAYMENT_REMOVED":
			message = t("user_deleted_payment_method");
			break;
		case "CONSULTAION_APPROVED":
			message = t("consultation_approved_by_expert");
			break;
		case "CONSULTAION_NEED_APPROVAL":
			message = t("consultation_need_approval");
			break;	
		case "CONSULTAION_CANCELLED_USER":
			message = t("consultation_cancelled_by_user");
			break;
		case "CONSULTAION_REJECTED":
			message = t("consultation_rejected_by_expert_with_no_reason");
			break;
		case "CONSULTAION_REJECTED_DATE":
			message = t(
				"consultation_rejected_by_expert_no_date_or_time_reason",
			);
			break;
		case "CONSULTAION_REJECTED_SPECIALIZATION":
			message = t(
				"consultation_rejected_by_expert_with_specialization_reason",
			);
			break;
		case "CONSULTAION_CANCELLED_USER":
			message = t("consultation_cancelled_by_user");
			break;
		case "CONSULTAION_CANCELLED_EXPERT":
			message = t("consultation_cancelled_by_expert");
			break;
		case "CONSULTAION_CANCELLED_ADMIN":
			message = t("consultation_cancelled_by_admin");
			break;
		case "CONSULTAION_FAILED_USER":
			message = t(
				"consultation_failed_user_wasnt_present_on_consultation",
			);
			break;
		case "CONSULTAION_FAILED_EXPERT":
			message = t(
				"consultaion_failed_expert_wasnt_present_on_consultation",
			);
			break;
		case "CONSULTAION_FAILED_TECHNICAL":
			message = t("consultation_failed_technical_problems");
			break;
		case "CONSULTAION_FINISH":
			message = t("consultation_finish_please_add_review");
			break;
		case "RESCHEDULE":
			message = t("user_request_for_consultaions_recheduling");
			break;
		case "RESCHEDULE_NEED_APPROVAL":
			message = t("rescheduling_approvement");
			break;	
		case "RESCHEDULE_APPROVED":
			message = t("request_for_consultations_rescheduling_approved");
			break;
		case "RESCHEDULE_REJECTED":
			message = t("request_for_consultations_rescheduling_rejected");
			break;
		case "REVIEW_ADDED":
			message = t("user_added_new_review_to_expert");
			break;
		case "REVIEW_APPROVED":
			message = t("admin_approved_review");
			break;
		case "REVIEW_REJECTED":
			message = t("admin_rejected_review");
			break;
		case "CONSULTATION_CREATED":
			message = t("new_consultation_created");
			break;
			case "SCHEDULE_UPDATED":
			message = t("schedule_update");
			break;
			case "CONSULTATION_NEW":
			message = t("consultation_new");
			break;
		default:
			message = t("unknown_code");
			break;
	}
	
	return message;
};
