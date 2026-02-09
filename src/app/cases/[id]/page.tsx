const tabs = [
  "Waardeschatting",
  "Taken & checklist",
  "Documenten",
  "Marketing playbook",
  "Bezoeken",
  "Biedingen",
  "Expert ondersteuning",
  "Export"
];

export default function CaseDetailPage({
  params
}: {
  params: { id: string };
}) {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Dossier {params.id}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              Voorbeeldwoning in Vlaanderen
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Statusflow: Setup → Actief → Biedingen → Beslissing → Compromis
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            Actief
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[
            { label: "Marktanker", value: "€ 385.000" },
            { label: "Scenario’s", value: "3 actief" },
            { label: "Open taken", value: "18" }
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        {tabs.map((tab) => (
          <div key={tab} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">{tab}</p>
            <p className="mt-2 text-xs text-slate-500">
              Informatie en acties voor dit onderdeel van het dossier.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
