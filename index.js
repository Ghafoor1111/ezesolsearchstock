import { useState } from "react";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function Home() {
  const [q, setQ] = useState("");
  const [query, setQuery] = useState(null);

  const { data, error } = useSWR(() => (query ? `/api/search?q=${encodeURIComponent(query)}` : null), fetcher, { revalidateOnFocus: false });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    setQuery(q.trim());
  };

  return (
    <div style={{ fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial", padding: 24, background: "#f3f4f6", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", fontSize: 28, marginBottom: 16 }}>Ezesol — Shutterstock Search</h1>
        <form onSubmit={onSubmit} style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20 }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search images (e.g. asian food bowl)" style={{ flex: 1, padding: "10px 12px", borderRadius: 8, border: "1px solid #ddd" }} />
          <button style={{ padding: "10px 14px", borderRadius: 8, background: "#1f6feb", color: "white", border: "none" }}>Search</button>
        </form>

        {error && <div style={{ color: "red", textAlign: "center" }}>Error: {error.message}</div>}

        {!data && query && <div style={{ textAlign: "center" }}>Loading…</div>}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
          {data && data.data && data.data.length > 0 ? (
            data.data.map((img) => (
              <div key={img.id} style={{ background: "white", borderRadius: 8, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <img src={img.assets.preview.url} alt={img.description || "image"} style={{ width: "100%", height: 160, objectFit: "cover" }} />
                <div style={{ padding: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{img.description || "Untitled"}</div>
                  <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>{img.id}</div>
                  <a href={img.assets.preview.url} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 8, fontSize: 13, color: "#1f6feb" }}>Open preview</a>
                </div>
              </div>
            ))
          ) : null}
        </div>

        {data && data.data && data.data.length === 0 && <div style={{ textAlign: "center", marginTop: 20 }}>No results</div>}
      </div>
    </div>
  );
}
