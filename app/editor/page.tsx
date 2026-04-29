"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";

export default function EditorPage() {
  const [title, setTitle] = useState("");

  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: "<p>Start writing your document...</p>",
    immediatelyRender: false,
  });

  if (!editor) return null;

  const buttonStyle =
    "rounded border px-3 py-1 text-sm hover:bg-gray-100";

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow">
        
        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Create New Document</h1>

          {/* 👉 VIEW DOCUMENTS BUTTON */}
          <a
            href="/documents"
            className="text-blue-600 underline text-sm"
          >
            View Documents
          </a>
        </div>

        {/* TITLE INPUT */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 w-full rounded border px-3 py-2 text-xl font-semibold"
          placeholder="Untitled document"
        />

        {/* TOOLBAR */}
        <div className="mb-4 flex flex-wrap gap-2 border-b pb-4">
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleBold().run()}>
            Bold
          </button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleItalic().run()}>
            Italic
          </button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleUnderline().run()}>
            Underline
          </button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
            Heading
          </button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleBulletList().run()}>
            Bullet List
          </button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
            Numbered List
          </button>
        </div>

        {/* EDITOR */}
        <div className="min-h-[420px] rounded border bg-white p-5">
          <EditorContent editor={editor} />
        </div>

        {/* SAVE BUTTON */}
        <button
          onClick={async () => {
            const content = editor?.getHTML();

            await fetch("/api/documents", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                title: title || "Untitled Document",
                content,
              }),
            });

            alert("Saved!");
          }}
          className="mt-4 rounded bg-black px-4 py-2 text-white"
        >
          Save Document
        </button>

      </div>
    </main>
  );
}