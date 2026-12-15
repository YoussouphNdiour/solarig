// Pages « zone d'intervention » : une page par ville, destinées à la recherche (Google, assistants IA) et NON liées depuis le site.
// Elles figurent au plan du site (sitemap.xml) et dans llms.txt. Chaque page porte un contexte local propre ; aucune agence n'est inventée.
import { company, t } from './data.mjs';
import { icon, waLink, esc } from './layout.mjs';
import { kicker, faqGroups, ctaBand } from './components.mjs';

// agence la plus proche : 0 Dakar, 1 Thiès, 2 Tivaouane (indicatif, selon la région)
const Z = [
  { slug: 'touba', city: 'Touba', region: 'Diourbel', ag: 2,
    ctx: ['Touba est une très grande agglomération où la demande en eau est permanente et où chaque forage compte. Le pompage solaire y remplace le gasoil et ses pannes.', 'Touba is a very large urban area where water demand never stops and every borehole counts. Solar pumping replaces diesel and its breakdowns there.'],
    needs: [[['Forages à forte demande', 'High-demand boreholes'], ['Pompes immergées hybrides AC/DC et grands débits pour alimenter réservoirs et châteaux d’eau.', 'Hybrid AC/DC submersible pumps and high flow rates to feed tanks and water towers.']], [['Eau chaude et froid', 'Hot water and cooling'], ['Chauffe-eau solaires, frigos et congélateurs solaires pour commerces et grandes concessions.', 'Solar water heaters, fridges and freezers for shops and large compounds.']], [['Éclairage sans réseau', 'Lighting without the grid'], ['Projecteurs et lampadaires solaires pour cours, parkings et ruelles.', 'Solar floodlights and street lights for yards, car parks and lanes.']]],
    faq: ['Peut-on équiper un forage existant à Touba en solaire ?', 'Can an existing borehole in Touba be converted to solar?', 'Oui, dans la plupart des cas : nous relevons le débit et le niveau d’eau, puis nous remplaçons le groupe électrogène par un champ solaire et une pompe adaptée.', 'Yes, in most cases: we record the flow and water level, then replace the generator with a solar array and a suitable pump.'] },
  { slug: 'kaolack', city: 'Kaolack', region: 'Kaolack', ag: 1,
    ctx: ['Au cœur du bassin arachidier et aux portes du Saloum, Kaolack associe agriculture, commerce et eaux souterraines de qualité variable. Le solaire alimente forages, périmètres et commerces.', 'In the heart of the groundnut basin and at the gateway to the Saloum, Kaolack combines farming, trade and groundwater of varying quality. Solar powers boreholes, farm plots and shops.'],
    needs: [[['Forages agricoles', 'Farm boreholes'], ['Pompage solaire pour cultures, bassins et abreuvement du bétail.', 'Solar pumping for crops, basins and livestock watering.']], [['Qualité de l’eau', 'Water quality'], ['Dans le Saloum, l’eau de certains forages est chargée en sel : nous vérifions la compatibilité de la pompe et des colonnes.', 'In the Saloum, the water in some boreholes is salty: we check pump and column pipe compatibility.']], [['Commerces et entrepôts', 'Shops and warehouses'], ['Installations solaires hybrides, froid solaire et protections électriques.', 'Hybrid solar installations, solar cooling and electrical protection.']]],
    faq: ['Mon forage à Kaolack a une eau salée : le solaire est-il possible ?', 'My borehole in Kaolack has salty water: is solar possible?', 'Le solaire alimente la pompe, mais l’eau salée demande des matériaux adaptés. Indiquez-nous la qualité de l’eau : nous recommandons une pompe et des colonnes compatibles.', 'Solar powers the pump, but salty water needs suitable materials. Tell us the water quality: we recommend a compatible pump and pipes.'] },
  { slug: 'mbour', city: 'Mbour', region: 'Thiès', ag: 1,
    ctx: ['Sur la Petite-Côte, Mbour réunit hôtels, résidences, commerces de pêche et jardins. Eau chaude, froid, piscines et pompage y gagnent à passer au solaire.', 'On the Petite-Côte, Mbour brings together hotels, residences, fishing businesses and gardens. Hot water, cooling, pools and pumping all gain from going solar.'],
    needs: [[['Hôtels et résidences', 'Hotels and residences'], ['Chauffe-eau solaires de 100 à 300 litres et installations hybrides avec batteries.', '100 to 300 litre solar water heaters and hybrid installations with batteries.']], [['Pêche et commerce', 'Fishing and trade'], ['Congélateurs et frigos solaires pour conserver le poisson sans groupe électrogène.', 'Solar freezers and fridges to keep fish without a generator.']], [['Piscines et jardins', 'Pools and gardens'], ['Pompe solaire piscine hybride 1 500 W et pompes de surface pour l’arrosage.', 'Hybrid 1,500 W solar pool pump and surface pumps for watering.']]],
    faq: ['Installez-vous des chauffe-eau solaires pour un hôtel à Mbour ?', 'Do you install solar water heaters for a hotel in Mbour?', 'Oui : nous dimensionnons le nombre de ballons selon l’occupation et posons les chauffe-eau solaires SOLARIG de 100 à 300 litres.', 'Yes: we size the number of tanks according to occupancy and install SOLARIG solar water heaters from 100 to 300 litres.'] },
  { slug: 'saint-louis', city: 'Saint-Louis', region: 'Saint-Louis', ag: 2,
    ctx: ['Entre fleuve Sénégal et océan, Saint-Louis vit de la pêche, du tourisme et de l’irrigation. Le froid solaire, le pompage et l’éclairage autonome y répondent à des besoins quotidiens.', 'Between the Senegal river and the ocean, Saint-Louis lives from fishing, tourism and irrigation. Solar cooling, pumping and stand-alone lighting meet everyday needs there.'],
    needs: [[['Froid pour la pêche', 'Cooling for fishing'], ['Congélateurs solaires et installations hybrides pour mareyeurs et restaurants.', 'Solar freezers and hybrid installations for fish traders and restaurants.']], [['Pompage près du fleuve', 'Pumping near the river'], ['Pompes de surface solaires pour irriguer à partir d’un cours d’eau ou d’un bassin.', 'Solar surface pumps to irrigate from a river or basin.']], [['Éclairage extérieur', 'Outdoor lighting'], ['Projecteurs solaires IP67 pour quais, cours et parkings.', 'IP67 solar floodlights for quays, yards and car parks.']]],
    faq: ['Peut-on pomper l’eau du fleuve avec une pompe solaire ?', 'Can river water be pumped with a solar pump?', 'Oui, une pompe de surface solaire convient pour aspirer sur quelques mètres depuis un cours d’eau ou un bassin. Nous vérifions la hauteur d’aspiration avant de recommander.', 'Yes, a solar surface pump suits drawing water over a few metres from a river or basin. We check the suction height before recommending.'] },
  { slug: 'richard-toll', city: 'Richard-Toll', region: 'Saint-Louis', ag: 2,
    ctx: ['Richard-Toll est au cœur du delta, zone d’agriculture irriguée et de grandes exploitations. Le pompage solaire de surface et la maîtrise de l’eau y sont stratégiques.', 'Richard-Toll lies at the heart of the delta, an area of irrigated farming and large holdings. Solar surface pumping and water control are strategic there.'],
    needs: [[['Irrigation à partir du fleuve', 'Irrigation from the river'], ['Pompes de surface solaires dimensionnées sur le débit et la hauteur manométrique du site.', 'Solar surface pumps sized on the site’s flow and head.']], [['Vannes connectées', 'Connected valves'], ['Ouverture et fermeture à distance des parcelles pour irriguer sans se déplacer.', 'Remote opening and closing of plots to irrigate without travelling.']], [['Surveillance des parcelles', 'Plot monitoring'], ['Caméras solaires autonomes pour surveiller pompes, stocks et périmètres.', 'Stand-alone solar cameras to monitor pumps, stocks and perimeters.']]],
    faq: ['Quelle pompe solaire pour irriguer un périmètre à Richard-Toll ?', 'Which solar pump to irrigate a plot in Richard-Toll?', 'Pour une eau proche de la surface, une pompe de surface solaire convient ; pour un forage profond, une pompe immergée. Nous la dimensionnons d’après la surface irriguée.', 'For water near the surface a solar surface pump suits; for a deep borehole, a submersible pump. We size it on the irrigated area.'] },
  { slug: 'ziguinchor', city: 'Ziguinchor', region: 'Ziguinchor', ag: 0,
    ctx: ['En Casamance, Ziguinchor profite d’une eau souvent plus proche de la surface et d’une agriculture variée. Le solaire y alimente pompes, chauffe-eau et commerces loin du réseau.', 'In the Casamance, Ziguinchor often enjoys water closer to the surface and varied farming. Solar powers pumps, water heaters and shops far from the grid.'],
    needs: [[['Puits et forages peu profonds', 'Shallow wells and boreholes'], ['Pompes solaires DC et pompes de surface pour riz, maraîchage et vergers.', 'DC solar pumps and surface pumps for rice, vegetables and orchards.']], [['Hébergement et restauration', 'Lodging and catering'], ['Chauffe-eau solaires, frigos et congélateurs solaires.', 'Solar water heaters, fridges and freezers.']], [['Installations hybrides', 'Hybrid installations'], ['Panneaux, onduleurs hybrides et batteries pour maisons et activités.', 'Panels, hybrid inverters and batteries for homes and businesses.']]],
    faq: ['Livrez-vous du matériel solaire en Casamance ?', 'Do you deliver solar equipment in the Casamance?', 'Oui, nous livrons sur site depuis nos agences. Précisez votre localité et le matériel souhaité dans la demande de devis.', 'Yes, we deliver to site from our offices. State your location and the equipment you want in the quote request.'] },
  { slug: 'kolda', city: 'Kolda', region: 'Kolda', ag: 0,
    ctx: ['À Kolda, villages et exploitations sont souvent loin du réseau : l’eau, la lumière et le froid dépendent du solaire. Un forage solaire bien dimensionné change le quotidien.', 'In Kolda, villages and farms are often far from the grid: water, light and cooling depend on solar. A well-sized solar borehole changes everyday life.'],
    needs: [[['Forages villageois', 'Village boreholes'], ['Pompage solaire avec réservoir ou château d’eau pour puiser le jour et distribuer jour et nuit.', 'Solar pumping with a tank or water tower to pump by day and supply day and night.']], [['Élevage et cultures', 'Livestock and crops'], ['Abreuvement du bétail et irrigation de petites parcelles.', 'Livestock watering and irrigation of small plots.']], [['Éclairage hors réseau', 'Off-grid lighting'], ['Projecteurs et lampadaires solaires pour places et écoles.', 'Solar floodlights and street lights for squares and schools.']]],
    faq: ['Faut-il des batteries pour un forage solaire à Kolda ?', 'Does a solar borehole in Kolda need batteries?', 'En général non : le soleil alimente la pompe, l’eau est stockée dans un réservoir. Les batteries ne servent que pour d’autres usages ou le pompage de nuit.', 'Generally not: the sun powers the pump and water is stored in a tank. Batteries are only for other uses or night pumping.'] },
  { slug: 'tambacounda', city: 'Tambacounda', region: 'Tambacounda', ag: 0,
    ctx: ['Tambacounda est la plus vaste région du pays : villages dispersés, réseau limité, forts besoins en eau et en énergie. SOLARIG a déjà équipé l’agence CBAO de Kidira, dans la région, d’une centrale de 35 kWc.', 'Tambacounda is the country’s largest region: scattered villages, a limited grid, strong water and energy needs. SOLARIG has already equipped the CBAO branch in Kidira, in the region, with a 35 kWp plant.'],
    needs: [[['Centrales professionnelles', 'Professional plants'], ['Centrales hybrides avec onduleur d’injection et batteries lithium, comme à Kidira.', 'Hybrid plants with injection inverter and lithium batteries, as in Kidira.']], [['Forages isolés', 'Remote boreholes'], ['Pompage solaire autonome pour villages et élevages éloignés.', 'Stand-alone solar pumping for remote villages and livestock.']], [['Froid et éclairage', 'Cooling and lighting'], ['Frigos, congélateurs et projecteurs solaires sans réseau.', 'Solar fridges, freezers and floodlights with no grid.']]],
    faq: ['Avez-vous une référence à Tambacounda ?', 'Do you have a reference in the Tambacounda region?', 'Oui : l’agence CBAO de Kidira (35 kWc, onduleur hybride 5 kW, onduleur d’injection 30 kW, 2 batteries lithium de 10 kWh).', 'Yes: the CBAO branch in Kidira (35 kWp, 5 kW hybrid inverter, 30 kW injection inverter, 2 lithium batteries of 10 kWh).'] },
  { slug: 'kedougou', city: 'Kédougou', region: 'Kédougou', ag: 0,
    ctx: ['Kédougou, à l’est, est une zone minière et frontalière où l’énergie fiable est précieuse. SOLARIG y a installé la centrale solaire de l’agence CBAO : 40 kWc avec stockage lithium.', 'Kédougou, in the east, is a mining and border area where reliable energy is valuable. SOLARIG installed the solar plant of the CBAO branch there: 40 kWp with lithium storage.'],
    needs: [[['Centrales pour entreprises', 'Plants for businesses'], ['Onduleur hybride, onduleur d’injection et batteries lithium pour sécuriser l’activité.', 'Hybrid inverter, injection inverter and lithium batteries to secure operations.']], [['Pompage et eau', 'Pumping and water'], ['Forages solaires pour campements, villages et exploitations.', 'Solar boreholes for camps, villages and farms.']], [['Surveillance', 'Monitoring'], ['Caméras solaires autonomes pour sites isolés.', 'Stand-alone solar cameras for remote sites.']]],
    faq: ['Quelle installation avez-vous réalisée à Kédougou ?', 'What installation did you carry out in Kédougou?', 'La centrale de l’agence CBAO : 40 kWc, onduleur hybride 5 kW, onduleur d’injection 30 kW, 2 batteries lithium de 10 kWh et accessoires de connexion.', 'The CBAO branch plant: 40 kWp, 5 kW hybrid inverter, 30 kW injection inverter, 2 lithium batteries of 10 kWh and connection accessories.'] },
  { slug: 'matam', city: 'Matam', region: 'Matam', ag: 2,
    ctx: ['Dans la vallée du fleuve, Matam combine élevage, cultures de décrue et villages éloignés. Le pompage solaire donne de l’eau sans carburant à convoyer.', 'In the river valley, Matam combines livestock, flood-recession crops and remote villages. Solar pumping provides water with no fuel to haul.'],
    needs: [[['Abreuvement du bétail', 'Livestock watering'], ['Forages et pompes solaires avec abreuvoirs et réservoirs.', 'Boreholes and solar pumps with troughs and tanks.']], [['Cultures irriguées', 'Irrigated crops'], ['Pompes de surface solaires et vannes connectées pour les parcelles.', 'Solar surface pumps and connected valves for plots.']], [['Villages', 'Villages'], ['Éclairage et eau chaude solaires, protections électriques.', 'Solar lighting and hot water, electrical protection.']]],
    faq: ['Peut-on suivre un pompage à distance à Matam ?', 'Can pumping be monitored remotely in Matam?', 'Oui : avec des vannes connectées et des caméras solaires, vous suivez et commandez le site sans vous déplacer, selon la couverture réseau.', 'Yes: with connected valves and solar cameras you monitor and control the site without travelling, depending on network coverage.'] },
  { slug: 'louga', city: 'Louga', region: 'Louga', ag: 2,
    ctx: ['La région de Louga est une zone d’élevage et de maraîchage. SOLARIG y a installé à Keur Momar Sarr une pompe de surface de 22 kW alimentée par 54 panneaux de 690 W (37,26 kWc).', 'The Louga region is a livestock and market-gardening area. SOLARIG installed a 22 kW surface pump there in Keur Momar Sarr, powered by 54 panels of 690 W (37.26 kWp).'],
    needs: [[['Pompes de surface de forte puissance', 'High-power surface pumps'], ['Référence 22 kW à Keur Momar Sarr, dimensionnée sur le débit voulu.', '22 kW reference in Keur Momar Sarr, sized on the flow wanted.']], [['Élevage', 'Livestock'], ['Forages solaires pour l’abreuvement des troupeaux.', 'Solar boreholes for watering herds.']], [['Maraîchage', 'Market gardening'], ['Pompage solaire et irrigation pilotée à distance.', 'Solar pumping and remotely controlled irrigation.']]],
    faq: ['Quelle référence avez-vous dans la région de Louga ?', 'What reference do you have in the Louga region?', 'À Keur Momar Sarr : une pompe de surface de 22 kW alimentée par 54 panneaux solaires de 690 W, soit 37,26 kWc.', 'In Keur Momar Sarr: a 22 kW surface pump powered by 54 solar panels of 690 W, i.e. 37.26 kWp.'] },
  { slug: 'diourbel', city: 'Diourbel', region: 'Diourbel', ag: 1,
    ctx: ['Au centre du bassin arachidier, Diourbel mêle cultures, élevage et commerce de proximité. Le solaire y réduit la facture et sécurise l’eau.', 'In the middle of the groundnut basin, Diourbel combines crops, livestock and local trade. Solar cuts the bill and secures water there.'],
    needs: [[['Forages et irrigation', 'Boreholes and irrigation'], ['Pompes solaires immergées ou de surface selon la profondeur de l’eau.', 'Submersible or surface solar pumps depending on water depth.']], [['Commerces', 'Shops'], ['Installations solaires, frigos solaires et protections.', 'Solar installations, solar fridges and protection.']], [['Maisons', 'Homes'], ['Installations hybrides avec batteries pour les coupures.', 'Hybrid installations with batteries for outages.']]],
    faq: ['Quelle est la première étape pour un projet à Diourbel ?', 'What is the first step for a project in Diourbel?', 'Une demande de devis avec votre localité, votre besoin et, pour un forage, la profondeur : nous organisons la visite technique.', 'A quote request with your location, your need and, for a borehole, the depth: we arrange the technical visit.'] },
  { slug: 'fatick', city: 'Fatick', region: 'Fatick', ag: 1,
    ctx: ['Entre Sine et Saloum, Fatick compte des terres parfois salées et des îles éloignées du réseau. Le solaire autonome y est souvent la solution la plus simple.', 'Between the Sine and Saloum, Fatick has partly salty land and islands far from the grid. Stand-alone solar is often the simplest solution there.'],
    needs: [[['Eau et salinité', 'Water and salinity'], ['Choix de pompes et colonnes adaptés à une eau chargée, après vérification du forage.', 'Choice of pumps and pipes suited to loaded water, after checking the borehole.']], [['Sites isolés', 'Remote sites'], ['Installations solaires autonomes avec batteries lithium.', 'Stand-alone solar installations with lithium batteries.']], [['Pêche et conservation', 'Fishing and preservation'], ['Congélateurs solaires pour les produits de la mer.', 'Solar freezers for seafood.']]],
    faq: ['Le solaire fonctionne-t-il sur une île du Saloum ?', 'Does solar work on an island in the Saloum?', 'Oui, une installation autonome avec batteries fonctionne hors réseau. Nous étudions la consommation puis dimensionnons panneaux, onduleur et stockage.', 'Yes, a stand-alone installation with batteries works off-grid. We study consumption then size panels, inverter and storage.'] },
  { slug: 'rufisque', city: 'Rufisque', region: 'Dakar', ag: 0,
    ctx: ['Rufisque, aux portes de Dakar, touche les Niayes maraîchères et une banlieue en pleine croissance. Pompage, chauffe-eau et installations résidentielles y sont très demandés.', 'Rufisque, on the edge of Dakar, borders the market-gardening Niayes and a fast-growing suburb. Pumping, water heaters and residential installations are in high demand there.'],
    needs: [[['Maraîchage des Niayes', 'Niayes market gardening'], ['Pompes solaires et pompes de surface pour puits et forages peu profonds.', 'Solar pumps and surface pumps for shallow wells and boreholes.']], [['Maisons et villas', 'Homes and villas'], ['Installations hybrides, chauffe-eau solaires et protections électriques.', 'Hybrid installations, solar water heaters and electrical protection.']], [['Commerces', 'Shops'], ['Froid solaire et éclairage extérieur.', 'Solar cooling and outdoor lighting.']]],
    faq: ['Votre agence de Dakar peut-elle servir Rufisque ?', 'Can your Dakar office serve Rufisque?', 'Oui : l’agence de Dakar (HLM 5) organise les visites et les livraisons vers Rufisque et la banlieue.', 'Yes: the Dakar office (HLM 5) arranges visits and deliveries to Rufisque and the suburbs.'] },
];

