import type { Guide } from './types'

/**
 * Knowledge guides. Every general statement traces to a government,
 * Codex/FAO/WHO or peer-reviewed source that was opened and read on
 * 2026-11-29 (see research/facts-2026-11-29.md for the quotes).
 * Nothing here is a health claim, and nothing is filled from memory.
 * Where no authoritative source exists, the page says so.
 */

const D = '2026-11-29'

const S = {
  codex: {
    label: 'Codex Alimentarius, Regional Standard for Kava Products for Use as a Beverage When Mixed with Water (CXS 336R-2020)',
    url: 'https://web.archive.org/web/20241202041952/https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B336R-2020%252FCXS_336Re.pdf',
  },
  fao: {
    label: 'FAO/WHO, Kava: a review of the safety of traditional and recreational beverage consumption (2016)',
    url: 'https://www.fao.org/3/i5770e/i5770e.pdf',
  },
  manual: {
    label: 'Fiji Kava Quality Manual (PHAMA, Pacific Community, University of the South Pacific; 2017)',
    url: 'https://phamaplus.com.au/wp-content/uploads/2024/07/Kava-Quality-Manual_E-copy2.pdf',
  },
  standard: {
    label: 'The Fiji Kava Standard (2017)',
    url: 'https://phamaplus.com.au/wp-content/uploads/2024/07/Fiji_Kava_Standard_ecopy.pdf',
  },
  vanuatu: {
    label: 'Republic of Vanuatu, Kava Act No. 7 of 2002 (as enacted)',
    url: 'https://faolex.fao.org/docs/pdf/van38473.pdf',
  },
  simeoni: {
    label: 'Siméoni and Lebot, Identification of factors determining kavalactone content and chemotype in kava, Biochemical Systematics and Ecology (2002), abstract',
    url: 'https://agris.fao.org/search/en/records/65dedfe4b766d82b18feae66',
  },
  lebot2019: {
    label: 'Lebot, Michalet and Legendre, Kavalactones and Flavokavins Profiles Contribute to Quality Assessment of Kava, Beverages (2019)',
    url: 'https://www.mdpi.com/2306-5710/5/2/34',
  },
  lebot2016: {
    label: 'Lebot and Legendre, Comparison of kava varieties by UV absorbance of acetonic extracts and HPTLC, Journal of Food Composition and Analysis (2016), abstract',
    url: 'https://agritrop.cirad.fr/579943/',
  },
  nccih: { label: 'NIH National Center for Complementary and Integrative Health, Kava', url: 'https://www.nccih.nih.gov/health/kava' },
  fdaKratom: { label: 'FDA, FDA and Kratom', url: 'https://www.fda.gov/news-events/public-health-focus/fda-and-kratom' },
  nida: { label: 'NIH National Institute on Drug Abuse, Kratom', url: 'https://nida.nih.gov/research-topics/kratom' },
  dea: { label: 'DEA Diversion Control Division, Kava (April 2026)', url: 'https://www.deadiversion.usdoj.gov/drug_chem_info/kava.pdf' },
  cdph: {
    label: 'California Department of Public Health, Consumer Facts: Kava',
    url: 'https://www.cdph.ca.gov/Programs/CEH/DFDCS/Pages/FDBPrograms/FoodSafetyProgram/ConsumerFactsKava.aspx',
  },
  cdc: {
    label: 'CDC MMWR, Increase in Poison Center Reports Linked to Kratom-Containing Kava Products, United States, 2000–2025 (April 2, 2026)',
    url: 'https://www.cdc.gov/mmwr/volumes/75/wr/mm7512a1.htm',
  },
  fsanz: {
    label: 'Food Standards Australia New Zealand, Imported food risk statement: Kava as a food (2025)',
    url: 'https://www.foodstandards.gov.au/sites/default/files/2025-01/Kava%20risk%20advice%202025.pdf',
  },
}

const L = (k: keyof typeof S, text: string) => `[${text}](${S[k].url})`

