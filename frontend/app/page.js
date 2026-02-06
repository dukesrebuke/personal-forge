"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [modules, setModules] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:4000/modules")
      .then(res => setModules(res.data));
  }, []);

  return (
    <main className="p-8 space-y-8">
      {modules.map(m => (
        <div key={m.id}>
          <h1 className="text-2xl font-bold">{m.title}</h1>

          {m.sections.map(s => (
            <div key={s.id} className="ml-4 mt-4">
              <h2 className="text-xl">{s.title}</h2>

              {s.cards.map(c => (
                <div
                  key={c.id}
                  className="bg-gray-100 p-3 rounded mt-2"
                >
                  {c.content}
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </main>
  );
}
