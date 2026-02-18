export interface ConsultationDetails {
  value: boolean;
  reason?: string | null;
  counter?: number;
  rescheduledBy?: string | null;
  changedAt?: string;
  status?: string | null;
  cancelledBy?: string | null;
  failedBy?: string | null;
}
