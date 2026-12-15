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
