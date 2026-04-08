"use client";

import { useState } from "react";
import Calendar from "../components/Calendar";
import NotesPanel from "../components/NotesPanel";
import HeroImage from "../components/HeroImage";

export default function Home() {
  const [notes, setNotes] = useState({});
  const [selectedKey, setSelectedKey] = useState("");

  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="rounded-3xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-xl">
        <HeroImage />
        <Calendar setSelectedKey={setSelectedKey} />
        <NotesPanel
          selectedKey={selectedKey}
          notes={notes}
          setNotes={setNotes}
        />
      </div>
    </div>
  );
}
