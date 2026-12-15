// Pages SEO par gamme : chauffe-eau, froid, éclairage, climatisation, pompe immergée.
// Seuls des faits SOLARIG vérifiés (catalogue, réalisations) sont cités ; les explications générales restent sans chiffre non vérifié.
import { products, projects, t } from './data.mjs';
import { icon, waLink } from './layout.mjs';
import { kicker, productCard, productDialog, projectCard, compareTable, lightboxShell, faqGroups, imgSrc } from './components.mjs';

const prods = (slugs, cols = 3) => {
  const list = slugs.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  return `<ul class="prod-grid prod-grid-${cols}">${list.map((p) => `<li>${productCard(p)}</li>`).join('')}</ul>${list.map(productDialog).join('')}${lightboxShell()}`;
};
const projs = (slugs) => `<div class="proj-grid">${slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean).map(projectCard).join('')}</div>`;
const offers = (items) => `<ul class="offer-list">${items.map(([h, d]) => `<li data-reveal><span class="ol-ico">${icon('check')}</span><div><h3>${h}</h3><p>${d}</p></div></li>`).join('')}</ul>`;

export const seoPages = () => [
  // ---------------------------------------------------------------- CHAUFFE-EAU
  {
    file: 'chauffe-eau-solaire.html',
    image: 'chauffe-eau-installation',
    title: t('Chauffe-eau solaire au Sénégal : 100, 150, 200, 300 L', 'Solar water heater in Senegal: 100, 150, 200, 300 L'),
    description: t("Chauffe-eau solaire SOLARIG au Sénégal : ballons de 100, 150, 200 et 300 litres à tubes sous vide, en stock. Fourniture et installation à Dakar, Thiès et Tivaouane. Demandez le prix sur WhatsApp.", 'SOLARIG solar water heater in Senegal: 100, 150, 200 and 300 litre evacuated-tube tanks, in stock. Supply and installation in Dakar, Thiès and Tivaouane. Ask for the price on WhatsApp.'),
    kickerText: t('Chauffe-eau solaire', 'Solar water heater'),
    h1: t('Chauffe-eau solaire au Sénégal : de l’eau chaude avec le soleil.', 'Solar water heater in Senegal: hot water from the sun.'),
    lead: t("Le chauffe-eau solaire SOLARIG fournit l'eau chaude de la maison, du commerce ou de l'hôtel sans dépendre de l'électricité. Ballons de 100 à 300 litres, tubes sous vide, fournis et posés par nos équipes.", 'The SOLARIG solar water heater supplies hot water for the home, shop or hotel without relying on electricity. 100 to 300 litre tanks, evacuated tubes, supplied and installed by our teams.'),
    alt: t('Chauffe-eau solaire SOLARIG de 300 litres installé sur une toiture-terrasse à Dakar', 'SOLARIG 300-litre solar water heater installed on a flat roof in Dakar'),
    h2: t('Comment fonctionne un chauffe-eau solaire ?', 'How does a solar water heater work?'),
    intro: t("Des tubes sous vide captent la chaleur du soleil et la transmettent à l'eau, qui est stockée dans un ballon isolé. L'eau chaude reste disponible après le coucher du soleil. Posé sur toiture-terrasse ou en toiture, il remplace tout ou partie du chauffe-eau électrique et allège la facture d'énergie.", 'Evacuated tubes capture the sun’s heat and pass it to the water, which is stored in an insulated tank. Hot water stays available after sunset. Installed on a flat roof or a pitched roof, it replaces all or part of an electric water heater and lowers the energy bill.'),
    offers: [
      [t('Quatre capacités', 'Four capacities'), t('100, 150, 200 et 300 litres, pour un foyer, une famille nombreuse, un commerce ou un petit établissement.', '100, 150, 200 and 300 litres, for a household, a large family, a shop or a small business.')],
      [t('Tubes sous vide', 'Evacuated tubes'), t('Une technologie qui garde bien la chaleur captée.', 'A technology that retains the heat it captures.')],
      [t('Gamme hybride', 'Hybrid range'), t('Nos chauffe-eau sont proposés en version hybride : demandez la configuration du modèle adapté à votre site.', 'Our water heaters come in a hybrid version: ask for the configuration suited to your site.')],
      [t('Pose par nos équipes', 'Installed by our teams'), t('Support, raccordements hydrauliques et mise en service. Référence : un chauffe-eau de 300 L posé à Dakar.', 'Support, plumbing connections and commissioning. Reference: a 300 L water heater installed in Dakar.')],
    ],
    aside: [t('Un prix pour votre chauffe-eau ?', 'A price for your water heater?'), t("Indiquez la capacité souhaitée et votre ville : nous répondons avec la disponibilité et les conditions.", 'Tell us the capacity you want and your city: we reply with availability and terms.'), t('Bonjour SOLARIG, je souhaite un prix pour un chauffe-eau solaire.', 'Hello SOLARIG, I would like a price for a solar water heater.')],
    poster: 'fiche-chauffe-eau',
    posterLabel: t("Voir l'affiche du chauffe-eau solaire SOLARIG", 'View the SOLARIG solar water heater poster'),
    productSlugs: ['chauffe-eau-solaire'],
    projectSlugs: ['installation-chauffe-eau-solaire-dakar'],
    faq: [
      [t('Quelle capacité de chauffe-eau solaire choisir ?', 'Which solar water heater capacity should I choose?'), t("À titre indicatif, on compte environ 40 à 50 litres d'eau chaude par personne et par jour. Nos ballons de 100, 150, 200 et 300 litres couvrent du petit foyer au commerce ; nous vous conseillons selon votre usage.", 'As a rule of thumb, allow about 40 to 50 litres of hot water per person per day. Our 100, 150, 200 and 300 litre tanks cover everything from a small household to a shop; we advise you according to your use.')],
      [t('Où installe-t-on un chauffe-eau solaire ?', 'Where is a solar water heater installed?'), t("Sur une toiture-terrasse ou une toiture bien exposée, orienté vers le soleil, à proximité de l'arrivée d'eau. Nous visitons le site avant la pose.", 'On a flat roof or a well-exposed roof, facing the sun, close to the water supply. We visit the site before installation.')],
      [t('Que veut dire « hybride » ?', 'What does “hybrid” mean?'), t("Un chauffe-eau hybride associe l'énergie solaire à une source d'appoint pour garantir de l'eau chaude même quand le soleil manque. Demandez-nous le détail du modèle disponible.", 'A hybrid water heater combines solar energy with a back-up source to guarantee hot water even when the sun is weak. Ask us for the details of the available model.')],
      [t('Avez-vous des chauffe-eau solaires en stock ?', 'Do you have solar water heaters in stock?'), t("Oui, SOLARIG importe et tient des chauffe-eau solaires en stock. Demandez la disponibilité de la capacité souhaitée par WhatsApp.", 'Yes, SOLARIG imports and keeps solar water heaters in stock. Ask about the availability of the capacity you want on WhatsApp.')],
    ],
    related: [['forage-solaire.html', t('Forage solaire', 'Solar borehole')], ['installation-solaire.html', t('Installation solaire', 'Solar installation')], ['catalogue.html', t('Catalogue', 'Catalogue')]],
  },
  // ---------------------------------------------------------------- FRIGO / CONGELATEUR
  {
    file: 'frigo-congelateur-solaire.html',
    image: 'prod-frigo-solaire',
    illustration: true,
    title: t('Frigo et congélateur solaires au Sénégal : installation', 'Solar fridge and freezer in Senegal: installation'),
    description: t("Frigo solaire et congélateur solaire au Sénégal : conservez poisson, viande et boissons avec le soleil, sans réseau ni groupe électrogène. SOLARIG étudie, fournit et installe à Dakar, Thiès et Tivaouane.", 'Solar fridge and solar freezer in Senegal: keep fish, meat and drinks cold with the sun, with no grid and no generator. SOLARIG studies, supplies and installs in Dakar, Thiès and Tivaouane.'),
    kickerText: t('Froid solaire', 'Solar cooling'),
    h1: t('Frigo et congélateur solaires au Sénégal.', 'Solar fridge and freezer in Senegal.'),
    lead: t("Conserver au frais ne doit plus dépendre du réseau ni du gasoil. Un réfrigérateur ou un congélateur alimenté par des panneaux solaires, étudié et installé par SOLARIG pour les foyers, les boutiques, les restaurants et les exploitations.", 'Keeping things cold should no longer depend on the grid or on diesel. A refrigerator or freezer powered by solar panels, studied and installed by SOLARIG for homes, shops, restaurants and farms.'),
    alt: t("Image d'illustration : réfrigérateur alimenté par un panneau solaire", 'Illustrative image: refrigerator powered by a solar panel'),
    h2: t('Le froid, alimenté par le soleil.', 'Cooling powered by the sun.'),
    intro: t("Les panneaux produisent l'électricité en journée, au moment où le froid travaille le plus. Selon l'usage, une batterie prend le relais la nuit et pendant les coupures pour que la chaîne du froid ne s'interrompe jamais. Nous dimensionnons le champ solaire d'après la consommation réelle de l'appareil.", 'The panels produce electricity during the day, when cooling works hardest. Depending on use, a battery takes over at night and during outages so the cold chain never breaks. We size the solar array on the appliance’s real consumption.'),
    offers: [
      [t('Réfrigérateurs solaires', 'Solar refrigerators'), t('Pour conserver produits frais, boissons et denrées dans les foyers, boutiques et petites exploitations.', 'To keep fresh produce, drinks and food in homes, shops and small farms.')],
      [t('Congélateurs solaires', 'Solar freezers'), t('Pour poissonniers, bouchers, restaurants et commerces qui congèlent et stockent.', 'For fishmongers, butchers, restaurants and shops that freeze and store.')],
      [t('Étude de la consommation', 'Consumption study'), t("Relevé de la puissance de l'appareil et de votre usage, pour un champ solaire et un stockage au plus juste.", 'We note the appliance’s power and your usage, for a precisely sized solar array and storage.')],
      [t('Installation et protection', 'Installation and protection'), t('Panneaux, onduleur, batterie si nécessaire, protections électriques posés par nos équipes.', 'Panels, inverter, battery if needed and electrical protection installed by our teams.')],
    ],
    aside: [t('Un devis pour votre froid solaire ?', 'A quote for your solar cooling?'), t("Précisez l'appareil, son usage et votre ville : nous revenons avec une proposition.", 'Tell us the appliance, its use and your city: we come back with a proposal.'), t('Bonjour SOLARIG, je souhaite un devis pour un frigo ou un congélateur solaire.', 'Hello SOLARIG, I would like a quote for a solar fridge or freezer.')],
    productSlugs: ['frigo-solaire', 'congelateur-solaire', 'parafoudre-pv'],
    projectSlugs: [],
    faq: [
      [t('Un frigo solaire fonctionne-t-il la nuit ?', 'Does a solar fridge work at night?'), t("Oui, avec une batterie dimensionnée pour la nuit ; le froid accumulé en journée aide aussi à tenir. Sans batterie, l'appareil ne tourne que pendant les heures de soleil. Nous choisissons la solution selon votre usage.", 'Yes, with a battery sized for the night; the cold built up during the day also helps. Without a battery, the appliance only runs during sunlight hours. We choose the solution according to your use.')],
      [t('Combien de panneaux faut-il pour un congélateur ?', 'How many panels does a freezer need?'), t("Cela dépend de la consommation de l'appareil et de l'ensoleillement. Nous la relevons lors de l'étude et proposons le nombre de panneaux et la batterie adaptés.", 'It depends on the appliance’s consumption and sunshine. We record it during the study and propose the right number of panels and battery.')],
      [t('Peut-on alimenter un frigo avec une installation solaire existante ?', 'Can a fridge run on an existing solar installation?'), t("Souvent oui, si l'onduleur et les batteries ont la réserve de puissance nécessaire. Nous vérifions votre installation avant d'ajouter la charge.", 'Often yes, if the inverter and batteries have the spare capacity. We check your installation before adding the load.')],
      [t('Quels modèles et capacités proposez-vous ?', 'Which models and capacities do you offer?'), t("Les modèles et capacités sont disponibles sur demande : écrivez-nous sur WhatsApp avec votre besoin.", 'Models and capacities are available on request: message us on WhatsApp with your need.')],
    ],
    related: [['installation-solaire.html', t('Installation solaire', 'Solar installation')], ['climatiseur-solaire.html', t('Climatiseur solaire', 'Solar air conditioner')], ['catalogue.html', t('Catalogue', 'Catalogue')]],
  },
  // ---------------------------------------------------------------- ECLAIRAGE
  {
    file: 'eclairage-solaire.html',
    image: 'prod-projecteur-solaire',
    title: t('Projecteur et lampadaire solaires au Sénégal', 'Solar floodlight and street light in Senegal'),
    description: t("Projecteurs solaires de 20 à 800 W et lampadaires solaires au Sénégal : éclairage autonome IP67, sans tranchée ni raccordement. SOLARIG fournit et installe à Dakar, Thiès et Tivaouane.", 'Solar floodlights from 20 to 800 W and solar street lights in Senegal: stand-alone IP67 lighting, with no trenching or grid connection. SOLARIG supplies and installs in Dakar, Thiès and Tivaouane.'),
    kickerText: t('Éclairage solaire', 'Solar lighting'),
    h1: t('Projecteur et lampadaire solaires au Sénégal.', 'Solar floodlight and street light in Senegal.'),
    lead: t("Éclairez une cour, une entrée, un parking, une rue ou un chantier sans tirer de câble : le panneau solaire recharge le projecteur en journée. Projecteurs de 20 à 800 W, lampadaires sur demande.", 'Light up a yard, an entrance, a car park, a street or a building site without running a cable: the solar panel charges the floodlight during the day. Floodlights from 20 to 800 W, street lights on request.'),
    alt: t('Projecteur solaire SOLARIG 300 W IP67 et son panneau solaire', 'SOLARIG 300 W IP67 solar floodlight and its solar panel'),
    h2: t('Un éclairage autonome, sans facture.', 'Stand-alone lighting, no bill.'),
    intro: t("Un projecteur solaire associe un panneau dédié et un luminaire LED : pas de tranchée, pas de raccordement au réseau, pas de consommation d'électricité. Idéal pour les zones mal desservies et les coupures fréquentes.", 'A solar floodlight pairs a dedicated panel with an LED luminaire: no trenching, no grid connection, no electricity consumption. Ideal for poorly served areas and frequent outages.'),
    offers: [
      [t('Projecteurs de 20 à 800 W', 'Floodlights from 20 to 800 W'), t("Une gamme étendue pour éclairer d'un petit passage à une grande surface. Indice de protection IP67 sur le modèle 300 W.", 'A wide range to light anything from a small path to a large area. IP67 protection on the 300 W model.')],
      [t('Lampadaires solaires', 'Solar street lights'), t('Pour allées, rues, écoles et lieux publics : disponibles sur demande.', 'For driveways, streets, schools and public places: available on request.')],
      [t('Panneau solaire dédié', 'Dedicated solar panel'), t('Le panneau recharge le luminaire en journée ; aucun câble vers le réseau.', 'The panel charges the luminaire during the day; no cable to the grid.')],
      [t('Fourniture et pose', 'Supply and installation'), t("Nous fournissons à l'unité ou en lot, et posons pour les projets.", 'We supply singly or in batches, and install for projects.')],
    ],
    aside: [t('Un prix pour vos projecteurs ?', 'A price for your floodlights?'), t("Précisez la puissance, la quantité et votre ville : nous répondons avec la disponibilité.", 'Give the wattage, quantity and your city: we reply with availability.'), t('Bonjour SOLARIG, je souhaite un prix pour des projecteurs ou lampadaires solaires.', 'Hello SOLARIG, I would like a price for solar floodlights or street lights.')],
    productSlugs: ['projecteur-solaire'],
    projectSlugs: [],
    faq: [
      [t('Un projecteur solaire fonctionne-t-il toute la nuit ?', 'Does a solar floodlight work all night?'), t("L'autonomie dépend du modèle, de sa batterie et de l'ensoleillement de la journée. Demandez-nous la référence adaptée à la durée d'éclairage souhaitée.", 'Run time depends on the model, its battery and the day’s sunshine. Ask us for the reference suited to the lighting duration you want.')],
      [t('Quelle puissance de projecteur choisir ?', 'Which floodlight wattage should I choose?'), t("Plus la surface à éclairer est grande, plus la puissance doit être élevée : de 20 W pour un passage à 800 W pour une grande zone. Nous vous conseillons selon l'usage.", 'The larger the area to light, the higher the wattage: from 20 W for a path to 800 W for a large area. We advise you according to use.')],
      [t('Faut-il un électricien pour l’installation ?', 'Do I need an electrician to install it?'), t("La fixation est simple, mais pour une pose en hauteur ou un lot de lampadaires, nous intervenons avec nos équipes.", 'Mounting is simple, but for high mounting or a batch of street lights, our teams do the installation.')],
    ],
    related: [['installation-solaire.html', t('Installation solaire', 'Solar installation')], ['chauffe-eau-solaire.html', t('Chauffe-eau solaire', 'Solar water heater')], ['catalogue.html', t('Catalogue', 'Catalogue')]],
  },
  // ---------------------------------------------------------------- CLIMATISEUR
  {
    file: 'climatiseur-solaire.html',
    image: 'prod-climatiseur-solaire',
    illustration: true,
    title: t('Climatiseur solaire au Sénégal : installation', 'Solar air conditioner in Senegal: installation'),
    description: t("Climatiseur solaire au Sénégal : climatisez maison, bureau ou commerce avec des panneaux solaires et réduisez la facture d'électricité. SOLARIG étudie, fournit et installe à Dakar, Thiès et Tivaouane.", 'Solar air conditioner in Senegal: cool your home, office or shop with solar panels and cut the electricity bill. SOLARIG studies, supplies and installs in Dakar, Thiès and Tivaouane.'),
    kickerText: t('Confort solaire', 'Solar comfort'),
    h1: t('Climatiseur solaire au Sénégal.', 'Solar air conditioner in Senegal.'),
    lead: t("La climatisation pèse lourd sur la facture d'électricité, surtout aux heures chaudes. En l'associant à un champ solaire dimensionné, vous climatisez avec le soleil quand il chauffe le plus.", 'Air conditioning weighs heavily on the electricity bill, especially in the hot hours. By pairing it with a sized solar array, you cool with the sun just when it is hottest.'),
    alt: t("Image d'illustration : climatiseur alimenté par un panneau solaire", 'Illustrative image: air conditioner powered by a solar panel'),
    h2: t('Climatiser avec le soleil.', 'Cooling with the sun.'),
    intro: t("Les heures où l'on climatise le plus sont aussi celles où les panneaux produisent le plus. Un climatiseur associé à un champ solaire, un onduleur et, si besoin, un stockage consomme moins sur le réseau. Nous étudions votre consommation pour dimensionner l'ensemble.", 'The hours when you cool the most are also when the panels produce the most. An air conditioner paired with a solar array, an inverter and, if needed, storage draws less from the grid. We study your consumption to size the whole.'),
    offers: [
      [t('Étude de la consommation', 'Consumption study'), t('Puissance du climatiseur, heures d’usage et factures : on calcule le champ solaire nécessaire.', 'Air conditioner power, hours of use and bills: we calculate the solar array needed.')],
      [t('Panneaux, onduleur et stockage', 'Panels, inverter and storage'), t("Onduleur hybride et batteries si vous voulez climatiser aussi le soir.", 'Hybrid inverter and batteries if you also want to cool in the evening.')],
      [t('Protections électriques', 'Electrical protection'), t('Disjoncteurs AC et DC, parafoudre et inverseur automatique pour sécuriser l’installation.', 'AC and DC circuit breakers, surge protector and automatic changeover switch to secure the installation.')],
      [t('Pose par nos équipes', 'Installed by our teams'), t('Maisons, bureaux et commerces à Dakar, Thiès et Tivaouane.', 'Homes, offices and shops in Dakar, Thiès and Tivaouane.')],
    ],
    aside: [t('Un devis pour climatiser au solaire ?', 'A quote for solar cooling?'), t("Indiquez la surface, le nombre d'appareils et votre ville : nous revenons avec une étude.", 'Tell us the area, number of units and your city: we come back with a study.'), t('Bonjour SOLARIG, je souhaite un devis pour un climatiseur solaire.', 'Hello SOLARIG, I would like a quote for a solar air conditioner.')],
    productSlugs: ['climatiseur-solaire', 'disjoncteur-modulaire-ac-63', 'inverseur-automatique-63'],
    projectSlugs: ['installation-solaire-cite-ouvriere-thies'],
    faq: [
      [t('Un climatiseur peut-il fonctionner uniquement sur panneaux solaires ?', 'Can an air conditioner run on solar panels alone?'), t("En journée oui, si le champ solaire est assez puissant. Pour climatiser le soir, il faut un stockage ou le réseau en appoint. Nous dimensionnons selon votre usage.", 'During the day yes, if the solar array is powerful enough. To cool in the evening you need storage or the grid as back-up. We size according to your use.')],
      [t('Combien de panneaux pour un climatiseur ?', 'How many panels for an air conditioner?'), t("Cela dépend de la puissance du climatiseur et des heures de fonctionnement. Nous le calculons lors de l'étude plutôt que de donner un chiffre générique.", 'It depends on the air conditioner’s power and operating hours. We calculate it during the study rather than give a generic figure.')],
      [t('Le climatiseur solaire réduit-il vraiment la facture ?', 'Does a solar air conditioner really cut the bill?'), t("Il réduit l'énergie achetée au réseau pendant les heures où les panneaux produisent. L'économie dépend de votre consommation ; nous la chiffrons dans l'étude.", 'It reduces the energy bought from the grid during the hours when the panels produce. Savings depend on your consumption; we quantify it in the study.')],
    ],
    related: [['installation-solaire.html', t('Installation solaire', 'Solar installation')], ['frigo-congelateur-solaire.html', t('Frigo et congélateur solaires', 'Solar fridge and freezer')], ['catalogue.html', t('Catalogue', 'Catalogue')]],
  },
  // ---------------------------------------------------------------- VANNE CONNECTEE
  {
    file: 'vanne-connectee-irrigation.html',
    image: 'prod-vanne-connectee',
    illustration: true,
    title: t('Vanne connectée pour irrigation au Sénégal', 'Connected irrigation valve in Senegal'),
    description: t("Vanne d'irrigation connectée au Sénégal : pilotez l'arrosage de vos parcelles à distance depuis le téléphone, avec un pompage solaire. SOLARIG étudie, fournit et installe.", 'Connected irrigation valve in Senegal: control watering of your plots remotely from your phone, with solar pumping. SOLARIG studies, supplies and installs.'),
    kickerText: t('Irrigation connectée', 'Connected irrigation'),
    h1: t('Vanne connectée pour irrigation : arrosez à distance.', 'Connected irrigation valve: water remotely.'),
    lead: t("Une électrovanne pilotée depuis votre téléphone ouvre et ferme vos secteurs sans que vous ayez à vous déplacer. Associée à un pompage solaire, elle répartit l'eau de façon régulière sur toute l'exploitation.", 'A solenoid valve controlled from your phone opens and closes your zones without you travelling. Paired with solar pumping, it spreads water evenly across the whole farm.'),
    alt: t("Image d'illustration : vanne d'irrigation connectée pilotée depuis un téléphone", 'Illustrative image: connected irrigation valve controlled from a phone'),
    h2: t('Irriguer par secteurs, sans se déplacer.', 'Irrigating by zone, without travelling.'),
    intro: t("Sur une exploitation, l'eau doit aller parcelle après parcelle. Avec des vannes connectées, vous lancez et arrêtez chaque secteur à distance, aux heures voulues, et vous gardez la pompe solaire sur la bonne charge.", 'On a farm, water has to go plot after plot. With connected valves you start and stop each zone remotely, at the hours you want, and keep the solar pump at the right load.'),
    offers: [
      [t('Commande à distance', 'Remote control'), t('Ouverture et fermeture depuis le téléphone, selon la couverture réseau de votre site.', 'Opening and closing from your phone, depending on your site’s network coverage.')],
      [t('Pompage solaire associé', 'Paired solar pumping'), t("Pompe, champ solaire et vannes dimensionnés ensemble pour irriguer par secteurs.", 'Pump, solar array and valves sized together to irrigate by zone.')],
      [t('Alimentation autonome possible', 'Stand-alone supply possible'), t('Vannes alimentées par panneau solaire et batterie sur les parcelles éloignées.', 'Valves powered by a solar panel and battery on distant plots.')],
      [t('Étude et pose', 'Study and installation'), t('Plan d’irrigation, choix des diamètres, pose et mise en service par nos équipes.', 'Irrigation plan, choice of diameters, installation and commissioning by our teams.')],
    ],
    aside: [t('Irriguer à distance ?', 'Irrigate remotely?'), t("Indiquez la surface, le nombre de secteurs et la source d'eau : nous proposons le pompage et les vannes adaptés.", 'Give the area, number of zones and water source: we propose the suitable pumping and valves.'), t('Bonjour SOLARIG, je souhaite un devis pour des vannes connectées et un pompage solaire.', 'Hello SOLARIG, I would like a quote for connected valves and solar pumping.')],
    productSlugs: ['vanne-connectee', 'pompe-surface', 'pompe-hybride-1500'],
    projectSlugs: ['pompage-solaire-afrite-agro', 'pompage-solaire-keur-momar-sarr'],
    faq: [
      [t('Une vanne connectée a-t-elle besoin d’internet ?', 'Does a connected valve need the internet?'), t("Elle a besoin d'une liaison pour recevoir les ordres, selon le modèle et la couverture réseau de votre zone. Nous vérifions la faisabilité avant la pose.", 'It needs a link to receive commands, depending on the model and your area’s network coverage. We check feasibility before installation.')],
      [t('Peut-on alimenter les vannes en solaire ?', 'Can the valves run on solar?'), t("Oui : un petit panneau et une batterie suffisent pour les vannes des parcelles éloignées du réseau.", 'Yes: a small panel and battery are enough for valves on plots far from the grid.')],
      [t('Combien de secteurs peut-on piloter ?', 'How many zones can be controlled?'), t("Autant que le plan d'irrigation le prévoit : le nombre de vannes dépend de la surface et du débit de la pompe. Nous dimensionnons lors de l'étude.", 'As many as the irrigation plan provides: the number of valves depends on the area and the pump flow. We size it during the study.')],
    ],
    related: [['forage-solaire.html', t('Forage solaire', 'Solar borehole')], ['pompe-de-surface-solaire.html', t('Pompe de surface solaire', 'Solar surface pump')], ['camera-solaire-surveillance.html', t('Caméra solaire', 'Solar camera')]],
  },
  // ---------------------------------------------------------------- CAMERA SOLAIRE
  {
    file: 'camera-solaire-surveillance.html',
    image: 'prod-camera-solaire',
    illustration: true,
    title: t('Caméra de surveillance solaire au Sénégal', 'Solar security camera in Senegal'),
    description: t("Caméra solaire de surveillance au Sénégal : protégez forages, entrepôts, fermes et chantiers sans réseau électrique. Panneau solaire intégré. SOLARIG fournit et installe à Dakar, Thiès et Tivaouane.", 'Solar security camera in Senegal: protect boreholes, warehouses, farms and building sites without mains power. Built-in solar panel. SOLARIG supplies and installs in Dakar, Thiès and Tivaouane.'),
    kickerText: t('Sécurité solaire', 'Solar security'),
    h1: t('Caméra de surveillance solaire au Sénégal.', 'Solar security camera in Senegal.'),
    lead: t("Un forage isolé, un entrepôt, une ferme : surveillez-les sans tirer de câble. Une caméra extérieure alimentée par son propre panneau solaire garde l'œil ouvert, même sans réseau électrique.", 'A remote borehole, a warehouse, a farm: watch over them without running a cable. An outdoor camera powered by its own solar panel keeps watch, even with no mains power.'),
    alt: t("Image d'illustration : caméra de surveillance extérieure alimentée par un panneau solaire", 'Illustrative image: outdoor security camera powered by a solar panel'),
    h2: t('Surveiller sans réseau électrique.', 'Watching with no mains power.'),
    intro: t("Les pompes, panneaux et stocks installés loin des habitations sont des cibles. Une caméra solaire se pose sur un mât ou un mur, sans tranchée ni raccordement : le panneau recharge la batterie en journée.", 'Pumps, panels and stock installed far from homes are targets. A solar camera mounts on a pole or wall, with no trenching or connection: the panel charges the battery during the day.'),
    offers: [
      [t('Autonome en énergie', 'Energy-independent'), t('Panneau solaire et batterie : aucune facture, aucun câble vers le réseau.', 'Solar panel and battery: no bill, no cable to the grid.')],
      [t('Pour les sites isolés', 'For remote sites'), t('Forages, champs solaires, entrepôts, fermes, chantiers et parkings.', 'Boreholes, solar fields, warehouses, farms, building sites and car parks.')],
      [t('Connexion selon le site', 'Connection to suit the site'), t('Modèle choisi selon la couverture réseau et l’usage souhaité.', 'Model chosen according to network coverage and intended use.')],
      [t('Pose par nos équipes', 'Installed by our teams'), t('Mât, orientation du panneau, réglages et mise en service.', 'Pole, panel orientation, settings and commissioning.')],
    ],
    aside: [t('Sécuriser votre site ?', 'Secure your site?'), t("Indiquez le site, le nombre de caméras et la couverture réseau : nous proposons le modèle adapté.", 'Give the site, number of cameras and network coverage: we propose the suitable model.'), t('Bonjour SOLARIG, je souhaite un devis pour des caméras de surveillance solaires.', 'Hello SOLARIG, I would like a quote for solar security cameras.')],
    productSlugs: ['camera-solaire', 'projecteur-solaire'],
    projectSlugs: [],
    faq: [
      [t('Une caméra solaire fonctionne-t-elle la nuit ?', 'Does a solar camera work at night?'), t("Oui : la batterie rechargée en journée alimente la caméra la nuit. L'autonomie dépend du modèle et de l'ensoleillement ; nous vous conseillons selon le site.", 'Yes: the battery recharged during the day powers the camera at night. Run time depends on the model and sunshine; we advise you according to the site.')],
      [t('Faut-il internet pour une caméra solaire ?', 'Does a solar camera need the internet?'), t("Pour visualiser les images à distance, il faut une liaison selon le modèle et la couverture de votre zone. Nous vérifions avant la pose.", 'To view images remotely you need a link depending on the model and your area’s coverage. We check before installation.')],
      [t('Peut-on surveiller un forage isolé ?', 'Can a remote borehole be monitored?'), t("Oui, c'est un usage courant : la caméra se fixe près de la tête de forage ou du champ solaire, sans raccordement au réseau.", 'Yes, it is a common use: the camera mounts near the wellhead or solar field, with no grid connection.')],
    ],
    related: [['forage-solaire.html', t('Forage solaire', 'Solar borehole')], ['eclairage-solaire.html', t('Éclairage solaire', 'Solar lighting')], ['vanne-connectee-irrigation.html', t('Vanne connectée', 'Connected valve')]],
  },
  // ---------------------------------------------------------------- MARQUES DE POMPES
  {
    file: 'pompes-likou.html',
    image: 'afriagro-2',
    title: t('Pompe solaire Likou au Sénégal : prix, fiche technique', 'Likou solar pump in Senegal: price, datasheet'),
    description: t("Pompes solaires Likou au Sénégal : SOLARIG importe et fournit les pompes Likou pour forages et irrigation. Demandez le prix, la fiche technique et la disponibilité (750 W, 1 500 W, 2 200 W…).", 'Likou solar pumps in Senegal: SOLARIG imports and supplies Likou pumps for boreholes and irrigation. Ask for the price, datasheet and availability (750 W, 1,500 W, 2,200 W…).'),
    kickerText: t('Marque Likou', 'Likou brand'),
    h1: t('Pompe solaire Likou au Sénégal.', 'Likou solar pump in Senegal.'),
    lead: t("SOLARIG importe et fournit les pompes solaires Likou pour forages, puits et irrigation, avec le conseil d'un ingénieur et l'installation si vous le souhaitez.", 'SOLARIG imports and supplies Likou solar pumps for boreholes, wells and irrigation, with an engineer’s advice and installation if you want it.'),
    alt: t('Chantier de pompage solaire SOLARIG', 'SOLARIG solar pumping site'),
    h2: t('Les pompes Likou chez SOLARIG.', 'Likou pumps at SOLARIG.'),
    intro: t("Vous cherchez une pompe Likou de 750 W, 1 500 W ou 2 200 W ? Indiquez la profondeur de votre forage, le débit voulu et votre alimentation (panneaux solaires, secteur ou les deux) : nous vous répondons avec la référence adaptée, la fiche technique, le prix et la disponibilité.", 'Looking for a Likou pump of 750 W, 1,500 W or 2,200 W? Give your borehole depth, the flow you want and your supply (solar panels, mains or both): we reply with the suitable reference, the datasheet, the price and availability.'),
    offers: [
      [t('Choix de la bonne référence', 'Choosing the right reference'), t('Profondeur, débit, hauteur manométrique et alimentation déterminent la puissance de pompe à retenir.', 'Depth, flow, head and supply determine the pump rating to choose.')],
      [t('Fiche technique sur demande', 'Datasheet on request'), t('Nous envoyons la fiche technique de la référence demandée par WhatsApp.', 'We send the datasheet of the requested reference on WhatsApp.')],
      [t('Champ solaire dimensionné', 'Sized solar array'), t('Panneaux, contrôleur, câbles et colonnes calculés pour la pompe retenue.', 'Panels, controller, cables and pipes calculated for the chosen pump.')],
      [t('Installation par nos équipes', 'Installed by our teams'), t('Pose, mise en service et essai de débit en sortie de forage.', 'Installation, commissioning and a flow test at the borehole outlet.')],
    ],
    aside: [t('Prix d’une pompe Likou ?', 'Price of a Likou pump?'), t("Précisez la puissance, la profondeur et votre ville : nous répondons avec la disponibilité et les conditions.", 'Give the rating, depth and your city: we reply with availability and terms.'), t('Bonjour SOLARIG, je souhaite un prix et la fiche technique pour une pompe solaire Likou.', 'Hello SOLARIG, I would like a price and the datasheet for a Likou solar pump.')],
    productSlugs: ['pompe-hybride-1500', 'pompe-dc-3000', 'cables-submersibles', 'variateur-solaire'],
    projectSlugs: ['forage-solaire-thiabenne-samb'],
    faq: [
      [t('SOLARIG vend-il des pompes Likou ?', 'Does SOLARIG sell Likou pumps?'), t("Oui, SOLARIG importe et fournit des pompes Likou. Demandez la référence et la disponibilité par WhatsApp.", 'Yes, SOLARIG imports and supplies Likou pumps. Ask for the reference and availability on WhatsApp.')],
      [t('Où trouver la fiche technique d’une pompe Likou ?', 'Where can I find a Likou pump datasheet?'), t("Écrivez-nous avec la puissance souhaitée : nous envoyons la fiche technique de la référence.", 'Write to us with the rating you want: we send the reference’s datasheet.')],
      [t('Quelle pompe Likou pour mon forage ?', 'Which Likou pump for my borehole?'), t("Cela dépend de la profondeur, du débit et de l'alimentation. Donnez-nous ces trois informations : nous recommandons la référence et dimensionnons le champ solaire.", 'It depends on depth, flow and supply. Give us these three details: we recommend the reference and size the solar array.')],
    ],
    related: [['marques-pompes.html', t('Marques de pompes', 'Pump brands')], ['pompe-immergee-solaire.html', t('Pompe immergée solaire', 'Submersible solar pump')], ['forage-solaire.html', t('Forage solaire', 'Solar borehole')]],
  },
  {
    file: 'pompes-lorentz.html',
    image: 'champ-afriagro',
    title: t('Pompe solaire Lorentz au Sénégal : fourniture et installation', 'Lorentz solar pump in Senegal: supply and installation'),
    description: t("Pompes solaires Lorentz au Sénégal : SOLARIG fournit et installe les pompes Lorentz pour forages, puits et irrigation. Demandez le prix, la fiche technique et la disponibilité.", 'Lorentz solar pumps in Senegal: SOLARIG supplies and installs Lorentz pumps for boreholes, wells and irrigation. Ask for the price, datasheet and availability.'),
    kickerText: t('Marque Lorentz', 'Lorentz brand'),
    h1: t('Pompe solaire Lorentz au Sénégal.', 'Lorentz solar pump in Senegal.'),
    lead: t("Lorentz est une marque de pompage solaire d'origine allemande. SOLARIG fournit les pompes Lorentz et les installe avec le champ solaire adapté.", 'Lorentz is a solar pumping brand of German origin. SOLARIG supplies Lorentz pumps and installs them with the suitable solar array.'),
    alt: t('Champ solaire de pompage installé par SOLARIG', 'Pumping solar array installed by SOLARIG'),
    h2: t('Les pompes Lorentz chez SOLARIG.', 'Lorentz pumps at SOLARIG.'),
    intro: t("Pour un forage ou un puits, nous choisissons la pompe Lorentz selon la profondeur, le débit et l'ensoleillement, puis nous dimensionnons les panneaux, le contrôleur, les câbles et les colonnes. Demandez la référence, la fiche technique, le prix et la disponibilité.", 'For a borehole or well, we choose the Lorentz pump according to depth, flow and sunshine, then size the panels, controller, cables and pipes. Ask for the reference, datasheet, price and availability.'),
    offers: [
      [t('Pompage solaire direct', 'Direct solar pumping'), t('Un pompage alimenté par le soleil, sans gasoil ni facture d’électricité.', 'Pumping powered by the sun, with no diesel and no electricity bill.')],
      [t('Dimensionnement par un ingénieur', 'Engineer sizing'), t('Débit, hauteur manométrique et champ solaire calculés pour votre site.', 'Flow, head and solar array calculated for your site.')],
      [t('Fiche technique sur demande', 'Datasheet on request'), t('Nous envoyons la fiche technique de la référence par WhatsApp.', 'We send the reference’s datasheet on WhatsApp.')],
      [t('Installation et suivi', 'Installation and follow-up'), t('Pose, mise en service, essai de débit et dépannage.', 'Installation, commissioning, flow test and repairs.')],
    ],
    aside: [t('Prix d’une pompe Lorentz ?', 'Price of a Lorentz pump?'), t("Précisez la profondeur, le débit et votre ville : nous répondons avec la disponibilité et les conditions.", 'Give the depth, flow and your city: we reply with availability and terms.'), t('Bonjour SOLARIG, je souhaite un prix et la fiche technique pour une pompe solaire Lorentz.', 'Hello SOLARIG, I would like a price and the datasheet for a Lorentz solar pump.')],
    productSlugs: ['pompe-hybride-22kw', 'pompe-dc-3000', 'cables-submersibles', 'colonnes-pvc'],
    projectSlugs: ['forage-solaire-thiabenne-samb', 'pompage-solaire-afrite-agro'],
    faq: [
      [t('SOLARIG fournit-il des pompes Lorentz ?', 'Does SOLARIG supply Lorentz pumps?'), t("Oui, SOLARIG fournit des pompes Lorentz. Demandez la référence et la disponibilité par WhatsApp.", 'Yes, SOLARIG supplies Lorentz pumps. Ask for the reference and availability on WhatsApp.')],
      [t('Installez-vous aussi la pompe Lorentz ?', 'Do you also install the Lorentz pump?'), t("Oui : étude, fourniture, pose des panneaux et de la pompe, mise en service et essai de débit.", 'Yes: study, supply, installation of panels and pump, commissioning and flow test.')],
      [t('Quelle différence avec une pompe hybride AC/DC ?', 'What is the difference from a hybrid AC/DC pump?'), t("Les deux fonctionnent au soleil ; une pompe hybride peut aussi être alimentée par le secteur ou un groupe. Nous comparons les options selon votre besoin.", 'Both run on solar; a hybrid pump can also be fed from the mains or a generator. We compare the options for your need.')],
    ],
    related: [['marques-pompes.html', t('Marques de pompes', 'Pump brands')], ['pompe-immergee-solaire.html', t('Pompe immergée solaire', 'Submersible solar pump')], ['forage-solaire.html', t('Forage solaire', 'Solar borehole')]],
  },
  {
    file: 'pompes-pedrollo.html',
    image: 'thiambene-tete-forage',
    title: t('Pompe Pedrollo au Sénégal : pompe de surface, immergée, solaire', 'Pedrollo pump in Senegal: surface, submersible, solar'),
    description: t("Pompes Pedrollo au Sénégal : SOLARIG fournit les pompes de surface et immergées Pedrollo et les alimente en solaire avec un variateur de pompage. Prix, fiche technique et disponibilité sur demande.", 'Pedrollo pumps in Senegal: SOLARIG supplies Pedrollo surface and submersible pumps and powers them with solar through a pumping drive. Price, datasheet and availability on request.'),
    kickerText: t('Marque Pedrollo', 'Pedrollo brand'),
    h1: t('Pompe Pedrollo au Sénégal, alimentée en solaire.', 'Pedrollo pump in Senegal, powered by solar.'),
    lead: t("Pedrollo est un fabricant italien de pompes électriques. SOLARIG fournit les pompes Pedrollo et les alimente avec un champ solaire grâce à un variateur de pompage.", 'Pedrollo is an Italian maker of electric pumps. SOLARIG supplies Pedrollo pumps and powers them with a solar array through a pumping drive.'),
    alt: t('Tête de forage équipée par SOLARIG', 'Wellhead equipped by SOLARIG'),
    h2: t('Les pompes Pedrollo chez SOLARIG.', 'Pedrollo pumps at SOLARIG.'),
    intro: t("Une pompe électrique AC comme la Pedrollo se branche sur un variateur de pompage solaire, qui la fait tourner directement depuis les panneaux. Nous choisissons la pompe, le variateur et le champ solaire ensemble, pour un pompage de surface ou en forage.", 'An AC electric pump like the Pedrollo connects to a solar pumping drive, which runs it straight from the panels. We choose the pump, drive and solar array together, for surface pumping or borehole use.'),
    offers: [
      [t('Pompes de surface et immergées', 'Surface and submersible pumps'), t('Selon la profondeur de l’eau : surface pour bassins et puits peu profonds, immergée pour forages.', 'Depending on water depth: surface for basins and shallow wells, submersible for boreholes.')],
      [t('Variateur de pompage solaire', 'Solar pumping drive'), t('Fait fonctionner la pompe AC sur les panneaux, avec suivi du point de puissance maximale.', 'Runs the AC pump from the panels, with maximum power point tracking.')],
      [t('Fiche technique sur demande', 'Datasheet on request'), t('Nous envoyons la fiche technique de la référence par WhatsApp.', 'We send the reference’s datasheet on WhatsApp.')],
      [t('Installation par nos équipes', 'Installed by our teams'), t('Pose, raccordement, protections électriques et essai de débit.', 'Installation, wiring, electrical protection and flow test.')],
    ],
    aside: [t('Prix d’une pompe Pedrollo ?', 'Price of a Pedrollo pump?'), t("Précisez l'usage, la profondeur et votre ville : nous répondons avec la référence, la disponibilité et les conditions.", 'Give the use, depth and your city: we reply with the reference, availability and terms.'), t('Bonjour SOLARIG, je souhaite un prix et la fiche technique pour une pompe Pedrollo.', 'Hello SOLARIG, I would like a price and the datasheet for a Pedrollo pump.')],
    productSlugs: ['pompe-surface', 'pompe-forage-4sd12-32', 'pompe-forage-6sp46-7', 'variateur-solaire'],
    projectSlugs: ['pompage-solaire-keur-momar-sarr'],
    faq: [
      [t('SOLARIG vend-il des pompes Pedrollo ?', 'Does SOLARIG sell Pedrollo pumps?'), t("Oui, SOLARIG fournit des pompes Pedrollo. Demandez la référence et la disponibilité par WhatsApp.", 'Yes, SOLARIG supplies Pedrollo pumps. Ask for the reference and availability on WhatsApp.')],
      [t('Peut-on alimenter une pompe Pedrollo avec des panneaux solaires ?', 'Can a Pedrollo pump be powered with solar panels?'), t("Oui, avec un variateur de pompage solaire adapté à la pompe et un champ solaire dimensionné. Nous réalisons l'ensemble.", 'Yes, with a solar pumping drive suited to the pump and a sized solar array. We do the whole system.')],
      [t('Pompe de surface ou immergée ?', 'Surface or submersible pump?'), t("La pompe de surface n'aspire que sur quelques mètres ; au-delà, une pompe immergée est nécessaire. Nous vérifions votre niveau d'eau.", 'A surface pump only draws over a few metres; beyond that a submersible pump is needed. We check your water level.')],
    ],
    related: [['marques-pompes.html', t('Marques de pompes', 'Pump brands')], ['pompe-de-surface-solaire.html', t('Pompe de surface solaire', 'Solar surface pump')], ['pompe-immergee-solaire.html', t('Pompe immergée solaire', 'Submersible solar pump')]],
  },
  // ---------------------------------------------------------------- POMPE IMMERGEE
  {
    file: 'pompe-immergee-solaire.html',
    image: 'prod-pompe-hybride-ac-dc',
    title: t('Pompe immergée solaire au Sénégal : hybride AC/DC, DC', 'Submersible solar pump in Senegal: hybrid AC/DC, DC'),
    description: t("Pompe immergée solaire au Sénégal : hybride AC/DC 1 500 W et 22 kW, DC 3 000 W, pompes de forage 7,5 et 11 kW. SOLARIG importe, fournit et installe. Demandez le prix et la disponibilité.", 'Submersible solar pump in Senegal: hybrid AC/DC 1,500 W and 22 kW, DC 3,000 W, 7.5 and 11 kW borehole pumps. SOLARIG imports, supplies and installs. Ask for the price and availability.'),
    kickerText: t('Pompe immergée', 'Submersible pump'),
    h1: t('Pompe immergée solaire au Sénégal.', 'Submersible solar pump in Senegal.'),
    lead: t("Une pompe descendue dans le forage, alimentée par des panneaux solaires : hybride AC/DC, DC ou pompe de forage jusqu'à 160 m de hauteur. SOLARIG importe, conseille et installe.", 'A pump lowered into the borehole, powered by solar panels: hybrid AC/DC, DC or borehole pump up to 160 m of head. SOLARIG imports, advises and installs.'),
    alt: t('Pompe solaire immergée hybride AC/DC SOLARIG', 'SOLARIG hybrid AC/DC submersible solar pump'),
    h2: t('Choisir sa pompe immergée.', 'Choosing your submersible pump.'),
    intro: t("Le bon choix dépend de la profondeur de l'eau, du débit voulu et de l'alimentation disponible. Les pompes hybrides AC/DC fonctionnent au soleil ou sur secteur ; les DC se branchent directement sur les panneaux ; les pompes de forage visent les grandes profondeurs.", 'The right choice depends on the water depth, the flow you want and the available supply. Hybrid AC/DC pumps run on solar or mains; DC pumps connect directly to the panels; borehole pumps target great depths.'),
    offers: [
      [t('Hybride AC/DC 1 500 W', 'Hybrid AC/DC 1,500 W'), t('16 m³/h et 70 m de hauteur maximale : irrigation et accès à l’eau.', '16 m³/h and 70 m maximum head: irrigation and water access.')],
      [t('Hybride AC/DC 22 kW', 'Hybrid AC/DC 22 kW'), t('Jusqu’à 1 833 L/min pour les grands débits.', 'Up to 1,833 L/min for high flow rates.')],
      [t('DC 3 000 W', 'DC 3,000 W'), t('28 m³/h et 55 m, directement sur le champ solaire.', '28 m³/h and 55 m, straight off the solar array.')],
      [t('Pompes de forage 4SD12/32 et 6SP46/7', '4SD12/32 and 6SP46/7 borehole pumps'), t('7,5 kW jusqu’à 160 m et 11 kW de 600 à 1 000 L/min.', '7.5 kW up to 160 m and 11 kW from 600 to 1,000 L/min.')],
    ],
    aside: [t('Quelle pompe pour votre forage ?', 'Which pump for your borehole?'), t("Donnez la profondeur, le niveau d'eau et le besoin journalier : nous recommandons la référence.", 'Give the depth, water level and daily need: we recommend the reference.'), t('Bonjour SOLARIG, je souhaite un prix pour une pompe immergée solaire.', 'Hello SOLARIG, I would like a price for a submersible solar pump.')],
    productSlugs: ['pompe-hybride-1500', 'pompe-hybride-22kw', 'pompe-dc-3000', 'pompe-forage-4sd12-32', 'pompe-forage-6sp46-7', 'cables-submersibles'],
    projectSlugs: ['forage-solaire-thiabenne-samb', 'pompage-solaire-afrite-agro'],
    compare: true,
    faq: [
      [t('Quelle est la différence entre une pompe immergée et une pompe de surface ?', 'What is the difference between a submersible and a surface pump?'), t("La pompe immergée descend dans le forage et convient aux eaux profondes ; la pompe de surface se pose à l'extérieur et n'aspire que sur quelques mètres.", 'The submersible pump goes down the borehole and suits deep water; the surface pump sits outside and only draws over a few metres.')],
      [t('Qu’est-ce qu’une pompe hybride AC/DC ?', 'What is a hybrid AC/DC pump?'), t("Elle fonctionne sur les panneaux solaires (DC) et peut aussi être alimentée en alternatif (AC), par le secteur ou un groupe en secours.", 'It runs on solar panels (DC) and can also be fed with alternating current (AC), from the mains or a back-up generator.')],
      [t('Quel prix pour une pompe solaire immergée ?', 'How much does a submersible solar pump cost?'), t("Le prix dépend de la référence, de la puissance et de la disponibilité. Demandez-nous un prix par WhatsApp : nous répondons avec la disponibilité et les conditions.", 'The price depends on the reference, power and availability. Ask us for a price on WhatsApp: we reply with availability and terms.')],
      [t('Fournissez-vous aussi les câbles et colonnes ?', 'Do you also supply the cables and pipes?'), t("Oui : câbles submersibles et colonnes PVC filetées, avec la pompe, le contrôleur et le champ solaire.", 'Yes: submersible cables and threaded PVC column pipes, together with the pump, controller and solar array.')],
    ],
    related: [['forage-solaire.html', t('Forage solaire', 'Solar borehole')], ['pompe-de-surface-solaire.html', t('Pompe de surface solaire', 'Solar surface pump')], ['pompage-solaire.html', t('Pompage solaire', 'Solar pumping')]],
  },
];