const img = ['thiambene-3', 'champ-afriagro', 'afriagro-2', 'thiambene-tete-forage', 'afriagro-6', 'thiambene-pose-panneau'];
const pick = (a) => (lang_ === 'en' ? a[1] : a[0]);
let lang_ = 'fr';

export const zonePages = (lang) => {
  lang_ = lang;
  return Z.map((z, i) => {
    const ag = company.agencies[z.ag];
    const file = `forage-pompage-solaire-${z.slug}.html`;
    const faq = [
      [t(`Intervenez-vous à ${z.city} ?`, `Do you work in ${z.city}?`), t(`Oui. SOLARIG intervient à ${z.city} (région de ${z.region}) depuis son agence de ${ag.city} : étude, fourniture et installation de forage solaire, de pompage solaire et d'énergie solaire. Précisez votre localité dans la demande de devis.`, `Yes. SOLARIG works in ${z.city} (${z.region} region) from its ${ag.city} office: study, supply and installation of solar boreholes, solar pumping and solar energy. State your location in the quote request.`)],
      [t(`Combien coûte un forage solaire à ${z.city} ?`, `How much does a solar borehole cost in ${z.city}?`), t("Le prix dépend de la profondeur, du débit voulu et de la pompe retenue. Demandez un devis gratuit : nous répondons après étude, avec la disponibilité et les conditions.", 'The price depends on depth, the flow wanted and the pump chosen. Request a free quote: we reply after a study, with availability and terms.')],
      [t(z.faq[0], z.faq[1]).toString(), t(z.faq[2], z.faq[3])],
    ];
    return { file, z, ag, faq, image: img[i % img.length],
      title: t(`Forage et pompage solaire à ${z.city} : pompes, installation | SOLARIG`, `Solar borehole and pumping in ${z.city}: pumps, installation | SOLARIG`),
      description: t(`Forage solaire et pompage solaire à ${z.city} (${z.region}) : pompes immergées et de surface, panneaux, chauffe-eau, froid solaire. Étude, fourniture et installation par SOLARIG. Devis gratuit.`, `Solar borehole and solar pumping in ${z.city} (${z.region}): submersible and surface pumps, panels, water heaters, solar cooling. Study, supply and installation by SOLARIG. Free quote.`),
    };
  });
};

