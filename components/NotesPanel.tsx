"use client";
import { useState } from "react";

export default function NotesPanel({ selectedKey, notes, setNotes }: any) {
  const [text, setText] = useState("");

  const saveNote = () => {
    if (!selectedKey) return;
    setNotes({ ...notes, [selectedKey]: text });
    setText("");
  };

  return (
    <div className="p-4 m-4 bg-white/5 rounded-2xl backdrop-blur-xl">
      <h3 className="text-lg font-semibold">📝 Notes</h3>

      <textarea
        placeholder="Write something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full mt-2 p-2 rounded bg-black/30 border border-white/10"
      />

      <button
        onClick={saveNote}
        className="mt-2 bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
      >
        Save
      </button>

      <div className="mt-4 space-y-2">
        {Object.entries(notes).map(([key, val]: any) => (
          <div key={key} className="bg-white/10 p-2 rounded">
            <b>{key}</b>: {val}
          </div>
        ))}
      </div>
    </div>
  );
}
