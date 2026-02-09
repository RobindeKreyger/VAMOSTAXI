export default function Home() {
  return (
    <section className="rounded-3xl bg-white p-10 shadow-sm">
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
            MVP scope
          </p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Start jouw verkoopdossier zonder makelaar
          </h2>
        </div>
        <p className="text-base text-slate-600">
          Project V helpt particuliere eigenaars hun woning veilig te verkopen zonder commissies.
          Herhaalbare stappen worden geautomatiseerd; risicovolle momenten kunnen worden gevalideerd
          door menselijke experts.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Waarderingsmotor",
              body: "Deterministische scenario’s met uitleg en risicoanalyse."
            },
            {
              title: "Taken & documenten",
              body: "40+ templates voor de Vlaamse verkoopflow."
            },
            {
              title: "Transactie-inzicht",
              body: "Dashboards voor biedingen, timing en beslissingen."
            }
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-semibold text-slate-800">{card.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{card.body}</p>
            </div>
          ))}
        </div>
        <a
          className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          href="/cases"
        >
          Ga naar dossiers
        </a>
      </div>
    </section>
  );
}
