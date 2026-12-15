// Pages d'atterrissage « forage solaire » et « pompe de surface solaire » (axe SEO prioritaire : forage et pompage solaire).
// Faits issus des réalisations et du catalogue SOLARIG ; les explications générales restent volontairement sans chiffre non vérifié.
import { products, projects, company, t } from './data.mjs';
import { esc, icon, waLink } from './layout.mjs';
import { kicker, productCard, productDialog, projectCard, compareTable, sizer, lightboxShell, faqGroups } from './components.mjs';

const prods = (slugs, cols = 3) => {
  const list = slugs.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  return `<ul class="prod-grid prod-grid-${cols}">${list.map((p) => `<li>${productCard(p)}</li>`).join('')}</ul>${list.map(productDialog).join('')}${lightboxShell()}`;
};
const projs = (slugs) => `<div class="proj-grid">${slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean).map(projectCard).join('')}</div>`;
const offers = (items) => `<ul class="offer-list">${items.map(([h, d]) => `<li data-reveal><span class="ol-ico">${icon('check')}</span><div><h3>${h}</h3><p>${d}</p></div></li>`).join('')}</ul>`;
const wa = (txt) => waLink(txt);

// ======================= FORAGE SOLAIRE =======================
export const forageFaq = () => [
  [t('Un forage peut-il fonctionner uniquement avec des panneaux solaires ?', 'Can a borehole run on solar panels alone?'),
    t("Oui. Les panneaux alimentent directement la pompe, qui remplit un réservoir ou un château d'eau : l'eau est stockée au lieu de l'électricité, donc pas de batteries pour le pompage. À Thiabénne Samb, SOLARIG a équipé un forage 100 % solaire avec 48 panneaux de 580 W et une pompe hybride de 13 kW.",
      'Yes. The panels power the pump directly, which fills a tank or water tower: water is stored instead of electricity, so no batteries are needed for pumping. In Thiabénne Samb, SOLARIG equipped a 100% solar borehole with 48 panels of 580 W and a 13 kW hybrid pump.')],
  [t('Comment dimensionner le pompage solaire d’un forage ?', 'How is solar pumping sized for a borehole?'),
    t("Il faut connaître le besoin en eau par jour, la hauteur manométrique totale (niveau dynamique, hauteur du réservoir, pertes de charge) et le débit du forage. À partir de ces données, on choisit la pompe puis la puissance du champ solaire. Notre outil de pré-dimensionnement donne une première estimation, que nos ingénieurs confirment après test de débit.",
      'You need the daily water demand, the total dynamic head (dynamic level, tank height, friction losses) and the borehole flow. From these we choose the pump, then the size of the solar array. Our pre-sizing tool gives a first estimate, which our engineers confirm after a flow test.')],
  [t('Pompe immergée ou pompe de surface ?', 'Submersible or surface pump?'),
    t("Une pompe immergée descend dans le forage et convient aux grandes profondeurs. Une pompe de surface se pose à l'extérieur, près d'un bassin, d'un puits peu profond ou d'une cuve, et ne peut aspirer que sur quelques mètres. Nous fournissons les deux.",
      'A submersible pump goes down the borehole and suits great depths. A surface pump sits outside, near a basin, a shallow well or a tank, and can only draw water over a few metres. We supply both.')],
  [t('Pompe AC, DC ou hybride AC/DC ?', 'AC, DC or hybrid AC/DC pump?'),
    t("Une pompe DC se branche directement sur les panneaux. Une pompe AC demande un onduleur de pompage. Une pompe hybride AC/DC fonctionne au soleil et peut aussi être alimentée par le secteur ou un groupe en secours. Le choix dépend de votre site et de votre budget.",
      'A DC pump connects directly to the panels. An AC pump needs a pumping inverter. A hybrid AC/DC pump runs on solar and can also be fed from the mains or a generator as a back-up. The choice depends on your site and budget.')],
  [t('Que comprend l’installation d’un forage solaire ?', 'What does a solar borehole installation include?'),
    t("L'étude, la fourniture de la pompe, du contrôleur, des panneaux, des structures, des câbles submersibles et des colonnes PVC, la pose, le raccordement, la protection électrique et l'essai de débit en sortie de forage.",
      'The study, supply of the pump, controller, panels, structures, submersible cables and PVC pipes, installation, wiring, electrical protection and a flow test at the borehole outlet.')],
  [t('Intervenez-vous partout au Sénégal ?', 'Do you work across Senegal?'),
    t("Nous intervenons depuis nos agences de Dakar, Thiès et Tivaouane. Indiquez votre localité et le niveau d'eau dans votre demande : nous revenons vers vous avec une première estimation.",
      'We operate from our offices in Dakar, Thiès and Tivaouane. Give your location and water level in your request: we come back to you with a first estimate.')],
];

