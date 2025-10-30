export interface Field {
  id: string;
  label: string;
  type: "text" | "number" | "date" | "dropdown";
  options?: string[];
}

export interface Form {
  id: string;
  formName: string;
  fields: Field[];
}