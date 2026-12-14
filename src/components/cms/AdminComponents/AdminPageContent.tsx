'use client';

import { useState, useEffect } from 'react';
import { 
  sections, 
  getNestedValue, 
  FieldRenderer 
} from './AdminFields';

type FieldValue = Record<string, unknown>;

export function AdminPageContent() {
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [content, setContent] = useState<FieldValue>({});
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedSectionId) return;
    
    const fetchContent = async () => {
      try {
        const section = sections.find(s => s.id === selectedSectionId);
        if (!section) return;
        
        const res = await fetch(section.endpoint);
        if (res.ok) {
          const data = await res.json();
          setContent(data as FieldValue);
        }
      } catch {
        // Error handling could be added here
      }
    };
    fetchContent();
  }, [selectedSectionId]);

  const handleSave = async (sectionId: string) => {
    setSaving(sectionId);
    
    try {
      const res = await fetch(`/api/content/${sectionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      
      if (res.ok) {
        // Success - could add toast notification here
      }
    } catch {
      // Error handling could be added here
    } finally {
      setSaving(null);
    }
  };

  const handleFieldChange = (fieldKey: string, value: unknown) => {
    setContent(prev => {
      const newObj = JSON.parse(JSON.stringify(prev));
      const keys = fieldKey.split('.');
      const lastKey = keys.pop()!;
      const target = keys.reduce((o, k) => {
        if (!o[k]) o[k] = {};
        return o[k];
      }, newObj);
      target[lastKey] = value;
      return newObj;
    });
  };

  return (
    <div className="min-h-screen bg-[#060b0c] text-[#dfdfdf] font-['Space_Grotesk_Variable']">
      <header className="border-b border-[#8c8c8c]/20 bg-[#060b0c]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[#f1f0eb]">ELLIXORRR Admin</h1>
          <a
            href="/en"
            target="_blank"
            className="text-sm text-[#8c8c8c] hover:text-[#c93534] transition-colors"
          >
            View Site →
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-24">
            <div className="bg-[#060b0c] border border-[#8c8c8c]/20 rounded-lg p-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8c8c8c] mb-4">Content Sections</h2>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      setSelectedSectionId(section.id);
                    }}
                    className={`w-full text-left px-4 py-3 rounded transition-colors ${
                      selectedSectionId === section.id
                        ? 'bg-[#c93534]/20 border border-[#c93534] text-[#f1f0eb]'
                        : 'text-[#8c8c8c] hover:bg-[#8c8c8c]/10 hover:text-[#dfdfdf]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{section.icon}</span>
                      <span className="font-medium">{section.label}</span>
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <div className="min-h-[600px]">
            {selectedSectionId ? (
              <div className="bg-[#060b0c] border border-[#8c8c8c]/20 rounded-lg overflow-hidden">
                <div className="border-b border-[#8c8c8c]/20 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{sections.find(s => s.id === selectedSectionId)?.icon}</span>
                    <h2 className="text-xl font-bold text-[#f1f0eb]">{sections.find(s => s.id === selectedSectionId)?.label}</h2>
                  </div>
                  <button
                    onClick={() => handleSave(selectedSectionId!)}
                    disabled={saving === selectedSectionId}
                    className="px-4 py-2 bg-[#c93534] text-[#060b0c] font-semibold rounded hover:bg-[#dfdfdf] transition-colors disabled:opacity-50"
                  >
                    {saving === selectedSectionId ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
                <div className="p-6 space-y-6">
                  {sections.find(s => s.id === selectedSectionId)?.fields.map((field) => (
                    <div key={field.key}>
                      <FieldRenderer
                        field={field}
                        value={getNestedValue(content, field.key)}
                        onChange={(v) => handleFieldChange(field.key, v)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-[#8c8c8c]">
                <span className="text-6xl block mb-4">📝</span>
                <h3 className="text-xl font-medium text-[#dfdfdf] mb-2">Select a section to edit</h3>
                <p>Choose a content section from the sidebar to start editing.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function AdminPageContentWrapper() {
  return (
    <AdminPageContent />
  );
}