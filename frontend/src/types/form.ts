export type FieldType = "TEXT" | "LIST" | "RADIO";

export interface FormField {
  id: number;
  name: string;
  fieldType: FieldType;
  defaultValue?: string;
  required: boolean;
  minLength?: number;
  maxLength?: number;
  options?: string[];
}
