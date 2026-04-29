"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";

export default function EditorClient({ doc }: any) {
  const [title, setTitle] = useState(doc.title);
  const [shareEmail, setShareEmail] = useState("");

  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: doc.content,
    immediatelyRender: false,
  });

  if (!editor) return null;

  const buttonStyle = "rounded border px-3 py-1 text-sm hover:bg-gray-100";

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Edit Document</h1>
          <a href="/documents" className="text-blue-600 underline text-sm">
            Back to Documents
          </a>
        </div>

        <p className="mb-3 text-sm text-gray-600">
          Owner: <b>{doc.ownerEmail}</b>
        </p>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 w-full rounded border px-3 py-2 text-xl font-semibold"
        />

        <div className="mb-4 flex flex-wrap gap-2 border-b pb-4">
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleBold().run()}>Bold</button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleItalic().run()}>Italic</button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleUnderline().run()}>Underline</button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>Heading</button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleBulletList().run()}>Bullet List</button>
          <button className={buttonStyle} onClick={() => editor.chain().focus().toggleOrderedList().run()}>Numbered List</button>
        </div>

        <div className="min-h-[420px] rounded border bg-white p-5">
          <EditorContent editor={editor} />
        </div>

        <button
          onClick={async () => {
            const content = editor.getHTML();

            await fetch(`/api/documents/${doc.id}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ title, content }),
            });

            alert("Updated!");
          }}
          className="mt-4 rounded bg-black px-4 py-2 text-white"
        >
          Update Document
        </button>

        <div className="mt-6 rounded border bg-gray-50 p-4">
          <h2 className="mb-2 font-semibold">Share Document</h2>

          <input
            value={shareEmail}
            onChange={(e) => setShareEmail(e.target.value)}
            placeholder="Enter email, e.g. friend@ajaia.com"
            className="w-full rounded border px-3 py-2"
          />

          <button
            onClick={async () => {
              if (!shareEmail) {
                alert("Enter an email to share with");
                return;
              }

              await fetch("/api/share", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  docId: doc.id,
                  email: shareEmail,
                }),
              });

              alert("Document shared!");
              setShareEmail("");
            }}
            className="mt-3 rounded bg-blue-600 px-4 py-2 text-white"
          >
            Share
          </button>

          <p className="mt-3 text-sm text-gray-600">
            Shared with: {doc.sharedWith || "No one yet"}
          </p>
        </div>
      </div>
    </main>
  );
}