export function forageBody({ pageHero }) {
  return `${pageHero({
    kickerText: t('Forage solaire', 'Solar borehole'),
    title: t('Forage solaire au Sénégal : de l’étude à l’eau.', 'Solar borehole in Senegal: from study to water.'),
    lead: t("Un forage alimenté par le soleil, sans gasoil ni facture d'électricité. SOLARIG dimensionne, fournit et installe la pompe, les panneaux, le contrôleur, les câbles et les colonnes.", 'A borehole powered by the sun, with no diesel and no electricity bill. SOLARIG sizes, supplies and installs the pump, panels, controller, cables and pipes.'),
    image: 'thiambene-3',
    alt: t('Champ solaire du forage 100 % solaire de Thiabénne Samb', 'Solar array of the 100% solar borehole in Thiabénne Samb'),
    crumbs: [[t('Pompage solaire', 'Solar pumping'), 'pompage-solaire.html'], [t('Forage solaire', 'Solar borehole')]],
  })}
<section class="section">
  <div class="wrap svc-detail">
    <div>
      ${kicker(t('Comment ça marche', 'How it works'))}
      <h2>${t('Le soleil pompe, le réservoir stocke.', 'The sun pumps, the tank stores.')}</h2>
      <p class="section-intro">${t("Les panneaux solaires alimentent la pompe immergée par l'intermédiaire d'un contrôleur. La pompe remonte l'eau vers un réservoir ou un château d'eau : l'énergie du jour devient de l'eau disponible jour et nuit. Plus de gasoil à acheter, moins de pannes de groupe électrogène.", 'The solar panels power the submersible pump through a controller. The pump lifts water to a tank or water tower: the day’s energy becomes water available day and night. No diesel to buy, fewer generator breakdowns.')}</p>
      ${offers([
        [t('Étude et test de débit', 'Study and flow test'), t("Besoin en eau, niveau dynamique, hauteur manométrique : on dimensionne la pompe et le champ solaire au plus juste.", 'Water demand, dynamic level, head: we size the pump and the solar array precisely.')],
        [t('Pompe et contrôleur', 'Pump and controller'), t('Pompes immergées hybrides AC/DC, DC ou de forage 7,5 et 11 kW, avec leur contrôleur MPPT.', 'Hybrid AC/DC, DC or 7.5 and 11 kW borehole submersible pumps, with their MPPT controller.')],
        [t('Champ solaire et structures', 'Solar array and structures'), t('Panneaux bifaciaux, supports au sol ou sur toit, coffret de protection.', 'Bifacial panels, ground or roof supports, protection box.')],
        [t('Câbles et colonnes', 'Cables and pipes'), t('Câbles submersibles et colonnes PVC filetées, descendues avec la pompe.', 'Submersible cables and threaded PVC column pipes, lowered with the pump.')],
        [t('Mise en service', 'Commissioning'), t("Essai de débit en sortie de forage et remise d'un rapport d'intervention.", 'Flow test at the borehole outlet and an intervention report.')],
      ])}
    </div>
    <aside class="card side-card">
      <h3>${t('Votre forage ?', 'Your borehole?')}</h3>
      <p>${t("Donnez-nous la profondeur, le niveau d'eau et le besoin journalier : nous revenons avec une première estimation.", 'Give us the depth, water level and daily need: we come back with a first estimate.')}</p>
      <a class="btn btn-primary btn-block" href="contact.html?besoin=pompage-solaire#devis">${t('Demander un devis', 'Request a quote')} ${icon('arrow')}</a>
      <a class="btn btn-outline btn-block" href="${wa(t('Bonjour SOLARIG, je souhaite équiper un forage en solaire.', 'Hello SOLARIG, I would like to equip a borehole with solar.'))}" target="_blank" rel="noopener">${icon('chat')} WhatsApp</a>
    </aside>
  </div>
</section>
<section class="section section-mist">
  <div class="wrap">
    <div class="section-head"><div>${kicker(t('Réalisations', 'Projects'))}<h2>${t('Des forages et pompages déjà en service.', 'Boreholes and pumping systems already running.')}</h2></div><a class="btn btn-outline" href="realisations.html">${t('Toutes les réalisations', 'All projects')} ${icon('arrow')}</a></div>
    ${projs(['forage-solaire-thiabenne-samb', 'pompage-solaire-afrite-agro', 'pompage-solaire-keur-momar-sarr'])}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head"><div>${kicker(t('Pompes', 'Pumps'))}<h2>${t('Les pompes pour forage que nous fournissons.', 'The borehole pumps we supply.')}</h2></div><a class="btn btn-outline" href="catalogue.html">${t('Tout le catalogue', 'Full catalogue')} ${icon('arrow')}</a></div>
    ${prods(['pompe-hybride-1500', 'pompe-dc-3000', 'pompe-hybride-22kw', 'pompe-forage-4sd12-32', 'pompe-forage-6sp46-7', 'cables-submersibles'])}
    <h3 class="cmp-title">${t('Comparatif des pompes', 'Pump comparison')}</h3>
    ${compareTable({ href: 'catalogue.html' })}
  </div>
</section>
${sizer()}
<section class="section">
  <div class="wrap faq-wrap">${faqGroups([{ title: t('Forage solaire : vos questions', 'Solar borehole: your questions'), items: forageFaq() }])}
    <p class="fineprint">${t('Voir aussi :', 'See also:')} <a href="pompage-solaire.html">${t('pompage solaire', 'solar pumping')}</a> · <a href="pompe-de-surface-solaire.html">${t('pompe de surface solaire', 'solar surface pump')}</a> · <a href="faq.html">FAQ</a></p>
  </div>
</section>`;
}

