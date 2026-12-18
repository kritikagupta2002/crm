export const CONSULTATION_OPEN_EVENT = 'bgs:open-consultation';

export function openConsultationModal() {
  window.dispatchEvent(new CustomEvent(CONSULTATION_OPEN_EVENT));
}
