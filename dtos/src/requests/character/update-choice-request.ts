export interface UpdateChoiceRequest {
  id: string;
  section: string;
  type: string;
  value: string;
  level?: number | null;
}
