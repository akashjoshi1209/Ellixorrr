'use client';

import { FieldConfig, ContentSection } from './AdminTypes';

type FieldValue = Record<string, unknown>;
type FieldValues = FieldValue[];
type OnChange = (v: FieldValues) => void;
type SubFieldConfig = FieldConfig;

function renderSubField(item: FieldValue, index: number, subField: SubFieldConfig, items: FieldValues, onChange: OnChange) {
  if (subField.type === 'text') {
    return (
      <div key={subField.key}>
        <label className="block text-xs font-medium text-[#8c8c8c] mb-1">{subField.label}</label>
        <input type="text" value={(item[subField.key] as string) || ''} onChange={(e) => { const newItems = [...items]; newItems[index] = { ...newItems[index], [subField.key]: e.target.value }; onChange(newItems); }} className="w-full px-2 py-1 bg-[#060b0c] border border-[#8c8c8c] rounded text-[#dfdfdf] text-sm focus:outline-none focus:border-[#c93534]" />
      </div>
    );
  }
  if (subField.type === 'checkbox') {
    return (
      <label key={subField.key} className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={(item[subField.key] as boolean) || false} onChange={(e) => { const newItems = [...items]; newItems[index] = { ...newItems[index], [subField.key]: e.target.checked }; onChange(newItems); }} className="accent-[#c93534]" />
        <span className="text-[#dfdfdf]">{subField.label}</span>
      </label>
    );
  }
  return null;
}

