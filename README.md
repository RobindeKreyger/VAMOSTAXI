# Project V (Vlaanderen)

Production-grade MVP voor particuliere verkopers die hun woning zonder makelaar willen verkopen, met deterministische decision-support en optionele menselijke validatie.

## Assumpties
- **Single-user MVP-modus**: authenticatie is voorlopig beperkt tot één interne gebruiker (geen magic link). Dit wordt later uitgebreid met een volwaardige auth flow.
- **Geen commissies of abonnementen**: vaste fee per dossier of expert-actie.
- **Decision-support, geen juridische vertegenwoordiging**.

## Lokale run
```bash
pnpm install
pnpm dev
```

## Prisma
```bash
pnpm prisma:migrate
pnpm prisma:seed
```

## Smoke test checklist
- Start de app via `pnpm dev`.
- Bezoek `/cases` en controleer of de dashboardkaarten laden.
- Bezoek `/cases/new` en `/cases/demo-case`.
- Controleer dat seeddata aanwezig is in de SQLite database.

## Waardering & scoring (MVP intentie)
- **Externe waardering**: gebruiker voert een externe schatting in als marktanker.
- **Interne waardering**: deterministische scenario’s (Snel, Markt, Max) met uitleg en risico-inschatting.
- **Biedingenanalyse**: scores voor netto-waarde, risico, timing en complexiteit, samengevoegd tot totaalscore (0–100).

## Seed data
- Documenttypes voor Vlaanderen (EPC, Asbest, Elektrische keuring, OVAM, …)
- 40+ taaktemplates in 4 categorieën.
