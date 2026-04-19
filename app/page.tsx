"use client";
import { useState } from "react";

export default function Home() {
  const [client, setClient] = useState("");
  const [services, setServices] = useState("");
  const [amount, setAmount] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!client || !services) { setError("Please enter client name and services."); return; }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: { client, services, amount, invoiceDate, invoiceNumber, notes } }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result || "");
    } catch { setError("Failed to generate invoice."); }
    finally { setLoading(false); }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <header className="border-b border-violet-500/20 bg-gray-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📄</span>
          <div>
            <h1 className="text-xl font-bold text-violet-400">AI Invoice Writer</h1>
            <p className="text-xs text-gray-400">Professional invoices powered by DeepSeek AI</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-white">Generate professional invoices in seconds 📄</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mt-2">
            Enter your client and service details — get a polished, professional invoice ready to send.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-violet-500/20 rounded-2xl p-6 space-y-5">
            <h3 className="font-bold text-violet-400 text-sm uppercase tracking-wide">Invoice Details</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">👤 Client Name *</label>
                <input type="text" value={client} onChange={(e) => setClient(e.target.value)}
                  placeholder="Acme Corp"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">🔢 Invoice Number</label>
                <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)}
                  placeholder="INV-001"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">📋 Services Rendered *</label>
              <textarea value={services} onChange={(e) => setServices(e.target.value)}
                placeholder="e.g. Website redesign - 20 hrs @ $150/hr = $3,000&#10;Mobile app development - 40 hrs @ $175/hr = $7,000"
                rows={4}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">💵 Total Amount ($)</label>
                <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)}
                  placeholder="5000"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">📅 Invoice Date</label>
                <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">📝 Additional Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Net 30 payment terms, bank details, thank you note..."
                rows={2}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none" />
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-bold text-sm shadow-lg hover:shadow-violet-500/25 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⚙️</span> Generating invoice...</> : <>📄 Generate Invoice</>}
            </button>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-sm text-red-400">{error}</div>}
          </div>

          <div>
            {result ? (
              <div className="bg-gray-800/60 border border-violet-500/20 rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">📄 Your Invoice</h3>
                  <button onClick={copyResult}
                    className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5">
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans leading-relaxed">{result}</pre>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">📄</span>
                <p className="text-base font-medium text-gray-400">No invoice yet</p>
                <p className="text-xs text-gray-500 mt-1">Enter details and click Generate</p>
              </div>
            )}
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 mt-10 pb-4">AI Invoice Writer · {new Date().getFullYear()} · For educational purposes only</p>
      </div>
    </main>
  );
}