export function TextField({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[#dfdfdf] mb-1">{label}</label>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2 bg-[#060b0c] border border-[#8c8c8c] rounded text-[#dfdfdf] focus:outline-none focus:border-[#c93534]" />
    </div>
  );
}

export function TextareaField({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[#dfdfdf] mb-1">{label}</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} className="w-full px-3 py-2 bg-[#060b0c] border border-[#8c8c8c] rounded text-[#dfdfdf] focus:outline-none focus:border-[#c93534]" />
    </div>
  );
}

export function CheckboxField({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="accent-[#c93534]" />
      <span className="text-[#dfdfdf]">{label}</span>
    </label>
  );
}

export function ListField({ value, onChange, label, listFields }: { value: FieldValues; onChange: OnChange; label: string; listFields: FieldConfig[] }) {
  const items = value || [];
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-[#dfdfdf]">{label}</label>
        <button onClick={() => { const newItem = listFields.reduce((acc, f) => { if (f.type === 'list') { acc[f.key] = []; } else { acc[f.key] = f.type === 'checkbox' ? false : ''; } return acc; }, {} as FieldValue); onChange([...items, newItem]); }} className="text-sm text-[#c93534] hover:text-[#dfdfdf]">+ Add Item</button>
      </div>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="border border-[#8c8c8c] rounded p-3 bg-[#060b0c]/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#8c8c8c]">Item {index + 1}</span>
              <button onClick={() => { const newItems = items.filter((_, i) => i !== index); onChange(newItems); }} className="text-xs text-[#c93534] hover:text-[#dfdfdf]">Remove</button>
            </div>
            <div className="space-y-2">
              {listFields.map((subField) => renderSubField(item, index, subField, items, onChange))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FieldRenderer({ field, value, onChange }: { field: FieldConfig; value: unknown; onChange: (v: unknown) => void }) {
  switch (field.type) {
    case 'text': return <TextField value={(value as string) || ''} onChange={onChange} label={field.label} />;
    case 'textarea': return <TextareaField value={(value as string) || ''} onChange={onChange} label={field.label} />;
    case 'checkbox': return <CheckboxField value={(value as boolean) || false} onChange={onChange} label={field.label} />;
    case 'list': return <ListField value={(value as FieldValues) || []} onChange={onChange} label={field.label} listFields={field.listFields || []} />;
    default: return <div className="text-[#8c8c8c] text-sm">Unsupported field type: {field.type}</div>;
  }
}

export function getNestedValue(obj: unknown, path: string): unknown {
  return path.split('.').reduce((o: unknown, k: string) => (o as Record<string, unknown>)?.[k], obj);
}

export function setNestedValue(obj: unknown, path: string, value: unknown): unknown {
  const newObj = JSON.parse(JSON.stringify(obj)) as Record<string, unknown>;
  const keys = path.split('.');
  const lastKey = keys.pop()!;
  const target = keys.reduce((o: Record<string, unknown>, k: string) => { if (!o[k]) o[k] = {}; return o[k] as Record<string, unknown>; }, newObj);
  target[lastKey] = value;
  return newObj;
}

export const sections = [
  {
    id: 'footer',
    label: 'Footer',
    icon: '🦶',
    endpoint: '/api/content/footer',
    fields: [
      { key: 'copyright', label: 'Copyright Text', type: 'text' as const },
      {
        key: 'columns.resources',
        label: 'Resources Column',
        type: 'list' as const,
        listFields: [
          { key: 'title', label: 'Column Title', type: 'text' as const },
          { key: 'links', label: 'Links', type: 'list' as const, listFields: [
            { key: 'label', label: 'Link Label', type: 'text' as const },
            { key: 'href', label: 'Link URL', type: 'text' as const },
          ]},
        ],
      },
      {
        key: 'columns.company',
        label: 'Company Column',
        type: 'list' as const,
        listFields: [
          { key: 'title', label: 'Column Title', type: 'text' as const },
          { key: 'links', label: 'Links', type: 'list' as const, listFields: [
            { key: 'label', label: 'Link Label', type: 'text' as const },
            { key: 'href', label: 'Link URL', type: 'text' as const },
          ]},
        ],
      },
      {
        key: 'columns.connect',
        label: 'Connect Column',
        type: 'list' as const,
        listFields: [
          { key: 'title', label: 'Column Title', type: 'text' as const },
          { key: 'links', label: 'Links', type: 'list' as const, listFields: [
            { key: 'label', label: 'Link Label', type: 'text' as const },
            { key: 'href', label: 'Link URL', type: 'text' as const },
            { key: 'external', label: 'External Link', type: 'checkbox' as const },
          ]},
        ],
      },
    ],
  },
  {
    id: 'hero',
    label: 'Hero Section',
    icon: '🦸',
    endpoint: '/api/content/hero',
    fields: [
      { key: 'eyebrow', label: 'Eyebrow Text', type: 'text' as const },
      { key: 'headlinePart1', label: 'Headline Part 1', type: 'text' as const },
      { key: 'headlinePart2', label: 'Headline Part 2', type: 'text' as const },
      { key: 'description', label: 'Description', type: 'textarea' as const },
      { key: 'ctaPrimaryLabel', label: 'Primary CTA Label', type: 'text' as const },
      { key: 'ctaPrimaryHref', label: 'Primary CTA URL', type: 'text' as const },
      { key: 'ctaSecondaryLabel', label: 'Secondary CTA Label', type: 'text' as const },
      { key: 'ctaSecondaryHref', label: 'Secondary CTA URL', type: 'text' as const },
    ],
  },
  {
    id: 'navigation',
    label: 'Navigation',
    icon: '🧭',
    endpoint: '/api/content/navigation',
    fields: [
      {
        key: 'items',
        label: 'Navigation Items',
        type: 'list' as const,
        listFields: [
          { key: 'label', label: 'Label', type: 'text' as const },
          { key: 'href', label: 'URL', type: 'text' as const },
        ],
      },
      {
        key: 'cta',
        label: 'CTA Button',
        type: 'list' as const,
        listFields: [
          { key: 'label', label: 'Label', type: 'text' as const },
          { key: 'href', label: 'URL', type: 'text' as const },
        ],
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    icon: '⚙️',
    endpoint: '/api/content/services',
    fields: [
      {
        key: 'items',
        label: 'Services',
        type: 'list' as const,
        listFields: [
          { key: 'number', label: 'Number', type: 'text' as const },
          { key: 'icon', label: 'Icon Name', type: 'text' as const },
          { key: 'title', label: 'Title', type: 'text' as const },
          { key: 'category', label: 'Category', type: 'text' as const },
          { key: 'description', label: 'Description', type: 'textarea' as const },
        ],
      },
    ],
  },
] as const as ContentSection[];