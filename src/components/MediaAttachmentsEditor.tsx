import React, { useState } from 'react';
import { Film, Image as ImageIcon, Link2, Plus, Trash2, Upload } from 'lucide-react';
import { MediaAttachment } from '../data/ngoData';
import { uploadDataUrlToSupabase } from '../lib/supabaseClient';

interface MediaAttachmentsEditorProps {
  items: MediaAttachment[];
  onChange: (next: MediaAttachment[]) => void;
  label?: string;
}

export const MediaAttachmentsEditor: React.FC<MediaAttachmentsEditorProps> = ({
  items,
  onChange,
  label = 'Attach Images or Videos (One or Multiple)',
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [urlKind, setUrlKind] = useState<'image' | 'video'>('image');
  const [captionInput, setCaptionInput] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    const added: MediaAttachment[] = [];

    for (const file of files) {
      const kind: 'image' | 'video' = file.type.startsWith('video/') ? 'video' : 'image';
      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
        reader.readAsDataURL(file);
      });
      if (!dataUrl) continue;

      const cloudUrl = await uploadDataUrlToSupabase('ngo-assets', file.name, dataUrl);
      added.push({
        id: `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        kind,
        url: cloudUrl || dataUrl,
        caption: file.name,
      });
    }

    onChange([...items, ...added]);
    setUploading(false);
    e.target.value = '';
  };

  const handleAddUrl = () => {
    if (!urlInput.trim()) return;
    onChange([
      ...items,
      {
        id: `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        kind: urlKind,
        url: urlInput.trim(),
        caption: captionInput.trim() || undefined,
      },
    ]);
    setUrlInput('');
    setCaptionInput('');
  };

  return (
    <div className="space-y-2.5 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5] p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold tracking-wide text-slate-600 uppercase">
          {label} ({items.length})
        </span>
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#1B78B4] ring-1 ring-[#CBE1F2] hover:bg-[#EDF6FC]">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? 'Uploading...' : 'Upload Image(s) / Video(s)'}</span>
          <input
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={handleFilesSelected}
            className="hidden"
          />
        </label>
      </div>

      {/* Add via URL (Image / MP4 / YouTube) */}
      <div className="grid gap-2 sm:grid-cols-12">
        <select
          value={urlKind}
          onChange={(e) => setUrlKind(e.target.value as 'image' | 'video')}
          className="rounded-lg border border-[#E8E2D9] bg-white px-2.5 py-1.5 text-xs font-semibold sm:col-span-3"
        >
          <option value="image">Image URL</option>
          <option value="video">Video / YouTube</option>
        </select>
        <div className="relative sm:col-span-5">
          <Link2 className="absolute top-2 left-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://... (image, mp4, or YouTube)"
            className="w-full rounded-lg border border-[#E8E2D9] bg-white py-1.5 pr-2.5 pl-8 text-xs"
          />
        </div>
        <input
          type="text"
          value={captionInput}
          onChange={(e) => setCaptionInput(e.target.value)}
          placeholder="Caption (optional)"
          className="rounded-lg border border-[#E8E2D9] bg-white px-2.5 py-1.5 text-xs sm:col-span-3"
        />
        <button
          type="button"
          onClick={handleAddUrl}
          className="inline-flex items-center justify-center rounded-lg bg-[#14213D] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#1B78B4] sm:col-span-1"
          title="Add URL"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Attached Preview Chips */}
      {items.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {items.map((m) => (
            <div
              key={m.id}
              className="flex items-center gap-2 rounded-xl border border-[#E8E2D9] bg-white px-2.5 py-1.5 text-xs"
            >
              {m.kind === 'video' ? (
                <Film className="h-3.5 w-3.5 text-[#E85D1A]" />
              ) : (
                <ImageIcon className="h-3.5 w-3.5 text-[#1B78B4]" />
              )}
              <span className="max-w-36 truncate font-medium text-[#14213D]">
                {m.caption || m.url}
              </span>
              <button
                type="button"
                onClick={() => onChange(items.filter((x) => x.id !== m.id))}
                className="text-rose-600 hover:text-rose-800"
                title="Remove attachment"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
