"use client";

import { useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2,
} from "lucide-react";

function toEditorHtml(value = "") {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (/<(?:p|div|h[1-6]|ul|ol|li|blockquote|br|strong|b|em|i|u)\b/i.test(raw)) {
    return raw;
  }
  return raw
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const escaped = line
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      return `<p>${escaped}</p>`;
    })
    .join("");
}

function ToolbarButton({ active, disabled, onClick, title, children }) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      aria-pressed={Boolean(active)}
      className={`inline-flex items-center justify-center w-8 h-8 rounded text-sm transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
        active
          ? "bg-neutral-900 text-white"
          : "text-neutral-700 hover:bg-neutral-200/80"
      }`}
    >
      {children}
    </button>
  );
}

export default function RichTextEditor({
  id,
  value = "",
  onChange,
  placeholder = "সংবাদের সম্পূর্ণ বিবরণ অনুচ্ছেদ আকারে লিখুন…",
}) {
  const lastEmittedRef = useRef(value);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
    ],
    content: toEditorHtml(value),
    immediatelyRender: false,
    editorProps: {
      attributes: {
        id: id || "content",
        "data-placeholder": placeholder,
        class:
          "rmp-rich-editor-content min-h-[280px] p-4 font-serif text-base leading-relaxed text-neutral-900 focus:outline-none",
      },
    },
    onUpdate({ editor: current }) {
      const html = current.isEmpty ? "" : current.getHTML();
      lastEmittedRef.current = html;
      onChange?.(html);
    },
  });

  useEffect(() => {
    if (!editor) return;
    if (value === lastEmittedRef.current) return;
    const normalized = toEditorHtml(value);
    if (editor.getHTML() !== normalized) {
      editor.commands.setContent(normalized, { emitUpdate: false });
    }
    lastEmittedRef.current = value;
  }, [editor, value]);

  return (
    <div className="rounded-md border border-neutral-300 bg-white focus-within:ring-2 focus-within:ring-neutral-900 focus-within:border-transparent overflow-hidden">
      <div
        className="flex flex-wrap items-center gap-1 px-2 py-1.5 bg-neutral-50 border-b border-neutral-200"
        role="toolbar"
        aria-label="টেক্সট ফরম্যাটিং"
      >
        <ToolbarButton
          active={editor?.isActive("bold")}
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleBold().run()}
          title="বোল্ড / গাঢ় (Ctrl+B)"
        >
          <Bold className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor?.isActive("italic")}
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          title="ইটালিক / বাঁকা (Ctrl+I)"
        >
          <Italic className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor?.isActive("underline")}
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleUnderline().run()}
          title="আন্ডারলাইন (Ctrl+U)"
        >
          <UnderlineIcon className="w-4 h-4" />
        </ToolbarButton>

        <span className="w-px h-5 bg-neutral-300 mx-1" aria-hidden="true" />

        <ToolbarButton
          active={editor?.isActive("heading", { level: 2 })}
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
          title="উপ-শিরোনাম"
        >
          <Heading2 className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor?.isActive("bulletList")}
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
          title="বুলেট তালিকা"
        >
          <List className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor?.isActive("orderedList")}
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          title="নম্বর তালিকা"
        >
          <ListOrdered className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor?.isActive("blockquote")}
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          title="উদ্ধৃতি"
        >
          <Quote className="w-4 h-4" />
        </ToolbarButton>

        <span className="w-px h-5 bg-neutral-300 mx-1" aria-hidden="true" />

        <ToolbarButton
          disabled={!editor || !editor.can().undo()}
          onClick={() => editor?.chain().focus().undo().run()}
          title="পূর্বাবস্থা (Ctrl+Z)"
        >
          <Undo2 className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          disabled={!editor || !editor.can().redo()}
          onClick={() => editor?.chain().focus().redo().run()}
          title="পুনরায় (Ctrl+Y)"
        >
          <Redo2 className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}