// ======================= POMPE DE SURFACE SOLAIRE =======================
export const surfaceFaq = () => [
  [t("Qu'est-ce qu'une pompe de surface solaire ?", 'What is a solar surface pump?'),
    t("C'est une pompe posée à l'extérieur de l'eau, alimentée par des panneaux solaires : elle aspire l'eau d'un bassin, d'un puits peu profond, d'un cours d'eau ou d'une cuve et la refoule vers un réservoir ou un réseau d'irrigation.",
      'It is a pump placed outside the water, powered by solar panels: it draws water from a basin, a shallow well, a stream or a tank and pushes it to a reservoir or irrigation network.')],
  [t('Jusqu’à quelle profondeur une pompe de surface peut-elle aspirer ?', 'How deep can a surface pump draw water?'),
    t("Une pompe de surface n'aspire que sur quelques mètres de hauteur : pour un forage profond, une pompe immergée est nécessaire. Nous vérifions votre niveau d'eau avant de recommander la bonne solution.",
      'A surface pump can only draw water over a few metres: for a deep borehole, a submersible pump is required. We check your water level before recommending the right solution.')],
  [t('Quelles puissances de pompe de surface installez-vous ?', 'What surface pump ratings do you install?'),
    t("Les puissances et débits sont choisis selon votre besoin. À Keur Momar Sarr, nous avons installé une pompe de surface de 22 kW alimentée par 54 panneaux de 690 W (37,26 kWc). Demandez-nous la référence adaptée à votre site.",
      'Ratings and flow are chosen to suit your need. In Keur Momar Sarr, we installed a 22 kW surface pump powered by 54 panels of 690 W (37.26 kWp). Ask us for the reference suited to your site.')],
  [t('Faut-il des batteries pour une pompe de surface solaire ?', 'Do I need batteries for a solar surface pump?'),
    t("Non, en général : la pompe fonctionne en journée et l'eau est stockée dans un bassin ou un réservoir. Les batteries ne sont utiles que pour pomper la nuit ou alimenter d'autres usages.",
      'Generally not: the pump runs during the day and water is stored in a basin or tank. Batteries are only useful for night-time pumping or other loads.')],
  [t('Où acheter une pompe de surface solaire au Sénégal ?', 'Where can I buy a solar surface pump in Senegal?'),
    t("Auprès de SOLARIG, importateur et fournisseur : agences à Dakar, Thiès et Tivaouane. Demandez le prix et la disponibilité par WhatsApp, ou un devis avec installation.",
      'From SOLARIG, importer and supplier: offices in Dakar, Thiès and Tivaouane. Ask for the price and availability on WhatsApp, or for a quote with installation.')],
];

