const items = [
  { title: 'SLCERT issues advisory on phishing campaigns targeting Sri Lankan banks', date: '2026-12-20', tag: 'Advisory' },
  { title: 'Personal Data Protection Act compliance deadline approaching', date: '2026-12-15', tag: 'Compliance' },
  { title: 'New AI governance guidelines published by ICTA', date: '2026-12-10', tag: 'AI' },
  { title: 'Deepfake scams on the rise in Sri Lankan social media', date: '2026-12-05', tag: 'Threat' },
];

export default function NewsFeed() {
  return (
    <div className="mt-8 rounded-2xl border border-slate-700/50 bg-slate-900/40 p-6">
      <h2 className="text-lg font-semibold text-slate-200 mb-4">Security News Feed</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.title} className="flex items-start gap-3">
            <span className="mt-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
              {item.tag}
            </span>
            <div>
              <p className="text-sm text-slate-300">{item.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
