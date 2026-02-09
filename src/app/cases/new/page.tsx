const steps = [
  {
    title: "Basisgegevens",
    description: "Adres, type woning, bouwjaar en EPC."
  },
  {
    title: "Externe schatting",
    description: "Manueel invoeren van referentie via wijschattenuwwoning.be."
  },
  {
    title: "Doel & timing",
    description: "Verkoopstrategie en gewenste timing."
  },
  {
    title: "Volgende stappen",
    description: "Taken, documenten en expert-opties worden geactiveerd."
  }
];

export default function NewCasePage() {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
          Setup
        </p>
        <h2 className="text-2xl font-semibold text-slate-900">Nieuw verkoopdossier</h2>
        <p className="mt-2 text-sm text-slate-600">
          Begeleid opstarten met minimale input, gevolgd door deterministische waardering en
          documentchecklist.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((step, index) => (
          <div key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Stap {index + 1}
            </div>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{step.description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-900">
        <p className="font-semibold">MVP-aanname</p>
        <p className="mt-2">
          Authenticatie wordt in deze fase beperkt tot single-user modus. Elke gebruiker beheert één
          actief dossier.
        </p>
      </div>
    </section>
  );
}