export function surfaceBody({ pageHero }) {
  return `${pageHero({
    kickerText: t('Pompe de surface', 'Surface pump'),
    title: t('Pompe de surface solaire au Sénégal.', 'Solar surface pump in Senegal.'),
    lead: t("Pour l'irrigation, les bassins, les puits peu profonds et le transfert d'eau : une pompe posée en surface, alimentée par un champ solaire. SOLARIG la fournit et l'installe.", 'For irrigation, basins, shallow wells and water transfer: a surface-mounted pump powered by a solar array. SOLARIG supplies and installs it.'),
    image: 'prod-pompe-surface',
    alt: t('Pompe de surface installée sur un chantier SOLARIG', 'Surface pump installed on a SOLARIG site'),
    crumbs: [[t('Pompage solaire', 'Solar pumping'), 'pompage-solaire.html'], [t('Pompe de surface', 'Surface pump')]],
  })}
<section class="section">
  <div class="wrap svc-detail">
    <div>
      ${kicker(t('Surface ou immergée ?', 'Surface or submersible?'))}
      <h2>${t('Choisir la bonne pompe pour votre eau.', 'Choosing the right pump for your water.')}</h2>
      ${offers([
        [t('Pompe de surface', 'Surface pump'), t("Posée hors de l'eau, près du bassin, du puits peu profond ou de la cuve. Accessible, facile à entretenir, adaptée à l'irrigation et au transfert.", 'Placed outside the water, near the basin, shallow well or tank. Accessible, easy to maintain, suited to irrigation and transfer.')],
        [t('Pompe immergée', 'Submersible pump'), t("Descendue dans le forage : nécessaire dès que l'eau est profonde. Hybrides AC/DC, DC et pompes de forage au catalogue.", 'Lowered into the borehole: required when water is deep. Hybrid AC/DC, DC and borehole pumps in the catalogue.')],
        [t('Champ solaire dimensionné', 'Sized solar array'), t("La puissance des panneaux est calculée sur la pompe retenue : 54 panneaux de 690 W pour la pompe de 22 kW de Keur Momar Sarr.", 'Panel power is calculated on the chosen pump: 54 panels of 690 W for the 22 kW pump in Keur Momar Sarr.')],
        [t('Pose et mise en service', 'Installation and commissioning'), t("Structures, panneaux, protection électrique, raccordement hydraulique et essai de débit.", 'Structures, panels, electrical protection, hydraulic connection and flow test.')],
      ])}
    </div>
    <aside class="card side-card">
      <h3>${t('Un prix pour votre pompe ?', 'A price for your pump?')}</h3>
      <p>${t("Précisez la hauteur d'aspiration, le débit souhaité et l'usage : nous répondons avec la référence, la disponibilité et les conditions.", 'Give the suction height, the flow you need and the use: we reply with the reference, availability and terms.')}</p>
      <a class="btn btn-primary btn-block" href="${wa(t('Bonjour SOLARIG, je souhaite un prix pour une pompe de surface solaire.', 'Hello SOLARIG, I would like a price for a solar surface pump.'))}" target="_blank" rel="noopener">${icon('chat')} ${t('Demander un prix', 'Ask for a price')}</a>
      <a class="btn btn-outline btn-block" href="contact.html?besoin=pompage-solaire#devis">${t('Demander un devis', 'Request a quote')}</a>
    </aside>
  </div>
</section>
<section class="section section-mist">
  <div class="wrap">
    <div class="section-head"><div>${kicker(t('Référence', 'Reference project'))}<h2>${t('Une pompe de surface de 22 kW, au soleil.', 'A 22 kW surface pump, on solar.')}</h2></div><a class="btn btn-outline" href="realisations.html">${t('Toutes les réalisations', 'All projects')} ${icon('arrow')}</a></div>
    ${projs(['pompage-solaire-keur-momar-sarr', 'pompage-solaire-afrite-agro'])}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head"><div>${kicker(t('Catalogue', 'Catalogue'))}<h2>${t('Pompes et équipements associés.', 'Pumps and related equipment.')}</h2></div><a class="btn btn-outline" href="catalogue.html">${t('Tout le catalogue', 'Full catalogue')} ${icon('arrow')}</a></div>
    ${prods(['pompe-surface', 'pompe-piscine-1500', 'pompe-dc-3000'])}
  </div>
</section>
<section class="section section-mist">
  <div class="wrap faq-wrap">${faqGroups([{ title: t('Pompe de surface solaire : vos questions', 'Solar surface pump: your questions'), items: surfaceFaq() }])}
    <p class="fineprint">${t('Voir aussi :', 'See also:')} <a href="forage-solaire.html">${t('forage solaire', 'solar borehole')}</a> · <a href="pompage-solaire.html">${t('pompage solaire', 'solar pumping')}</a> · <a href="faq.html">FAQ</a></p>
  </div>
</section>`;
}