export function seoBody(c, { pageHero }) {
  const wa = waLink(c.aside[2]);
  const fiche = c.poster ? `<a class="btn btn-outline" href="${imgSrc(c.poster)}" data-lightbox>${icon('expand')} ${c.posterLabel}</a>` : '';
  return `${pageHero({ kickerText: c.kickerText, title: c.h1, lead: c.lead, image: c.image, alt: c.alt, crumbs: [[t('Catalogue', 'Catalogue'), 'catalogue.html'], [c.kickerText]] })}
<section class="section">
  <div class="wrap svc-detail">
    <div>
      ${kicker(c.kickerText)}
      <h2>${c.h2}</h2>
      <p class="section-intro">${c.intro}</p>
      ${offers(c.offers)}
      ${fiche ? `<p class="btn-row">${fiche}</p>` : ''}
    </div>
    <aside class="card side-card">
      <h3>${c.aside[0]}</h3>
      <p>${c.aside[1]}</p>
      <a class="btn btn-primary btn-block" href="${wa}" target="_blank" rel="noopener">${icon('chat')} ${t('Demander un prix', 'Ask for a price')}</a>
      <a class="btn btn-outline btn-block" href="contact.html#devis">${t('Demander un devis', 'Request a quote')}</a>
    </aside>
  </div>
</section>
<section class="section section-mist">
  <div class="wrap">
    <div class="section-head"><div>${kicker(t('Catalogue', 'Catalogue'))}<h2>${t('Les produits de cette gamme.', 'The products in this range.')}</h2></div><a class="btn btn-outline" href="catalogue.html">${t('Tout le catalogue', 'Full catalogue')} ${icon('arrow')}</a></div>
    ${prods(c.productSlugs)}
    ${c.compare ? `<h3 class="cmp-title">${t('Comparatif des pompes', 'Pump comparison')}</h3>${compareTable({ href: 'catalogue.html' })}` : ''}
  </div>
</section>
${c.projectSlugs.length ? `<section class="section">
  <div class="wrap">
    <div class="section-head"><div>${kicker(t('Réalisations', 'Projects'))}<h2>${t('Sur le terrain.', 'On site.')}</h2></div><a class="btn btn-outline" href="realisations.html">${t('Toutes les réalisations', 'All projects')} ${icon('arrow')}</a></div>
    ${projs(c.projectSlugs)}
  </div>
</section>` : ''}
<section class="section${c.projectSlugs.length ? ' section-mist' : ''}">
  <div class="wrap faq-wrap">${faqGroups([{ title: `${c.kickerText} : ${t('vos questions', 'your questions')}`, items: c.faq }])}
    <p class="fineprint">${t('Voir aussi :', 'See also:')} ${c.related.map(([h, l]) => `<a href="${h}">${l}</a>`).join(' · ')}</p>
  </div>
</section>`;
}

