export type BilingualText = { sk: string; en: string };

export type ServicePage = {
  title: BilingualText;
  seoTitle: string;
  seoDescription: string;
  intro: BilingualText;
  image: string;
  imageAlt: BilingualText;
  audience: BilingualText;
  situationsTitle: BilingualText;
  situations: BilingualText[];
  approach: BilingualText;
  related: string[];
  cardDescription: BilingualText;
};

const copy = (sk: string, en: string): BilingualText => ({ sk, en });

export const servicePages: Record<string, ServicePage> = {
  "sluzby-pre-firmy": {
    title: copy("Služby pre firmy", "Services for companies"),
    seoTitle: "Služby pre firmy – pracovná mediácia, facilitácia a riešenie konfliktov",
    seoDescription: "Mediácia a facilitácia pre zamestnávateľov, HR, manažment a pracovné tímy. Riešenie pracovných a obchodných konfliktov, kolektívne vyjednávanie a prevencia sporov.",
    intro: copy(
      "Pomáhame firmám predchádzať konfliktom, obnovovať konštruktívnu komunikáciu a hľadať praktické riešenia pracovných aj obchodných sporov.",
      "We help companies prevent conflicts, restore constructive communication and find practical solutions to workplace and commercial disputes."
    ),
    image: "/images/process-office.png",
    imageAlt: copy("Zasadacia miestnosť pre pracovné stretnutia", "Meeting room for workplace discussions"),
    audience: copy(
      "Spolupracujeme so zamestnávateľmi, HR manažérmi, vedením spoločností a pracovnými tímami. Služby poskytujeme aj v anglickom jazyku a prispôsobujeme ich potrebám konkrétnej organizácie.",
      "We work with employers, HR managers, company leadership and work teams. Our services are also available in English and are tailored to each organisation."
    ),
    situationsTitle: copy("Kedy sa na nás obrátiť", "When to contact us"),
    situations: [
      copy("Konflikty medzi kolegami, oddeleniami alebo zamestnancami a manažmentom.", "Conflicts between colleagues, departments or employees and management."),
      copy("Narušená komunikácia, napätie v tíme alebo náročné organizačné zmeny.", "Breakdowns in communication, team tension or difficult organisational changes."),
      copy("Pracovné a obchodné spory, pri ktorých strany hľadajú mimosúdne riešenie.", "Employment and commercial disputes where the parties seek an out-of-court solution."),
      copy("Náročné rokovania, kolektívne vyjednávanie alebo potreba nezávislého vedenia diskusie.", "Challenging negotiations, collective bargaining or the need for independent facilitation.")
    ],
    approach: copy(
      "Na úvod spoločne zmapujeme situáciu, ciele a potreby zúčastnených strán. Navrhneme vhodný postup, či už ide o mediáciu konkrétneho sporu, facilitáciu rokovania alebo podporu tímu pri prevencii konfliktov.",
      "We begin by reviewing the situation, objectives and needs of those involved. We then propose an appropriate approach, whether mediation of a specific dispute, facilitation of a negotiation or support for conflict prevention within a team."
    ),
    related: ["pracovna-mediacia", "facilitacia", "kolektivne-pracovne-spory", "obchodna-mediacia", "prevencia-konfliktov-na-pracovisku", "firemna-mediacia"],
    cardDescription: copy("Individuálne riešenia pre zamestnávateľov, HR a manažment.", "Tailored solutions for employers, HR and management.")
  },
  "facilitacia": {
    title: copy("Profesionálna facilitácia", "Professional facilitation"),
    seoTitle: "Facilitácia Bratislava – facilitácia pracovných tímov a rokovaní",
    seoDescription: "Profesionálna facilitácia pre firmy, manažment a pracovné tímy. Podpora konštruktívnej komunikácie, spolupráce, náročných rokovaní a rozhodovania.",
    intro: copy(
      "Facilitácia podporuje konštruktívnu komunikáciu, spoluprácu a efektívne rozhodovanie. Neutrálna facilitátorka pomáha skupine viesť štruktúrovanú diskusiu, pomenovať dôležité témy a dohodnúť sa na ďalšom postupe.",
      "Facilitation supports constructive communication, collaboration and effective decision-making. A neutral facilitator helps a group structure its discussion, identify important issues and agree on next steps."
    ),
    image: "/images/process-table.png",
    imageAlt: copy("Stôl pripravený na spoločné pracovné rokovanie", "Table prepared for a collaborative meeting"),
    audience: copy(
      "Facilitácia je určená firmám, manažmentu, HR oddeleniam a pracovným tímom, ktoré chcú zlepšiť spoluprácu alebo potrebujú nezávislú podporu pri náročnej diskusii.",
      "Facilitation is for companies, management, HR departments and work teams looking to improve collaboration or seeking independent support during a difficult discussion."
    ),
    situationsTitle: copy("S čím Vám facilitácia pomôže", "How facilitation can help"),
    situations: [
      copy("Vedenie pracovných stretnutí, porád a štruktúrovaných diskusií.", "Guiding meetings, team discussions and structured conversations."),
      copy("Riešenie napätia v tíme a zlepšovanie spolupráce.", "Addressing team tension and improving collaboration."),
      copy("Podpora komunikácie medzi zamestnancami a manažmentom.", "Supporting communication between employees and management."),
      copy("Facilitácia náročných rokovaní a diskusií pri zmenách.", "Facilitating challenging negotiations and discussions during change."),
      copy("Hľadanie konsenzu, spoločných priorít a konkrétnych krokov.", "Finding consensus, shared priorities and concrete next steps.")
    ],
    approach: copy(
      "Pred stretnutím si s Vami dohodneme jeho cieľ, účastníkov a formát. Facilitátorka následne vedie proces tak, aby mal každý priestor vyjadriť sa a skupina mohla pracovať na dohodnutom cieli. Výsledné rozhodnutia zostávajú v rukách účastníkov.",
      "Before the meeting, we agree on its goal, participants and format. The facilitator then guides the process so everyone has space to contribute and the group can work towards the agreed goal. Decisions remain in the participants' hands."
    ),
    related: ["sluzby-pre-firmy", "pracovna-mediacia", "prevencia-konfliktov-na-pracovisku", "kolektivne-pracovne-spory"],
    cardDescription: copy("Štruktúrované diskusie, zlepšenie spolupráce a podpora rozhodovania.", "Structured discussions, improved collaboration and support for decision-making.")
  },
  "pracovna-mediacia": {
    title: copy("Pracovná mediácia", "Workplace mediation"),
    seoTitle: "Pracovná mediácia Bratislava – riešenie pracovných sporov",
    seoDescription: "Pracovná mediácia a dôverné riešenie konfliktov na pracovisku v Bratislave. Podpora zamestnancov, zamestnávateľov, HR a manažmentu.",
    intro: copy(
      "Pracovná mediácia pomáha riešiť konflikty medzi zamestnancami, kolegami, vedúcimi pracovníkmi a zamestnávateľmi s podporou nezávislej a nestrannej mediátorky.",
      "Workplace mediation helps resolve conflicts between employees, colleagues, managers and employers with the support of an independent and impartial mediator."
    ),
    image: "/images/mediation-room.png",
    imageAlt: copy("Miestnosť na dôverné mediačné stretnutie", "Room for a confidential mediation meeting"),
    audience: copy("Služba je vhodná pre zamestnancov, zamestnávateľov, HR oddelenia a manažérov. Využiť ju možno pri individuálnych pracovných sporoch aj pri napätí vo vzájomných pracovných vzťahoch.", "The service is suitable for employees, employers, HR departments and managers. It can be used in individual employment disputes and strained working relationships."),
    situationsTitle: copy("Najčastejšie situácie", "Common situations"),
    situations: [
      copy("Konflikty medzi kolegami alebo medzi zamestnancom a nadriadeným.", "Conflicts between colleagues or between an employee and their manager."),
      copy("Nedorozumenia týkajúce sa pracovných podmienok, rozdelenia úloh a očakávaní.", "Disagreements about working conditions, responsibilities and expectations."),
      copy("Narušená dôvera a komunikácia na pracovisku.", "Breakdowns in trust and workplace communication."),
      copy("Spory súvisiace s pracovným vzťahom, jeho zmenou alebo ukončením.", "Disputes relating to an employment relationship, its modification or termination.")
    ],
    approach: copy("Najprv posúdime situáciu a vhodnosť mediácie. Ak sa strany rozhodnú zúčastniť, mediátorka im pomáha pomenovať záujmy, porozumieť rozdielnym pohľadom a hľadať dohodu. Pri tímových otázkach vieme zvážiť aj facilitáciu.", "We first assess the situation and the suitability of mediation. If the parties decide to participate, the mediator helps them identify interests, understand differing perspectives and work towards agreement. Facilitation can also be considered for team issues."),
    related: ["sluzby-pre-firmy", "facilitacia", "prevencia-konfliktov-na-pracovisku", "firemna-mediacia"],
    cardDescription: copy("Dôverné riešenie pracovných sporov a narušených pracovných vzťahov.", "Confidential resolution of employment disputes and strained working relationships.")
  },
  "firemna-mediacia": {
    title: copy("Firemná mediácia", "Corporate mediation"),
    seoTitle: "Firemná mediácia – riešenie konfliktov vo firmách",
    seoDescription: "Firemná mediácia pri konfliktoch medzi manažmentom, oddeleniami, spoločníkmi a pracovnými tímami. Nezávislá podpora pri hľadaní dohody.",
    intro: copy("Firemná mediácia poskytuje vedeniu spoločností a zúčastneným stranám nezávislý a dôverný priestor na riešenie konfliktov, ktoré ovplyvňujú fungovanie organizácie.", "Corporate mediation provides company leadership and the parties involved with an independent, confidential setting to address disputes affecting the organisation."),
    image: "/images/office-round-table.png",
    imageAlt: copy("Konferenčný stôl na firemné rokovanie", "Conference table for a corporate discussion"),
    audience: copy("Je určená spoločnostiam, členom manažmentu, spoločníkom, HR oddeleniam a zástupcom tímov, ktorí potrebujú pomoc pri konkrétnom konflikte.", "It is intended for companies, managers, business partners, HR departments and team representatives who need support with a specific conflict."),
    situationsTitle: copy("Oblasti firemnej mediácie", "Areas of corporate mediation"),
    situations: [
      copy("Konflikty medzi oddeleniami alebo členmi manažmentu.", "Conflicts between departments or members of management."),
      copy("Rozdielne očakávania spoločníkov a zúčastnených strán.", "Differing expectations among business partners and stakeholders."),
      copy("Spory pri zmenách procesov a rozdelení zodpovednosti.", "Disputes arising from changes to processes or the allocation of responsibilities."),
      copy("Nedorozumenia, ktoré komplikujú ďalšiu spoluprácu.", "Misunderstandings that threaten continued collaboration.")
    ],
    approach: copy("Podľa povahy konfliktu navrhneme vhodné usporiadanie stretnutí. Mediátorka podporuje dialóg strán a pomáha im hľadať realizovateľné riešenia s ohľadom na ich potreby a fungovanie firmy.", "Depending on the nature of the conflict, we propose an appropriate meeting format. The mediator supports dialogue and helps the parties explore practical solutions that reflect their needs and the operation of the business."),
    related: ["sluzby-pre-firmy", "pracovna-mediacia", "facilitacia", "obchodna-mediacia"],
    cardDescription: copy("Riešenie konkrétnych konfliktov v rámci organizácie.", "Resolution of specific disputes within an organisation.")
  },
  "kolektivne-pracovne-spory": {
    title: copy("Kolektívne pracovné spory a vyjednávanie", "Collective labour disputes and bargaining"),
    seoTitle: "Kolektívne pracovné spory a kolektívne vyjednávanie",
    seoDescription: "Podpora sociálneho dialógu, kolektívneho vyjednávania a riešenia kolektívnych pracovných sporov pre zamestnávateľov a zástupcov zamestnancov.",
    intro: copy("Pomáhame zamestnávateľom a zástupcom zamestnancov viesť vecný sociálny dialóg, lepšie porozumieť vzájomným záujmom a hľadať priestor pre dohodu.", "We help employers and employee representatives engage in constructive social dialogue, understand each other's interests and identify opportunities for agreement."),
    image: "/images/process-office.png",
    imageAlt: copy("Zasadacia miestnosť na kolektívne rokovania", "Meeting room for collective negotiations"),
    audience: copy("Podpora je určená zamestnávateľom, odborovým organizáciám a zástupcom zamestnancov. JUDr. Marcela Koprivňanská je zapísaná v zozname sprostredkovateľov kolektívnych pracovnoprávnych sporov vedenom Ministerstvom práce, sociálnych vecí a rodiny SR.", "Support is intended for employers, trade unions and employee representatives. JUDr. Marcela Koprivňanská is listed as a conciliator for collective labour disputes by the Slovak Ministry of Labour, Social Affairs and Family."),
    situationsTitle: copy("V čom vieme poskytnúť podporu", "Where we can provide support"),
    situations: [
      copy("Náročné rokovania pri kolektívnom vyjednávaní.", "Challenging negotiations during collective bargaining."),
      copy("Rozdielne stanoviská k podmienkam kolektívnej zmluvy.", "Differing positions on the terms of a collective agreement."),
      copy("Komunikačné bariéry medzi zamestnávateľom a zástupcami zamestnancov.", "Communication barriers between employers and employee representatives."),
      copy("Podpora pri obnovovaní sociálneho dialógu a hľadaní spoločných záujmov.", "Support in restoring social dialogue and identifying shared interests.")
    ],
    approach: copy("V úvodnej konzultácii si ujasníme povahu sporu a cieľ spolupráce. Podľa okolností posúdime vhodný postup, či už ide o facilitáciu rokovaní alebo sprostredkovanie kolektívneho pracovného sporu.", "At the initial consultation we clarify the nature of the dispute and the goal of the engagement. Depending on the circumstances, we assess the appropriate approach, whether facilitation of negotiations or conciliation of a collective labour dispute."),
    related: ["sluzby-pre-firmy", "facilitacia", "pracovna-mediacia"],
    cardDescription: copy("Podpora sociálneho dialógu, kolektívneho vyjednávania a riešenia sporov.", "Support for social dialogue, collective bargaining and dispute resolution.")
  },
  "obchodna-mediacia": {
    title: copy("Obchodná mediácia", "Commercial mediation"),
    seoTitle: "Obchodná mediácia Bratislava – riešenie obchodných sporov",
    seoDescription: "Mimosúdne riešenie obchodných sporov a konfliktov medzi obchodnými partnermi. Profesionálna mediácia s právnickou praxou v Bratislave.",
    intro: copy("Obchodná mediácia pomáha podnikateľom a obchodným partnerom hľadať praktické riešenie sporu, zohľadniť čas aj náklady a podľa možností zachovať obchodné vzťahy.", "Commercial mediation helps businesses and commercial partners seek practical solutions to disputes, consider time and costs, and where possible preserve their business relationships."),
    image: "/images/office-round-table.png",
    imageAlt: copy("Kancelária na rokovanie obchodných partnerov", "Office for discussions between business partners"),
    audience: copy("Službu môžu využiť podnikatelia, spoločnosti, spoločníci a zmluvní partneri, ktorí chcú riešiť vzniknutý obchodný spor prostredníctvom mediácie.", "The service is available to entrepreneurs, companies, business partners and contracting parties seeking to resolve a commercial dispute through mediation."),
    situationsTitle: copy("Typické obchodné spory", "Typical commercial disputes"),
    situations: [
      copy("Nedorozumenia pri plnení obchodných zmlúv.", "Disagreements about performance under commercial contracts."),
      copy("Sporné platby, dodávky alebo kvalita plnenia.", "Disputed payments, deliveries or performance quality."),
      copy("Konflikty medzi obchodnými partnermi alebo spoločníkmi.", "Conflicts between commercial or business partners."),
      copy("Spory pri zmene alebo ukončení obchodnej spolupráce.", "Disputes relating to changes in or the end of a business relationship.")
    ],
    approach: copy("Po úvodnom posúdení sporu pomáhame stranám viesť dôvernú a vecnú diskusiu o možnostiach riešenia. Cieľom je dohoda, ktorá zohľadňuje ich právne aj praktické záujmy.", "After an initial dispute assessment, we help the parties discuss possible solutions in a confidential and constructive setting. The aim is an agreement that reflects their legal and practical interests."),
    related: ["firemna-mediacia", "sluzby-pre-firmy", "facilitacia"],
    cardDescription: copy("Mimosúdne riešenie zmluvných a partnerských obchodných sporov.", "Out-of-court resolution of contractual and business partner disputes.")
  },
  "rodinna-mediacia": {
    title: copy("Rodinná mediácia", "Family mediation"),
    seoTitle: "Rodinná mediácia Bratislava – riešenie rodinných sporov",
    seoDescription: "Dôverná rodinná mediácia v Bratislave pri rozchode, rozvode, rodičovských otázkach a konfliktoch v rodine. Akreditované mediátorky s právnickou praxou.",
    intro: copy("Rodinná mediácia vytvára bezpečný a dôverný priestor na rozhovor o náročných rodinných situáciách a na hľadanie praktickej dohody s rešpektom k potrebám zúčastnených.", "Family mediation provides a confidential, supportive setting to discuss difficult family situations and find practical agreements with respect for the needs of those involved."),
    image: "/images/about-office.png",
    imageAlt: copy("Pokojná kancelária na mediačné rozhovory", "Quiet office for mediation conversations"),
    audience: copy("Je určená rodičom, partnerom i ďalším členom rodiny, ktorí chcú komunikovať o sporných otázkach s pomocou nestrannej tretej osoby.", "It is intended for parents, partners and other family members who wish to discuss disputed issues with the help of an impartial third party."),
    situationsTitle: copy("Kedy môže pomôcť rodinná mediácia", "When family mediation may help"),
    situations: [
      copy("Rozchod alebo rozvod a dohoda o praktických otázkach.", "Separation or divorce and agreement on practical matters."),
      copy("Komunikácia rodičov a starostlivosť o deti.", "Communication between parents and arrangements for children."),
      copy("Rozdielne predstavy o rodinných či majetkových záležitostiach.", "Differing views on family or property matters."),
      copy("Dlhodobé konflikty medzi členmi rodiny.", "Long-standing conflicts between family members.")
    ],
    approach: copy("Na úvod si prejdeme Vašu situáciu a posúdime, či je mediácia vhodná. Počas stretnutí mediátorka pomáha stranám komunikovať o náročných témach, zvažovať možnosti a pracovať na dohode vlastným tempom.", "We begin by reviewing your situation and assessing whether mediation is appropriate. During meetings, the mediator helps the parties discuss difficult issues, consider their options and work towards agreement at their own pace."),
    related: ["co-je-mediacia", "ako-prebieha-mediacia", "cennik"],
    cardDescription: copy("Konštruktívne riešenie náročných rodinných a rodičovských otázok.", "Constructive resolution of difficult family and parenting issues.")
  },
  "prevencia-konfliktov-na-pracovisku": {
    title: copy("Prevencia a riešenie konfliktov na pracovisku", "Workplace conflict prevention and resolution"),
    seoTitle: "Prevencia a riešenie konfliktov na pracovisku",
    seoDescription: "Podpora HR, manažmentu a pracovných tímov pri prevencii konfliktov, zlepšovaní komunikácie a riešení napätia na pracovisku.",
    intro: copy("Včasné pomenovanie problémov a konštruktívna komunikácia môžu pomôcť predchádzať eskalácii konfliktov a podporiť zdravé pracovné vzťahy.", "Identifying problems early and communicating constructively can help prevent conflict escalation and support healthy working relationships."),
    image: "/images/process-table.png",
    imageAlt: copy("Priestor na rozhovor pracovného tímu", "Space for a team discussion"),
    audience: copy("Služba je určená zamestnávateľom, HR manažérom, vedúcim pracovníkom a tímom, ktoré chcú včas reagovať na napätie a zlepšovať spoluprácu.", "The service is intended for employers, HR managers, team leaders and teams seeking to address tension early and improve collaboration."),
    situationsTitle: copy("Na čo sa môžeme zamerať", "What we can focus on"),
    situations: [
      copy("Včasné identifikovanie opakujúcich sa komunikačných problémov.", "Early identification of recurring communication problems."),
      copy("Vedenie konštruktívnych diskusií o príčinách napätia.", "Guiding constructive discussions about the causes of tension."),
      copy("Rozvoj spolupráce pri náročných zmenách v tímoch.", "Developing collaboration during challenging team changes."),
      copy("Dohoda o praktických pravidlách ďalšej komunikácie a spolupráce.", "Agreement on practical principles for future communication and collaboration.")
    ],
    approach: copy("Spoločne zadefinujeme cieľ, zúčastnené skupiny a vhodný spôsob práce. Podľa povahy problému zvolíme facilitované stretnutie, pracovnú mediáciu alebo iný vhodný formát dialógu.", "We define the objectives, participating groups and suitable approach together. Depending on the nature of the issue, we choose a facilitated meeting, workplace mediation or another suitable dialogue format."),
    related: ["sluzby-pre-firmy", "facilitacia", "pracovna-mediacia", "firemna-mediacia"],
    cardDescription: copy("Včasné riešenie napätia, zrozumiteľná komunikácia a spolupráca.", "Early resolution of tension, clear communication and collaboration.")
  }
};

export const featuredServiceSlugs = ["pracovna-mediacia", "facilitacia", "sluzby-pre-firmy"];

export const relatedLegacyPages: Record<string, { title: BilingualText; cardDescription: BilingualText }> = {
  "co-je-mediacia": {
    title: copy("Čo je mediácia?", "What is mediation?"),
    cardDescription: copy("Zistite, ako mediácia pomáha pri riešení sporov.", "Learn how mediation helps resolve disputes.")
  },
  "ako-prebieha-mediacia": {
    title: copy("Ako prebieha mediácia", "Mediation process"),
    cardDescription: copy("Prehľad krokov od prvého kontaktu až po možnú dohodu.", "An overview of the steps from first contact to a possible agreement.")
  },
  cennik: {
    title: copy("Cenník", "Price list"),
    cardDescription: copy("Informácie o odmene a podmienkach poskytovania služieb.", "Information on fees and conditions of service.")
  }
};
