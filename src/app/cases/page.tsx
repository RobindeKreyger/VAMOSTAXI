const sampleCases = [
  {
    id: "case_001",
    title: "Gezinswoning Gent",
    status: "Setup",
    location: "Gent",
    progress: "Waardering + documenten"
  },
  {
    id: "case_002",
    title: "Stadsappartement Antwerpen",
    status: "Actief",
    location: "Antwerpen",
    progress: "Marketing playbook"
  },
  {
    id: "case_003",
    title: "Rijwoning Leuven",
    status: "Biedingen",
    location: "Leuven",
    progress: "3 biedingen"
  }
];

export default function CasesPage() {
  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Dossiers</h2>
          <p className="mt-2 text-sm text-slate-600">
            Overzicht van actieve verkoopdossiers met statusflow van setup tot compromis.
          </p>
        </div>
        <a
          href="/cases/new"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white"
        >
          Nieuw dossier
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {sampleCases.map((saleCase) => (
          <a
            key={saleCase.id}
            href={`/cases/${saleCase.id}`}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
              <span>{saleCase.status}</span>
              <span>{saleCase.location}</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              {saleCase.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{saleCase.progress}</p>
            <div className="mt-6 h-1 w-full rounded-full bg-slate-100">
              <div className="h-1 w-2/3 rounded-full bg-emerald-500" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
