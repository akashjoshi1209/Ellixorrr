export interface FieldConfig {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'list' | 'image' | 'checkbox';
  listFields?: FieldConfig[];
}

export interface ContentSection {
  id: string;
  label: string;
  icon: string;
  endpoint: string;
  fields: FieldConfig[];
}