export const brandsFaq = () => [
  [t('Quelles marques de pompes solaires proposez-vous ?', 'Which solar pump brands do you offer?'), t("Likou, Lorentz et Pedrollo, ainsi que nos pompes hybrides AC/DC et DC. Demandez la référence, le prix et la disponibilité par WhatsApp.", 'Likou, Lorentz and Pedrollo, as well as our hybrid AC/DC and DC pumps. Ask for the reference, price and availability on WhatsApp.')],
  [t('Quelle marque choisir pour mon forage ?', 'Which brand should I choose for my borehole?'), t("Le choix dépend de la profondeur, du débit, de l'alimentation et du budget plutôt que de la marque seule. Nous comparons les options pour votre site.", 'The choice depends on depth, flow, supply and budget rather than the brand alone. We compare the options for your site.')],
  [t('Fournissez-vous la fiche technique avant l’achat ?', 'Do you provide the datasheet before purchase?'), t("Oui : écrivez-nous avec la référence ou la puissance souhaitée, nous envoyons la fiche technique par WhatsApp.", 'Yes: write to us with the reference or rating you want, we send the datasheet on WhatsApp.')],
];

export function brandsHubBody({ pageHero }) {
  const cards = [['pompes-likou.html', 'Likou', t('Pompes solaires pour forages et irrigation : 750 W, 1 500 W, 2 200 W… sur demande.', 'Solar pumps for boreholes and irrigation: 750 W, 1,500 W, 2,200 W… on request.')], ['pompes-lorentz.html', 'Lorentz', t("Pompage solaire d'origine allemande, pour forages et puits.", 'German-origin solar pumping, for boreholes and wells.')], ['pompes-pedrollo.html', 'Pedrollo', t('Pompes de surface et immergées, alimentées en solaire par variateur.', 'Surface and submersible pumps, powered by solar through a drive.')]];
  return `${pageHero({ kickerText: t('Marques', 'Brands'), title: t('Marques de pompes : Likou, Lorentz, Pedrollo.', 'Pump brands: Likou, Lorentz, Pedrollo.'), lead: t("SOLARIG importe et fournit des pompes Likou, Lorentz et Pedrollo, en plus de ses pompes hybrides AC/DC et DC. Choisissez une marque ou laissez nos ingénieurs recommander la bonne référence.", 'SOLARIG imports and supplies Likou, Lorentz and Pedrollo pumps, in addition to its hybrid AC/DC and DC pumps. Pick a brand or let our engineers recommend the right reference.'), image: 'thiambene-3', alt: t('Champ solaire d’un forage installé par SOLARIG', 'Solar array of a borehole installed by SOLARIG'), crumbs: [[t('Catalogue', 'Catalogue'), 'catalogue.html'], [t('Marques de pompes', 'Pump brands')]] })}
<section class="section">
  <div class="wrap">
    ${kicker(t('Nos marques', 'Our brands'))}
    <h2>${t('Trois marques, une même exigence.', 'Three brands, one standard.')}</h2>
    <ul class="focus-grid">${cards.map(([h, n, d]) => `<li><a class="focus-card" href="${h}">${icon('drop')}<strong>${n}</strong><span>${d}</span><em>${t('Voir la marque', 'See the brand')} ${icon('arrow')}</em></a></li>`).join('')}</ul>
  </div>
</section>
<section class="section section-mist">
  <div class="wrap">
    <div class="section-head"><div>${kicker(t('Catalogue', 'Catalogue'))}<h2>${t('Nos pompes SOLARIG.', 'Our SOLARIG pumps.')}</h2></div><a class="btn btn-outline" href="catalogue.html">${t('Tout le catalogue', 'Full catalogue')} ${icon('arrow')}</a></div>
    ${prods(['pompe-hybride-1500', 'pompe-hybride-22kw', 'pompe-dc-3000', 'pompe-surface'])}
  </div>
</section>
<section class="section">
  <div class="wrap faq-wrap">${faqGroups([{ title: t('Marques de pompes : vos questions', 'Pump brands: your questions'), items: brandsFaq() }])}
    <p class="fineprint">${t('Voir aussi :', 'See also:')} <a href="pompe-immergee-solaire.html">${t('pompe immergée solaire', 'submersible solar pump')}</a> · <a href="forage-solaire.html">${t('forage solaire', 'solar borehole')}</a> · <a href="pompe-de-surface-solaire.html">${t('pompe de surface solaire', 'solar surface pump')}</a></p>
  </div>
</section>`;
}
