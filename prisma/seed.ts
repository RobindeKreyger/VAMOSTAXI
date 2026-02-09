import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@projectv.be" },
    update: {},
    create: {
      email: "demo@projectv.be",
      name: "Demo Verkoper"
    }
  });

  const saleCase = await prisma.saleCase.upsert({
    where: { id: "demo-case" },
    update: {},
    create: {
      id: "demo-case",
      title: "Gezinswoning Gent",
      status: "ACTIEF",
      userId: user.id
    }
  });

  await prisma.property.upsert({
    where: { saleCaseId: saleCase.id },
    update: {},
    create: {
      saleCaseId: saleCase.id,
      addressLine: "Voorbeeldstraat 12",
      municipality: "Gent",
      postalCode: "9000",
      propertyType: "RIJWONING",
      buildYear: 1998,
      epcLabel: "C",
      renovationRequired: false,
      livingArea: 155,
      plotArea: 220,
      bedrooms: 3,
      conditionScore: 4,
      hasGarden: true,
      hasParking: false
    }
  });

  const documentTypes = [
    {
      name: "EPC",
      description: "Energieprestatiecertificaat",
      category: "TECHNISCH"
    },
    {
      name: "Asbestattest",
      description: "Attest asbestinventaris",
      category: "TECHNISCH"
    },
    {
      name: "Elektrische keuring",
      description: "Keuring van de elektrische installatie",
      category: "TECHNISCH"
    },
    {
      name: "Bodemattest (OVAM)",
      description: "Bodemattest via OVAM",
      category: "JURIDISCH"
    },
    {
      name: "Stedenbouwkundige inlichtingen",
      description: "Stedenbouwkundige info voor de verkoop",
      category: "JURIDISCH"
    },
    {
      name: "Eigendomsakte",
      description: "Notariële eigendomsakte",
      category: "EIGENDOM"
    },
    {
      name: "Kadastraal inkomen",
      description: "Bewijs van kadastraal inkomen",
      category: "FINANCIEEL"
    },
    {
      name: "Installatiehandleidingen",
      description: "Handleidingen van technische installaties",
      category: "TECHNISCH",
      required: false
    }
  ];

  await prisma.documentType.createMany({
    data: documentTypes.map((doc) => ({
      required: true,
      ...doc
    })),
    skipDuplicates: true
  });

  const taskTemplates = [
    // Administratief & juridisch
    {
      title: "Controleer eigendomsakte",
      description: "Verzamel en controleer de notariële akte.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 50,
      defaultDurationDays: 2,
      impactWeight: 4
    },
    {
      title: "Vraag stedenbouwkundige inlichtingen aan",
      description: "Aanvraag bij de gemeente.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 75,
      defaultCostMax: 150,
      defaultDurationDays: 30,
      impactWeight: 5
    },
    {
      title: "Vraag bodemattest op",
      description: "Aanvraag via OVAM.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 30,
      defaultCostMax: 60,
      defaultDurationDays: 10,
      impactWeight: 4
    },
    {
      title: "Controleer kadastraal inkomen",
      description: "Verifieer het KI bij de fiscus.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 20,
      defaultDurationDays: 3,
      impactWeight: 3
    },
    {
      title: "Check erfdienstbaarheden",
      description: "Analyseer lasten en erfdienstbaarheden.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 100,
      defaultDurationDays: 5,
      impactWeight: 4
    },
    {
      title: "Voorbereiden compromis",
      description: "Verzamel alle clausules en bijlagen.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 200,
      defaultDurationDays: 7,
      impactWeight: 5
    },
    {
      title: "Communiceer met notaris",
      description: "Plan statuscalls en documentenoverdracht.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 80,
      defaultDurationDays: 4,
      impactWeight: 3
    },
    {
      title: "Check mede-eigendom regels",
      description: "Controleer VME-voorwaarden indien appartement.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 20,
      defaultCostMax: 120,
      defaultDurationDays: 10,
      impactWeight: 4
    },
    {
      title: "Opstellen inventaris roerende goederen",
      description: "Welke zaken worden mee verkocht?",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 50,
      defaultDurationDays: 3,
      impactWeight: 3
    },
    {
      title: "Controleer huurcontracten",
      description: "Indien verhuurd: analyseer huurovereenkomsten.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 100,
      defaultDurationDays: 5,
      impactWeight: 4
    },
    {
      title: "Verifieer stedenbouwkundige vergunning",
      description: "Check vergunningen en regularisatie.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 150,
      defaultDurationDays: 14,
      impactWeight: 4
    },
    {
      title: "Maak verkoopdossier index",
      description: "Bundel alle juridische documenten.",
      category: "ADMIN_JURIDISCH",
      defaultCostMin: 0,
      defaultCostMax: 50,
      defaultDurationDays: 2,
      impactWeight: 3
    },
    // Technisch & veiligheid
    {
      title: "EPC-attest aanvragen",
      description: "Plan opmaak EPC-certificaat.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 180,
      defaultCostMax: 250,
      defaultDurationDays: 10,
      impactWeight: 5
    },
    {
      title: "Asbestinventaris laten opmaken",
      description: "Verplichte asbestinventaris bij oudere woningen.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 350,
      defaultCostMax: 550,
      defaultDurationDays: 14,
      impactWeight: 5
    },
    {
      title: "Elektrische keuring plannen",
      description: "Keuring door erkend technicus.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 150,
      defaultCostMax: 250,
      defaultDurationDays: 7,
      impactWeight: 4
    },
    {
      title: "CV-installatie nakijken",
      description: "Laat onderhoudsrapport opstellen.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 120,
      defaultCostMax: 220,
      defaultDurationDays: 5,
      impactWeight: 3
    },
    {
      title: "Dakinspectie uitvoeren",
      description: "Check dak op lekkages en slijtage.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 200,
      defaultCostMax: 400,
      defaultDurationDays: 5,
      impactWeight: 4
    },
    {
      title: "Ventilatiesysteem controleren",
      description: "Inspecteer ventilatie en filters.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 50,
      defaultCostMax: 150,
      defaultDurationDays: 3,
      impactWeight: 2
    },
    {
      title: "Sanitair controleren",
      description: "Check leidingen en waterdruk.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 80,
      defaultCostMax: 200,
      defaultDurationDays: 4,
      impactWeight: 3
    },
    {
      title: "Vochtmeting uitvoeren",
      description: "Detecteer vochtproblemen.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 150,
      defaultCostMax: 250,
      defaultDurationDays: 4,
      impactWeight: 4
    },
    {
      title: "Gasinstallatie keuren",
      description: "Indien gas: officiële keuring.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 120,
      defaultCostMax: 200,
      defaultDurationDays: 4,
      impactWeight: 4
    },
    {
      title: "Rookmelders controleren",
      description: "Check aanwezigheid en werking rookmelders.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 20,
      defaultCostMax: 80,
      defaultDurationDays: 1,
      impactWeight: 2
    },
    {
      title: "Stabiliteitscontrole",
      description: "Laat een ingenieur stabiliteit beoordelen.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 350,
      defaultCostMax: 700,
      defaultDurationDays: 14,
      impactWeight: 5
    },
    {
      title: "Renovatieplicht check",
      description: "Analyseer renovatieplicht op basis van EPC.",
      category: "TECHNISCH_VEILIGHEID",
      defaultCostMin: 0,
      defaultCostMax: 50,
      defaultDurationDays: 2,
      impactWeight: 4
    },
    // Cosmetisch & presentatie
    {
      title: "Schilderwerken bijwerken",
      description: "Fris verfwerk in leefruimtes.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 500,
      defaultCostMax: 1500,
      defaultDurationDays: 5,
      impactWeight: 3
    },
    {
      title: "Professionele cleaning",
      description: "Dieptereiniging van het pand.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 200,
      defaultCostMax: 400,
      defaultDurationDays: 2,
      impactWeight: 3
    },
    {
      title: "Tuin opfrissen",
      description: "Onderhoud van tuin en oprit.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 150,
      defaultCostMax: 500,
      defaultDurationDays: 3,
      impactWeight: 2
    },
    {
      title: "Declutteren en staging",
      description: "Woning presenteren met minimale meubels.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 300,
      defaultCostMax: 800,
      defaultDurationDays: 3,
      impactWeight: 4
    },
    {
      title: "Verlichting optimaliseren",
      description: "Nieuwe lampen, juiste lichttemperatuur.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 120,
      defaultCostMax: 300,
      defaultDurationDays: 2,
      impactWeight: 2
    },
    {
      title: "Badkamer styling",
      description: "Kleine cosmetische aanpassingen.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 150,
      defaultCostMax: 450,
      defaultDurationDays: 2,
      impactWeight: 3
    },
    {
      title: "Keuken fronten opfrissen",
      description: "Nieuwe handgrepen of fronten.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 200,
      defaultCostMax: 600,
      defaultDurationDays: 3,
      impactWeight: 3
    },
    {
      title: "Vloer reiniging",
      description: "Polijsten of reinigen van vloeren.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 150,
      defaultCostMax: 400,
      defaultDurationDays: 2,
      impactWeight: 2
    },
    {
      title: "Raamdecoratie vernieuwen",
      description: "Nieuwe gordijnen of jaloezieën.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 200,
      defaultCostMax: 700,
      defaultDurationDays: 4,
      impactWeight: 2
    },
    {
      title: "Gevel reinigen",
      description: "Reiniging van gevel en oprit.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 300,
      defaultCostMax: 800,
      defaultDurationDays: 3,
      impactWeight: 3
    },
    {
      title: "Fotogenieke hoek creëren",
      description: "Kleine styling voor marketingfoto’s.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 100,
      defaultCostMax: 250,
      defaultDurationDays: 1,
      impactWeight: 2
    },
    {
      title: "Geurtje en sfeer",
      description: "Sfeerscore verhogen met geur en sound.",
      category: "COSMETISCH_PRESENTATIE",
      defaultCostMin: 30,
      defaultCostMax: 80,
      defaultDurationDays: 1,
      impactWeight: 1
    },
    // Marketing & verkoopproces
    {
      title: "Professionele foto’s",
      description: "Fotoreportage door vastgoedfotograaf.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 250,
      defaultCostMax: 450,
      defaultDurationDays: 3,
      impactWeight: 5
    },
    {
      title: "Videotour opnemen",
      description: "Korte walkthrough video.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 300,
      defaultCostMax: 600,
      defaultDurationDays: 4,
      impactWeight: 4
    },
    {
      title: "Advertentie teksten schrijven",
      description: "Copywriting voor Immoweb/2dehands.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 50,
      defaultCostMax: 150,
      defaultDurationDays: 2,
      impactWeight: 4
    },
    {
      title: "Advertenties publiceren",
      description: "Plaats advertenties op kanalen.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 100,
      defaultCostMax: 350,
      defaultDurationDays: 1,
      impactWeight: 4
    },
    {
      title: "Doelgroep bepalen",
      description: "Analyseer wie de ideale koper is.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 50,
      defaultDurationDays: 1,
      impactWeight: 3
    },
    {
      title: "Prijsstrategie bepalen",
      description: "Kies strategie (snel/markt/max).",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 100,
      defaultDurationDays: 1,
      impactWeight: 5
    },
    {
      title: "Openhuismoment plannen",
      description: "Plan en communiceer openhuis.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 50,
      defaultCostMax: 150,
      defaultDurationDays: 3,
      impactWeight: 4
    },
    {
      title: "Bezoekslots inplannen",
      description: "Maak slots beschikbaar voor bezichtigingen.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 50,
      defaultDurationDays: 2,
      impactWeight: 4
    },
    {
      title: "Lead opvolging",
      description: "Belangstellenden opvolgen en kwalificeren.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 80,
      defaultDurationDays: 7,
      impactWeight: 4
    },
    {
      title: "Biedingen loggen",
      description: "Biedingen registreren in het platform.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 40,
      defaultDurationDays: 1,
      impactWeight: 5
    },
    {
      title: "Biedingen analyseren",
      description: "Scoring en risico-analyse uitvoeren.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 80,
      defaultDurationDays: 2,
      impactWeight: 5
    },
    {
      title: "Onderhandelingsscript voorbereiden",
      description: "Voorbereiden van tegenbiedingen.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 100,
      defaultDurationDays: 2,
      impactWeight: 4
    },
    {
      title: "Compromis ondertekenen plannen",
      description: "Afspraak en timing vastleggen.",
      category: "MARKETING_VERKOOP",
      defaultCostMin: 0,
      defaultCostMax: 60,
      defaultDurationDays: 2,
      impactWeight: 4
    }
  ];

  await prisma.taskTemplate.createMany({
    data: taskTemplates,
    skipDuplicates: true
  });

  await prisma.product.createMany({
    data: [
      {
        name: "Prijsvalidatie",
        description: "Expert check van je waarderingsscenario.",
        price: 18900
      },
      {
        name: "Onderhandelingssupport",
        description: "Strategische begeleiding bij biedingen.",
        price: 24900
      },
      {
        name: "Compromis-check",
        description: "Review van het compromis en clausules.",
        price: 29900
      },
      {
        name: "Strategische call",
        description: "1-op-1 strategiegesprek van 45 minuten.",
        price: 9900
      }
    ],
    skipDuplicates: true
  });

  const documentTypeMap = await prisma.documentType.findMany({
    where: {
      name: {
        in: ["EPC", "Asbestattest"]
      }
    }
  });

  const docTypeIdByName = new Map(
    documentTypeMap.map((docType) => [docType.name, docType.id])
  );

  await prisma.document.createMany({
    data: [
      {
        saleCaseId: saleCase.id,
        documentTypeId: docTypeIdByName.get("EPC") ?? "",
        status: "ONTVANGEN"
      },
      {
        saleCaseId: saleCase.id,
        documentTypeId: docTypeIdByName.get("Asbestattest") ?? "",
        status: "AANGEVRAAGD"
      }
    ].filter((doc) => doc.documentTypeId !== "")
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