export const zoneLd = (p) => JSON.stringify([
  { '@context': 'https://schema.org', '@type': 'Service', name: `${t('Forage et pompage solaire à', 'Solar borehole and pumping in')} ${p.z.city}`, serviceType: t('Forage solaire, pompage solaire, installation solaire', 'Solar borehole, solar pumping, solar installation'), provider: { '@id': `${company.url}/#organization` }, areaServed: { '@type': 'City', name: p.z.city, containedInPlace: { '@type': 'AdministrativeArea', name: `${t('Région de', 'Region of')} ${p.z.region}`, containedInPlace: { '@type': 'Country', name: 'Sénégal' } } }, availableChannel: { '@type': 'ServiceChannel', servicePhone: company.phone, serviceUrl: `${company.url}/contact.html` } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
]);

export function zoneBody(p, { pageHero }) {
  const { z, ag } = p;
  const wa = waLink(t(`Bonjour SOLARIG, je souhaite un devis pour un forage ou un pompage solaire à ${z.city}.`, `Hello SOLARIG, I would like a quote for a solar borehole or pumping in ${z.city}.`));
  return `${pageHero({ kickerText: `${t('Zone d’intervention', 'Service area')} · ${z.region}`, title: `${t('Forage et pompage solaire à', 'Solar borehole and pumping in')} ${z.city}`, lead: t(z.ctx[0], z.ctx[1]), image: p.image, alt: `${t('Forage et pompage solaire à', 'Solar borehole and pumping in')} ${z.city}`, actions: false })}
<section class="section">
  <div class="wrap">
    ${kicker(t('En bref', 'In short'))}
    <h2>${t(`SOLARIG à ${z.city} : l’essentiel.`, `SOLARIG in ${z.city}: the essentials.`)}</h2>
    <ul class="check-list">
      <li>${icon('check')}${t(`Forage solaire, pompage solaire et énergie solaire à ${z.city} et dans la région de ${z.region}.`, `Solar borehole, solar pumping and solar energy in ${z.city} and the ${z.region} region.`)}</li>
      <li>${icon('check')}${t(`Intervention depuis l’agence de ${ag.city}${ag.address ? ` (${ag.address})` : ''} ; livraison du matériel sur site.`, `Operating from the ${ag.city} office${ag.address ? ` (${ag.address})` : ''}; equipment delivered to site.`)}</li>
      <li>${icon('check')}${t('Pompes immergées hybrides AC/DC et DC, pompes de forage, pompes de surface, câbles submersibles, colonnes PVC, panneaux bifaciaux.', 'Hybrid AC/DC and DC submersible pumps, borehole pumps, surface pumps, submersible cables, PVC pipes, bifacial panels.')}</li>
      <li>${icon('check')}${t('Devis gratuit après étude : WhatsApp ou formulaire, réponse avec disponibilité et conditions.', 'Free quote after a study: WhatsApp or form, with availability and terms in the reply.')}</li>
    </ul>
    <div class="btn-row"><a class="btn btn-primary" href="${wa}" target="_blank" rel="noopener">${icon('chat')} ${t('Demander un devis sur WhatsApp', 'Request a quote on WhatsApp')}</a><a class="btn btn-outline" href="contact.html#devis">${t('Formulaire de devis', 'Quote form')}</a></div>
  </div>
</section>
<section class="section section-mist">
  <div class="wrap">
    ${kicker(t('Besoins locaux', 'Local needs'))}
    <h2>${t(`Ce que le solaire change à ${z.city}.`, `What solar changes in ${z.city}.`)}</h2>
    <ul class="city-highlights">${z.needs.map(([h, d]) => `<li><h3>${icon('check')}${esc(t(h[0], h[1]))}</h3><p>${esc(t(d[0], d[1]))}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="section">
  <div class="wrap faq-wrap">${faqGroups([{ title: t(`Forage et pompage solaire à ${z.city} : vos questions`, `Solar borehole and pumping in ${z.city}: your questions`), items: p.faq }])}
    <p class="fineprint">${t('SOLARIG Technology · RCCM', 'SOLARIG Technology · RCCM')} ${company.rccm} · ${company.phone} · ${company.email}</p>
  </div>
</section>
${ctaBand()}`;
}

// Page-pivot « Zones d'intervention » : liée depuis le pied de page, elle relie les pages ville (aucune page orpheline).
export function zonesHubBody({ pageHero }, pages) {
  const ags = company.agencies;
  return `${pageHero({ kickerText: t('Zones d’intervention', 'Service areas'), title: t('Forage et pompage solaire partout au Sénégal.', 'Solar borehole and pumping across Senegal.'), lead: t("SOLARIG intervient depuis ses agences de Dakar, Thiès et Tivaouane et livre le matériel sur site. Trouvez votre ville et demandez un devis gratuit.", 'SOLARIG operates from its offices in Dakar, Thiès and Tivaouane and delivers equipment to site. Find your city and request a free quote.'), image: 'thiambene-3', alt: t('Champ solaire d’un forage installé par SOLARIG', 'Solar array of a borehole installed by SOLARIG'), crumbs: [[t('Zones d’intervention', 'Service areas')]], actions: true })}
<section class="section">
  <div class="wrap">
    ${kicker(t('Nos agences', 'Our offices'))}
    <h2>${t('Trois agences, tout le pays.', 'Three offices, the whole country.')}</h2>
    <ul class="focus-grid">${ags.map((a) => `<li><a class="focus-card" href="${a.id}.html">${icon('pin')}<strong>${a.city}</strong><span>${esc(a.address || t('Agence de', 'Office in') + ' ' + a.city)}</span><em>${t('Voir l’agence', 'See the office')} ${icon('arrow')}</em></a></li>`).join('')}</ul>
  </div>
</section>
<section class="section section-mist">
  <div class="wrap">
    ${kicker(t('Villes et régions', 'Cities and regions'))}
    <h2>${t('Forage solaire, pompage solaire et énergie solaire par ville.', 'Solar borehole, solar pumping and solar energy by city.')}</h2>
    <ul class="focus-grid">${pages.map((p) => `<li><a class="focus-card" href="${p.file}">${icon('drop')}<strong>${p.z.city}</strong><span>${esc(t('Région de', 'Region of'))} ${esc(p.z.region)} · ${t('intervention depuis', 'from')} ${p.ag.city}</span><em>${t('Découvrir', 'Discover')} ${icon('arrow')}</em></a></li>`).join('')}</ul>
    <p class="fineprint">${t('Votre localité n’est pas listée ? Écrivez-nous : nous intervenons dans tout le Sénégal.', 'Your town is not listed? Write to us: we operate across Senegal.')}</p>
  </div>
</section>
${ctaBand()}`;
}