export const KNOWLEDGE_GUIDES: Guide[] = [
  {
    slug: 'how-to-read-a-kava-lab-certificate',
    title: 'How do I read a kava lab certificate (COA)?',
    eyebrow: 'Kava lab certificate',
    description:
      'What the lines on a kava certificate of analysis mean: total kavalactones, the six-digit chemotype, the noble test, moisture, ash, microbes and heavy metals, with the published limits.',
    answer:
      'Read five things. Total kavalactones is the percentage of the six main active compounds, usually measured by HPLC. The chemotype is a six-digit code that ranks those six compounds from most to least; the Fiji Kava Standard wants the first three digits to be 2, 4 and 6 in any order. A noble test (acetone-extract absorbance of 0.9 or less in the Codex standard) screens out non-noble varieties. Moisture should be 12% or less. Microbial and heavy-metal results have no kava-specific limits, so ask which limits the lab used.',
    audience: 'both',
    sections: [
      {
        title: 'The lines on a kava certificate',
        blocks: [
          {
            table: {
              head: ['Line', 'What it means', 'Published reference'],
              rows: [
                ['Total kavalactones (%)', 'The combined amount of the six major kavalactones in the dried root.', `Dried rhizome ranges from 3% to 20% (${L('fao', 'FAO/WHO')}). Codex sets no minimum number (${L('codex', 'Codex')}).`],
                ['Chemotype (six digits)', 'The six kavalactones ranked from highest to lowest amount.', `Fiji: the first three digits must be 2, 4 and 6 in any order (${L('standard', 'Fiji Kava Standard')}).`],
                ['Noble test / acetone absorbance', 'A colour test on an acetone extract that separates noble from two-day (tudei) and wild kava.', `0.9 absorbance units or less (${L('codex', 'Codex')}).`],
                ['Flavokavains', 'A second compound group. Noble varieties have a low ratio of flavokavains to kavalactones.', `No numeric limit in Codex; ratios reported in ${L('lebot2019', 'Lebot et al. 2019')}.`],
                ['Moisture (%)', 'Water left in the dried root. Too much allows mould.', `12% maximum (${L('codex', 'Codex')}, ${L('standard', 'Fiji Kava Standard')}).`],
                ['Ash (%)', 'Mineral residue left after the sample is burned.', `6.0% maximum (${L('standard', 'Fiji Kava Standard')}).`],
                ['Microbial counts', 'Bacteria, yeast and mould counts.', `No kava-specific limits; Codex points to its general microbiological guidance (${L('codex', 'Codex')}).`],
                ['Heavy metals', 'Lead, cadmium, arsenic and mercury.', `No kava-specific limits; Codex points to its general contaminants standard (${L('codex', 'Codex')}).`],
              ],
            },
          },
        ],
      },
      {
        title: 'How to decode the chemotype',
        blocks: [
          {
            p: `Each digit stands for one kavalactone: 1 desmethoxyyangonin, 2 dihydrokavain, 3 yangonin, 4 kavain, 5 dihydromethysticin, 6 methysticin (${L('manual', 'Fiji Kava Quality Manual')}, ${L('dea', 'DEA')}). The code lists them from the highest amount to the lowest.`,
          },
          {
            p: `Example: 426531 means kavain is highest, then dihydrokavain, then methysticin. Buyers and producers mostly look at the first three digits (${L('manual', 'Fiji Kava Quality Manual')}).`,
          },
        ],
      },
      {
        title: 'Check the certificate itself',
        blocks: [
          {
            bullets: [
              'The lab’s name and the report date. A certificate should come from a named lab.',
              'A batch or lot number that matches the kava you are being sold.',
              `The method. HPLC is the usual method for the six kavalactones (${L('standard', 'Fiji Kava Standard')}).`,
              `Whether you can compare it. Results depend on the solvent and detection settings a lab uses, so numbers from different labs do not always line up (${L('lebot2019', 'Lebot et al. 2019')}).`,
              'Which limits were applied to microbes and heavy metals, since no kava-specific limits exist.',
            ],
          },
        ],
      },
      {
        title: 'Bay Kava’s lab report',
        blocks: [
          { p: 'Bay Kava has not published a lab report yet. Wholesale buyers can ask about testing in the [wholesale inquiry](/wholesale#inquire). What we can state today: the kava is root of Piper methysticum from one family farm in Fiji, with nothing added.' },
        ],
      },
    ],
    faq: [
      { q: 'What is a good kavalactone percentage?', a: `There is no official pass mark. Dried rhizome ranges from 3% to 20% total kavalactones depending on variety, growing conditions and plant part (${L('fao', 'FAO/WHO')}), and the Codex standard asks only for “a suitable total kavalactone” content (${L('codex', 'Codex')}). A percentage describes the root; it does not tell you how kava will affect you.` },
      { q: 'What does noble kava mean on a certificate?', a: `Noble varieties are the ones accepted for drinking. The Codex standard excludes wild and two-day (tudei) varieties and uses an acetone-extract absorbance of 0.9 or less as a criterion (${L('codex', 'Codex')}). In the underlying study, noble varieties averaged 0.69 and two-day varieties 0.94 (${L('lebot2016', 'Lebot and Legendre 2016')}).` },
      { q: 'Does a certificate show whether kava is mixed with kratom?', a: 'Not unless the lab tested for it. A standard kavalactone test does not look for kratom’s compounds. See [how to tell kava is not mixed with kratom](/guides/how-to-tell-kava-is-not-mixed-with-kratom).' },
    ],
    sources: [S.codex, S.standard, S.manual, S.fao, S.lebot2019, S.lebot2016, S.dea],
    published: D,
    updated: D,
  },
  {
    slug: 'is-aged-kava-root-stronger',
    title: 'Is aged kava root stronger?',
    eyebrow: 'Plant age and strength',
    description:
      'What published sources say about kava plant age and kavalactone content: harvest-age rules in Fiji and Vanuatu, the one field study, and why plant part matters more.',
    answer:
      'Not simply. Kava needs to be mature: Fiji’s standard says generally at least three years, and Vanuatu’s Kava Act required five years for export. But the one field study that measured it found kavalactone content rises in young plants and then levels off after about two years. The Fiji Kava Quality Manual does say content increases with age, without giving figures. What reliably changes strength is the part of the plant: lateral roots carry more kavalactones than the stump, and the stump more than the basal stem.',
    audience: 'home',
    sections: [
      {
        title: 'What the sources say about age',
        blocks: [
          {
            table: {
              head: ['Source', 'What it says'],
              rows: [
                [L('standard', 'Fiji Kava Standard, 2017'), '“Kava plants should be mature (generally at least 3 years of age) before being harvested.”'],
                [L('vanuatu', 'Vanuatu Kava Act, 2002'), 'Kava for sale in Vanuatu must be planted at least 3 years before harvest; kava for export at least 5 years. (Text as enacted; later amendments not checked.)'],
                [L('manual', 'Fiji Kava Quality Manual, 2017'), '“The total concentration of kavalactones does increase with the age of the kava plants.” No figures are given.'],
                [L('simeoni', 'Siméoni and Lebot, 2002'), 'Content rose from 3% at 10 months to 8% at 17 months. “After two years of vegetative growth … kavalactone content does not increase but rather fluctuates (+/-2%).” The age data came from one cultivar.'],
                [L('fao', 'FAO/WHO, 2016'), '“The kavalactone content is dependent on plant weight and cultivar.”'],
              ],
            },
          },
          { p: 'So the published evidence supports “mature plants, not young ones”. It does not show that a six-year plant is stronger than a three-year plant. Older plants are larger and their roots hold more dry matter, which is a yield point rather than a strength point.' },
        ],
      },
      {
        title: 'What matters more: the part of the plant',
        blocks: [
          { p: `“Kavalactone content is always higher in the roots than in the stumps and higher in the stumps than in the basal stems” (${L('simeoni', 'Siméoni and Lebot 2002')}). FAO/WHO says the same: the roots contain the highest concentration, decreasing towards the aerial parts (${L('fao', 'FAO/WHO')}).` },
          { p: 'That is the difference between Bay Kava’s three powders. [Waka](/products/waka) is lateral root. [Lawena](/products/lawena), also spelled lewena, is the basal stem. The [Whole Root Blend](/products/whole-root-blend) is both.' },
          { p: `Growing conditions matter too: the same study found content “greatly determined by the growing conditions” (${L('simeoni', 'Siméoni and Lebot 2002')}).` },
        ],
      },
      {
        title: 'Bay Kava’s plants',
        blocks: [
          { p: 'Bay Kava’s kava comes from plants aged over six years on the owner’s family farm in Fiji. That is older than the three years Fiji’s standard asks for. We have not published a lab report yet, so we do not put a kavalactone number on it.' },
        ],
      },
    ],
    faq: [
      { q: 'Which is stronger, waka or lawena?', a: `Published measurements put lateral roots (waka) above the stump and basal stem (lawena) for kavalactone content (${L('simeoni', 'Siméoni and Lebot 2002')}). Bay Kava describes its Waka as stronger and earthier and its Lawena as milder and smoother.` },
      { q: 'How old should kava be at harvest?', a: `Generally at least three years in Fiji (${L('standard', 'Fiji Kava Standard')}). Vanuatu’s 2002 Kava Act set three years for local sale and five for export (${L('vanuatu', 'Kava Act')}).` },
      { q: 'Does powder get stronger or weaker in storage?', a: `We found no published figure for how kavalactones change in stored powder. The guidance that exists is about keeping it dry: sealed, at 12% moisture or less, away from heat and humidity (${L('codex', 'Codex')}).` },
    ],
    sources: [S.standard, S.manual, S.vanuatu, S.simeoni, S.fao, S.codex],
    published: D,
    updated: D,
  },
  {
    slug: 'fiji-kava-vs-vanuatu-kava',
    title: 'Fiji kava vs Vanuatu kava: what is the difference?',
    eyebrow: 'Fiji vs Vanuatu',
    description:
      'How Fijian and Vanuatu kava differ in varieties, terminology, harvest-age rules, export law and how each is traditionally prepared, with sources.',
    answer:
      'Fiji and Vanuatu are the two major kava producers. Fiji recognises 13 kava varieties, sells kava by plant part (waka for roots, lewena or lawena for the rhizome) and works to a published standard. Vanuatu has far more named varieties, 29 noble names in the Codex list, and a Kava Act that bans the sale of non-noble kava and sets a minimum plant age. Fijian kava is prepared from dried, pounded root; in Vanuatu it is commonly made from fresh root.',
    audience: 'both',
    sections: [
      {
        title: 'Side by side',
        blocks: [
          {
            table: {
              head: ['', 'Fiji', 'Vanuatu'],
              rows: [
                ['Recognised varieties', `13 varieties, all suitable for drinking (${L('manual', 'Fiji Kava Quality Manual')}).`, `29 noble names in the Codex list (${L('codex', 'Codex')}); the Kava Act schedules noble, medicinal, two-day and wichmannii classes (${L('vanuatu', 'Kava Act')}).`],
                ['How it is sold', `By plant part: waka (roots) and lewena (rhizome chips) (${L('manual', 'Fiji Kava Quality Manual')}).`, `Export containers must show the variety, island of origin and plant part (${L('vanuatu', 'Kava Act')}).`],
                ['Rules', `A published standard: chemotype must start with 2, 4 and 6 in any order (${L('standard', 'Fiji Kava Standard')}).`, `A law: selling two-day or wichmannii kava is prohibited (${L('vanuatu', 'Kava Act')}).`],
                ['Minimum plant age', `Generally at least 3 years (${L('standard', 'Fiji Kava Standard')}).`, `3 years for local sale, 5 years for export, in the Act as enacted in 2002 (${L('vanuatu', 'Kava Act')}).`],
                ['Usual preparation', `Dried and pounded roots and sliced rhizome, mixed with water (${L('manual', 'Fiji Kava Quality Manual')}).`, `Commonly prepared from fresh rhizome and root (${L('fao', 'FAO/WHO')}).`],
                ['Typical strength of the drink', `0.5% to 1.0% weight to volume on most Pacific islands (${L('fao', 'FAO/WHO')}).`, `Up to 3% weight to volume (${L('fao', 'FAO/WHO')}).`],
              ],
            },
          },
        ],
      },
      {
        title: 'Fiji’s 13 varieties',
        blocks: [
          { p: `Yalu, Yonolulu, Qila balavu, Damu, Qila leka, Vula kasa leka, Vula kasa balavu, Dokobana vula, Matakaro leka, Matakaro balavu, Dokobana loa, Loa kasa leka and Loa kasa balavu (${L('manual', 'Fiji Kava Quality Manual')}, ${L('standard', 'Fiji Kava Standard')}).` },
          { p: `No single variety dominates Fijian production, and dried kava cannot be identified to variety by eye (${L('manual', 'Fiji Kava Quality Manual')}). That is why Fijian kava is usually described by plant part and island rather than by cultivar.` },
        ],
      },
      {
        title: 'Fijian terms',
        blocks: [
          {
            facts: [
              { label: 'Yaqona', value: 'The Fijian word for the kava drink' },
              { label: 'Waka', value: 'Lateral roots' },
              { label: 'Lewena / lawena', value: 'Rhizome or basal stem, sold as chips' },
              { label: 'Kasa', value: 'Stem. Low in kavalactones; not recommended for drinking' },
            ],
          },
          { p: `Definitions from the ${L('manual', 'Fiji Kava Quality Manual')}. Bay Kava spells the basal-stem cut “lawena”.` },
        ],
      },
      {
        title: 'Where Bay Kava fits',
        blocks: [
          { p: 'Bay Kava sells Fijian kava only, from one family farm: [Waka, Lawena and a Whole Root Blend](/shop/kava-root-powder), traditional grind, $60 per pound. We do not sell Vanuatu kava.' },
        ],
      },
    ],
    faq: [
      { q: 'Is Fiji kava noble?', a: `The Codex regional standard lists Fiji’s varieties among its noble examples, and the Fiji Kava Quality Manual says all 13 were “desirable and had chemotypes that made them suitable for consumption” (${L('codex', 'Codex')}, ${L('manual', 'Fiji Kava Quality Manual')}).` },
      { q: 'Is Vanuatu kava stronger than Fiji kava?', a: `The drink is typically mixed stronger in Vanuatu: up to 3% weight to volume against 0.5% to 1.0% on most Pacific islands (${L('fao', 'FAO/WHO')}). That describes how it is prepared. Kavalactone content of the root itself depends on variety, plant part and growing conditions.` },
      { q: 'What is tudei kava?', a: `“Two-day” kava is a class of non-noble varieties. Vanuatu’s Kava Act prohibits selling it for drinking, and the Codex standard excludes it (${L('vanuatu', 'Kava Act')}, ${L('codex', 'Codex')}).` },
    ],
    sources: [S.manual, S.standard, S.vanuatu, S.codex, S.fao, S.lebot2019],
    published: D,
    updated: D,
  },
  {
    slug: 'traditional-grind-vs-instant-kava',
    title: 'Traditional grind vs instant kava: which should I buy?',
    eyebrow: 'Traditional vs instant',
    description:
      'The practical difference between traditional-grind kava root and instant or micronized kava: what each is, what you need to prepare it, and what standards cover.',
    answer:
      'Traditional grind is dried kava root ground coarsely; you knead it in water inside a strainer bag and throw away the fibre. Instant kava is a powder made to stir straight into water with no straining. Traditional grind needs a strainer bag and a bowl, and it is the form the Codex kava standard covers: dried root powder, mixed with water and filtered, with nothing added. “Instant” and “micronized” have no official definition, so what you get depends on the seller. Bay Kava sells traditional grind only.',
    audience: 'home',
    sections: [
      {
        title: 'Side by side',
        blocks: [
          {
            table: {
              head: ['', 'Traditional grind', 'Instant or micronized'],
              rows: [
                ['What it is', `Dried root in powdered form (${L('codex', 'Codex')}).`, 'A seller’s term. No neutral definition exists; ask the seller how theirs is made.'],
                ['Preparation', `Mixed with water, kneaded and strained through cloth (${L('fao', 'FAO/WHO')}).`, 'Stirred into water. No straining.'],
                ['What you need', 'A fine strainer bag, a large bowl, water.', 'A cup and a spoon.'],
                ['Covered by the Codex kava standard', `Yes: fresh or dried roots, chips and powder, no additives (${L('codex', 'Codex')}).`, `Products made by drying a water extract fall under “kava extract” in the ${L('standard', 'Fiji Kava Standard')}, not under dried root.`],
                ['Sold by Bay Kava', 'Yes. Lawena, Waka and a Whole Root Blend at $60 per pound.', 'No.'],
              ],
            },
          },
        ],
      },
      {
        title: 'How traditional grind is prepared',
        blocks: [
          { p: `FAO/WHO describes the traditional method this way: “The mixture is agitated, and then strained through a cloth or bark filter into a communal bowl” (${L('fao', 'FAO/WHO')}). The Codex standard says dried kava powder “is mixed with potable water and may be filtered prior to consumption” (${L('codex', 'Codex')}).` },
          { p: 'Our bar’s five steps are on [how to make kava](/how-to-make-kava): measure, add water, knead, wring and strain, stir and serve.' },
        ],
      },
      {
        title: 'Choose traditional grind if',
        blocks: [
          { bullets: ['You want plain ground root with nothing added.', 'You do not mind kneading and straining it yourself.', 'You are making a bowl to share, the way a kava bar does.'] },
        ],
      },
      {
        title: 'Choose instant if',
        blocks: [
          { bullets: ['You want a single cup with no equipment.', 'You are travelling.', 'Bay Kava does not sell it. Sellers that do include [Kalm with Kava](https://kalmwithkava.com/product-category/loa-waka-kava/) and [Root of Happiness](https://rootofhappinesskava.com/pages/shop-kava).'] },
        ],
      },
    ],
    faq: [
      { q: 'Is micronized kava the same as instant kava?', a: 'Sellers use the two words differently, and no standard defines either. Ask whether the product is finely milled whole root or a dried water extract, and whether anything is added.' },
      { q: 'Can I drink traditional grind without straining?', a: 'It is made to be strained. The coarse root fibre is discarded after kneading; see [how to make kava](/how-to-make-kava).' },
      { q: 'What does medium grind mean?', a: 'It is another seller’s name for traditional grind: root ground coarsely enough to be kneaded and strained.' },
    ],
    sources: [S.codex, S.fao, S.standard],
    published: D,
    updated: D,
  },
  {
    slug: 'how-much-kava-powder-per-serving',
    title: 'How much kava powder do I use per serving?',
    eyebrow: 'Serving size',
    description:
      'There is no official kava serving size. These are the preparation ratios FAO/WHO reports for traditional kava, what the Codex standard requires on a label, and what US agencies say.',
    answer:
      'There is no official serving size for kava, and the FDA says no safe level of daily intake has been established. The ratios on record are descriptive. FAO/WHO reports traditional preparations of about 1.0 to 1.5 grams of root per 100 to 150 millilitres of water, and, for dried powder outside the Pacific, at least one tablespoon per cup soaked for about 30 minutes before straining. Most Pacific islands mix kava at 0.5% to 1.0% root to water by weight. Start weak, do not mix it with alcohol, and follow the directions on the bag.',
    audience: 'home',
    sections: [
      {
        title: 'Ratios reported by FAO/WHO',
        blocks: [
          {
            table: {
              head: ['Context', 'Ratio as reported'],
              rows: [
                ['Traditional ceremonial preparation', '1.0–1.5 g of fresh or dried root to 100–150 mL of water or coconut milk'],
                ['Dried powder, outside the Pacific', 'At least one tablespoon per cup, soaked for about 30 minutes, then strained through cloth'],
                ['Most Pacific islands', '0.5% to 1.0% weight to volume'],
                ['Vanuatu', 'Up to 3% weight to volume'],
              ],
            },
          },
          { p: `All four figures are from the ${L('fao', 'FAO/WHO 2016 technical report')}. They describe how kava is made. They are not recommendations, and the report itself notes that variability makes it hard to relate intake to effects.` },
          { p: 'To turn a percentage into a recipe: 1% weight to volume is 10 grams of powder per litre of water.' },
        ],
      },
      {
        title: 'What official sources say',
        blocks: [
          {
            bullets: [
              'FDA: “no safe level of daily dietary exposure to kava or its components has been established” (FDA letter of July 5, 2024, which the ' + L('cdph', 'California Department of Public Health') + ' cites).',
              `Codex: a kava label must carry numbered preparation steps, starting with using only potable water. It sets no quantities (${L('codex', 'Codex')}).`,
              `NIH: “Kava should not be used together with other substances that have sedative effects, such as benzodiazepines or alcohol” (${L('nccih', 'NCCIH')}).`,
              `NIH: if you take any medicine, are pregnant or breastfeeding, or have a liver condition, talk with your health care provider first (${L('nccih', 'NCCIH')}).`,
              `Australia requires kava labels to say “use in moderation” and “may cause drowsiness” (${L('fsanz', 'FSANZ')}).`,
            ],
          },
        ],
      },
      {
        title: 'Bay Kava’s method',
        blocks: [
          { p: 'Our bar’s steps for traditional grind are on [how to make kava](/how-to-make-kava). Kava settles, so stir before every pour. Bay Kava sells [1 lb and ½ lb bags](/shop/kava-root-powder); one pound is 454 grams.' },
        ],
      },
    ],
    faq: [
      { q: 'How many servings are in a pound of kava?', a: 'It depends on how strong you mix it. A pound is 454 grams. At 1% weight to volume that makes about 45 litres; at 3% about 15 litres. There is no official serving size to divide by.' },
      { q: 'Is there a maximum amount of kava per day?', a: `No US agency has set one. FAO/WHO’s harm-minimisation advice includes “discouraging heavy consumption of kava beverage” (${L('fao', 'FAO/WHO')}). This page is not medical advice.` },
      { q: 'How much water do I use?', a: `Work back from the ratio: for a 1% mix, one litre of water per 10 grams of powder. The reported range runs from 0.5% to 3% (${L('fao', 'FAO/WHO')}).` },
    ],
    sources: [S.fao, S.codex, S.nccih, S.cdph, S.fsanz],
    published: D,
    updated: D,
  },
  {
    slug: 'how-to-tell-kava-is-not-mixed-with-kratom',
    title: 'How can I tell kava is not mixed with kratom?',
    eyebrow: 'Kava and kratom',
    description:
      'Kava and kratom are different plants. How to check that a kava product, or a kava bar, is kava only: the ingredient list, the product type, the lab test to ask for.',
    answer:
      'Kava and kratom are different plants. Kava is the root of Piper methysticum, a pepper; kratom is the leaf of Mitragyna speciosa, a tree. Plain ground kava root should list one ingredient, kava root, and the Codex kava standard permits no additives. To check a product: read the ingredient list, be wary of shots, extracts and blends, and ask the seller for a lab test that screens for mitragynine and 7-hydroxymitragynine, kratom’s marker compounds. A standard kavalactone certificate does not test for kratom.',
    audience: 'both',
    sections: [
      {
        title: 'Two different plants',
        blocks: [
          {
            table: {
              head: ['', 'Kava', 'Kratom'],
              rows: [
                ['Plant', `Piper methysticum, a member of the pepper family (${L('nccih', 'NCCIH')}).`, `Mitragyna speciosa, a tree native to Southeast Asia (${L('nida', 'NIDA')}).`],
                ['Part used', 'Root and rhizome.', 'Leaf.'],
                ['Main compounds', `Kavalactones (${L('dea', 'DEA')}).`, `Mitragynine and 7-hydroxymitragynine (${L('nida', 'NIDA')}).`],
                ['US federal position', `Sold as a dietary supplement (${L('nccih', 'NCCIH')}).`, `“Not lawfully marketed in the U.S. as a drug product, a dietary supplement, or a food additive in conventional food” (${L('fdaKratom', 'FDA')}).`],
              ],
            },
          },
          { p: `The two are often sold by the same outlets (${L('dea', 'DEA')}), and the CDC has reported a rise in poison-centre calls about products that combine them (${L('cdc', 'CDC MMWR, April 2026')}). That is why it is worth checking.` },
        ],
      },
      {
        title: 'Five checks',
        blocks: [
          {
            bullets: [
              '1. Read the ingredient list. Ground kava root should say kava root, Piper methysticum, and nothing else. Look for “kratom”, “Mitragyna speciosa”, “mitragynine” or “7-OH”.',
              '2. Look at the product type. Take more care with shots, tonics, extracts and capsules, which have longer ingredient lists than a bag of ground root.',
              `3. Check it against the standard. The Codex kava standard says “no additives are permitted” and that kava products must “have no intentional adulteration” (${L('codex', 'Codex')}).`,
              '4. Ask for a lab test that screens for mitragynine and 7-hydroxymitragynine. A kavalactone certificate alone does not look for them. We found no official published method for this, so ask the lab what it tested and how.',
              '5. At a bar, ask what is in the drink. Directories such as [KavaFam](https://kavafam.com) label each bar as kava only or kava plus kratom.',
            ],
          },
        ],
      },
      {
        title: 'What Bay Kava sells',
        blocks: [
          {
            facts: [
              { label: 'Ingredients', value: 'Kava root (Piper methysticum)' },
              { label: 'Format', value: 'Traditional grind root powder only' },
              { label: 'Kratom', value: 'Not sold' },
              { label: 'Source', value: 'One family farm in Fiji, shipped as whole root and ground in San Bruno' },
              { label: 'Lab report', value: 'Not published yet' },
            ],
          },
          { p: 'Kava Bar in San Bruno is listed on KavaFam as a [kava-only bar](https://kavafam.com/bars/kava-bar-san-bruno-ca).' },
        ],
      },
    ],
    faq: [
      { q: 'Is kava the same as kratom?', a: `No. They are unrelated plants with different compounds. Kava is a pepper-family root (${L('nccih', 'NCCIH')}); kratom is a tree leaf whose compounds act on the same receptors as opioid drugs (${L('fdaKratom', 'FDA')}).` },
      { q: 'What else can kava be mixed with?', a: `The adulteration that kava standards document is with the wrong plant parts or varieties: stems, leaves and peelings, non-noble varieties, or a look-alike plant called false kava (${L('codex', 'Codex')}, ${L('manual', 'Fiji Kava Quality Manual')}).` },
      { q: 'Does California allow kratom?', a: 'California’s Department of Public Health says kratom products are unsafe and unlawful to sell for consumption ([CDPH, About Kratom](https://www.cdph.ca.gov/Programs/CEH/DFDCS/Pages/FDBPrograms/FoodSafetyProgram/AboutKratom.aspx)).' },
    ],
    sources: [S.nccih, S.nida, S.fdaKratom, S.dea, S.cdc, S.codex, S.manual],
    published: D,
    updated: D,
  },
]
