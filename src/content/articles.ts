// Articoli della Newsletter FC (ex blog). Testo integrale fornito da Fabio,
// convertito in Markdown e renderizzato con react-markdown.
// Ordine: dal più recente (#08) al più vecchio (#01).

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string; // ISO
  dateLabel: string;
  readingTime: string;
  badge?: string;
  heroImage?: string; // es. "/img/articles/<slug>-hero.jpg"
  heroAlt?: string; // testo alternativo (SEO/accessibilità)
  youtubeId?: string; // se presente, mostra il player YouTube sotto la copertina (es. guide video)
  excerpt: string;
  body: string;
  // Versione inglese (opzionale): se assente, l'articolo resta solo italiano.
  en?: {
    title: string;
    description: string;
    excerpt: string;
    body: string;
    category?: string;
    dateLabel?: string;
    heroAlt?: string;
  };
};

export const articles: Article[] = [
  {
    slug: "fc-27-season-3-barclaysmen-jota-gratis-eroi-premier",
    title: "FC 27 Season 3: Jota gratis per tutti, nuovi Eroi Premier e cosa fare subito",
    description:
      "FC 27: Diogo Jota Eroe 86 gratis fino al 2 gennaio, Season 3 Premier League Barclaysmen dal 4 dicembre con nuovi Eroi, token store, Hazard e Bale nel Season Pass. Cosa fare subito.",
    category: "News",
    date: "2026-12-03",
    dateLabel: "3 Dicembre 2026",
    readingTime: "6 min",
    badge: "Season",
    heroImage: "/img/articles/fc-27-season-3-barclaysmen-jota-gratis-eroi-premier-hero.jpg",
    heroAlt:
      "EA FC 27 Season 3: Fabio Denuzzo davanti a uno stadio della Premier League con le nuove carte Eroe e la scritta Season 3 Nuovi Eroi",
    excerpt:
      "Jota torna in FC 27 come Eroe gratis per tutti, e domani parte la Season 3 a tema Premier League. Ti dico cosa arriva, cosa è confermato rispetto ai leak e come muoverti dal primo giorno.",
    body: `Due notizie in due giorni. Ieri EA ha riportato **Diogo Jota** in Ultimate Team con una carta Eroe **gratis per tutti**. Domani parte la **Season 3**, tutta dedicata alla **Premier League**. Ti dico cosa arriva e come muoverti.

> ⚠️ Nota: i dettagli della Season 3 vengono dall'annuncio di EA ripreso dalla stampa di settore. L'Icona in arrivo e alcuni Eroi non sono ancora stati nominati ufficialmente.

## Jota Eroe 86, gratis fino al 2 gennaio

EA ha aggiunto **Diogo Jota** come **Eroe base 86**, con il benestare della sua famiglia. Arriva a ridosso del suo compleanno, il 4 dicembre.

- **Come averlo:** basta **entrare in FC 27** durante l'evento. Insieme alla carta arrivano i tifo di **Portogallo, Liverpool, Wolves e Porto**.
- **Fino a quando:** fino al **2 gennaio alle 19:00** italiane.

Non serve altro: entra, prendilo e mettilo nel club. È un bel modo di ricordarlo.

## Season 3: date e campagne

La **Season 3, Premier League Barclaysmen**, parte **domani, 4 dicembre**, dura circa **sei settimane** e arriva fino al **15 gennaio**. Le campagne principali annunciate:

- **Festive Showdowns:** dall'11 al 18 dicembre
- **Winter Wildcards:** dal 18 dicembre al 1° gennaio
- **Running Riot:** dal 1° all'8 gennaio

Il **Team of the Year** resta nella Season 4.

## I nuovi Eroi Premier

Gli Eroi della campagna sono **sei carte 86**:

- **Daniel Sturridge**
- **Rafael van der Vaart**
- **Morten Gamst Pedersen**
- **Jay-Jay Okocha**
- **Gilberto Silva**
- **Tim Howard**

Le carte salgono a **87 il 12 gennaio** e, con un'Evo da obiettivi, possono arrivare a **88**.

In tutta la stagione arrivano **nove nuovi Eroi**: oltre a Sturridge, Van der Vaart e Pedersen, ci sono anche **Samir Nasri, Tugay Kerimoğlu e Leighton Baines**. EA aggiunge anche **un'Icona** alla classe del 2027, ma non ha ancora detto chi è.

### Rispetto ai leak

Nell'[articolo dell'11 novembre](/newsletter/fc-27-season-3-nuovi-eroi-icone-david-silva-jota) avevamo una lista di 12 nomi. Ad oggi risultano confermati **Jota, Sturridge, Van der Vaart, Pedersen, Nasri, Kerimoğlu e Baines**. Non ci sono ancora conferme per **David Silva, Defoe, Carrick, Hyypiä e Kolo Touré**. Silva era dato come Icona, e l'Icona della stagione non ha ancora un nome. Okocha, Gilberto Silva e Tim Howard invece nella lista non c'erano.

## Token store, Season Pass e Gallery

**Token store Premier League Barclaysmen:**

- **21 giocatori**, tra cui Kerimoğlu, Nasri e Baines;
- **8 pacchetti ripetibili**, gli stemmi di Aston Villa e Liverpool;
- **Evo** per difesa, centrocampo e attacco.

I token si guadagnano con **eventi live, obiettivi** e premi di **Rivals, Rush e Squad Battles**.

**Season Pass:**

- **gratis:** 10 tifo Premier League e **Eden Hazard** al livello 30;
- **premium:** **Gareth Bale** al livello 30, più le carte FC Heritage di **Vardy, Giroud e Xhaka**.

**Gallery:** nuovi set di Liga MX, Liga Portugal e Süper Lig, più un set Premier League da 10 giocatori. Nel negozio dei token Gallery arrivano tre Evo per i giocatori Hall of FUT base.

C'è anche una novità sui progressi: in alcuni eventi live le partite **contro l'IA e online** sommano punti nello stesso conto, con gol, contrasti e intercetti. Le vittorie valgono di più e le difficoltà più alte danno moltiplicatori.

## Cosa farei dal primo giorno

1. **Prendi Jota adesso.** Entra nel gioco e riscattalo: non serve aspettare.
2. **Non spendere i token subito.** Guarda prima tutto il negozio e scegli il giocatore che serve davvero alla tua squadra, non quello col nome più famoso.
3. **Farma i token mentre giochi.** Rivals, Rush e Squad Battles li danno: fai quello che faresti comunque, ma con la testa all'obiettivo.
4. **Hazard è gratis al livello 30.** Gioca gli obiettivi settimanali con costanza e ci arrivi senza fretta entro il 15 gennaio.
5. **Non aprire pacchetti solo per gli Eroi Premier.** Le probabilità sono basse e salgono a 87 solo il 12 gennaio: valuta con calma a metà stagione.
6. **Questa settimana c'è anche il TOTW 12**, guidato da **Raphinha 90**, nei pacchetti fino al 9 dicembre.

## Il consiglio del coach

La Season 3 è lunga e piena di carte gratis: chi gioca con regolarità e spende i token con criterio arriva a metà gennaio con una squadra molto più forte, senza buttare crediti. E con le Festive Showdowns e le Wildcards in arrivo, la differenza la farà come giochi nelle Weekend League delle feste. Se vuoi arrivarci preparato, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [i leak sulla Season 3](/newsletter/fc-27-season-3-nuovi-eroi-icone-david-silva-jota), [la patch dei terzini](/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia) e [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Fonti: annuncio di EA riportato da [VGC](https://www.videogameschronicle.com/news/ea-sports-fc-is-marking-late-footballer-diogo-jotas-return-to-ultimate-team-by-giving-every-player-his-hero-card-for-free/) e [SportBible](https://sportbible.com/football/football-news/liverpool/ea-fc-27-diogo-jota-tribute-fifa-442991-20261202) per Jota, [ConsolePCGaming](https://consolepcgaming.com/ea-sports-fc-27-season-3-will-add-premier-league-heroes-and-flexible-fut-progression/) per la Season 3, [SoccerGaming](https://soccergaming.com/fc-27-totw-12-full-players-list-revealed) per il TOTW 12. Informazioni al 3 dicembre 2026: EA può cambiare date e contenuti.*`,
    en: {
      title: "FC 27 Season 3: Free Jota for Everyone, New Premier League Heroes and What to Do Now",
      description:
        "FC 27: free Diogo Jota 86 Hero until January 2, Season 3 Premier League Barclaysmen from December 4 with new Heroes, a token store, Hazard and Bale in the Season Pass. What to do right away.",
      category: "News",
      dateLabel: "December 3, 2026",
      heroAlt:
        "EA FC 27 Season 3: Fabio Denuzzo in front of a Premier League stadium with the new Hero cards and the title Season 3 New Heroes",
      excerpt:
        "Jota is back in FC 27 as a free Hero for everyone, and Season 3 starts tomorrow with a Premier League theme. I tell you what is coming, what is confirmed compared with the leaks and how to move from day one.",
      body: `Two pieces of news in two days. Yesterday EA brought **Diogo Jota** back to Ultimate Team with a Hero card **free for everyone**. Tomorrow **Season 3** starts, fully dedicated to the **Premier League**. Here is what is coming and how to move.

> ⚠️ Note: the Season 3 details come from EA's announcement as reported by the gaming press. The incoming Icon and some Heroes have not been officially named yet.

## Jota 86 Hero, free until January 2

EA has added **Diogo Jota** as an **86-rated base Hero**, with his family's blessing. It lands right before his birthday, on December 4.

- **How to get it:** just **log into FC 27** during the event. The card comes with **Portugal, Liverpool, Wolves and Porto** tifos.
- **Until when:** until **January 2 at 6pm GMT**.

Nothing else needed: log in, claim it and keep it in your club. It is a nice way to remember him.

## Season 3: dates and campaigns

**Season 3, Premier League Barclaysmen**, starts **tomorrow, December 4**, lasts about **six weeks** and runs until **January 15**. The main announced campaigns:

- **Festive Showdowns:** December 11 to 18
- **Winter Wildcards:** December 18 to January 1
- **Running Riot:** January 1 to 8

**Team of the Year** stays in Season 4.

## The new Premier League Heroes

The campaign Heroes are **six 86-rated cards**:

- **Daniel Sturridge**
- **Rafael van der Vaart**
- **Morten Gamst Pedersen**
- **Jay-Jay Okocha**
- **Gilberto Silva**
- **Tim Howard**

The cards go up to **87 on January 12** and, with an Evolution from objectives, can reach **88**.

Across the whole season **nine new Heroes** arrive: besides Sturridge, Van der Vaart and Pedersen, there are also **Samir Nasri, Tugay Kerimoğlu and Leighton Baines**. EA is also adding **an Icon** to the 2027 class, but has not said who yet.

### Compared with the leaks

In the [November 11 article](/en/newsletter/fc-27-season-3-nuovi-eroi-icone-david-silva-jota) we had a list of 12 names. As of today **Jota, Sturridge, Van der Vaart, Pedersen, Nasri, Kerimoğlu and Baines** are confirmed. There is no confirmation yet for **David Silva, Defoe, Carrick, Hyypiä and Kolo Touré**. Silva was tipped as the Icon, and the season's Icon has no name yet. Okocha, Gilberto Silva and Tim Howard, on the other hand, were not on the list.

## Token store, Season Pass and Gallery

**Premier League Barclaysmen token store:**

- **21 players**, including Kerimoğlu, Nasri and Baines;
- **8 repeatable packs**, Aston Villa and Liverpool crests;
- **Evolutions** for defence, midfield and attack.

Tokens come from **live events, objectives** and **Rivals, Rush and Squad Battles** rewards.

**Season Pass:**

- **free:** 10 Premier League tifos and **Eden Hazard** at level 30;
- **premium:** **Gareth Bale** at level 30, plus FC Heritage cards of **Vardy, Giroud and Xhaka**.

**Gallery:** new Liga MX, Liga Portugal and Süper Lig sets, plus a 10-player Premier League set. The Gallery token store adds three Evolutions for base Hall of FUT players.

There is also a progression change: in some live events, matches **against the AI and online** add points to the same total, with goals, tackles and interceptions. Wins are worth the most and higher difficulties give multipliers.

## What I would do from day one

1. **Claim Jota now.** Log in and grab it: no need to wait.
2. **Do not spend tokens straight away.** Look at the whole store first and pick the player your squad really needs, not the most famous name.
3. **Farm tokens while you play.** Rivals, Rush and Squad Battles give them: do what you would do anyway, with the goal in mind.
4. **Hazard is free at level 30.** Play the weekly objectives consistently and you will get there without rushing before January 15.
5. **Do not open packs just for the Premier League Heroes.** The odds are low and they only go up to 87 on January 12: reassess calmly mid-season.
6. **This week there is also TOTW 12**, headlined by **Raphinha 90**, in packs until December 9.

## The coach's take

Season 3 is long and full of free cards: whoever plays consistently and spends tokens wisely reaches mid-January with a much stronger squad, without wasting coins. And with Festive Showdowns and Wildcards coming, the difference will be how you play in the holiday Weekend Leagues. If you want to get there prepared, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [the Season 3 leaks](/en/newsletter/fc-27-season-3-nuovi-eroi-icone-david-silva-jota), [the fullback patch](/en/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia) and [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Sources: EA's announcement as reported by [VGC](https://www.videogameschronicle.com/news/ea-sports-fc-is-marking-late-footballer-diogo-jotas-return-to-ultimate-team-by-giving-every-player-his-hero-card-for-free/) and [SportBible](https://sportbible.com/football/football-news/liverpool/ea-fc-27-diogo-jota-tribute-fifa-442991-20261202) for Jota, [ConsolePCGaming](https://consolepcgaming.com/ea-sports-fc-27-season-3-will-add-premier-league-heroes-and-flexible-fut-progression/) for Season 3, [SoccerGaming](https://soccergaming.com/fc-27-totw-12-full-players-list-revealed) for TOTW 12. Information as of December 3, 2026: EA may change dates and content.*`,
    },
  },
  {
    slug: "fc-27-season-3-nuovi-eroi-icone-david-silva-jota",
    title: "FC 27, Season 3 dal 3 dicembre: David Silva, Jota e i nuovi Eroi in arrivo",
    description:
      "FC 27: con la Season 3 del 3 dicembre arrivano nuovi Eroi e Icone, da David Silva a Diogo Jota, Defoe e Carrick. Più Chiesa e Goretzka in SBC, la patch 1.2 e cosa fare ora col fodder.",
    category: "News",
    date: "2026-11-11",
    dateLabel: "11 Novembre 2026",
    readingTime: "7 min",
    badge: "Leak",
    heroImage: "/img/articles/fc-27-season-3-nuovi-eroi-icone-david-silva-jota-hero.jpg",
    heroAlt:
      "EA FC 27: le carte leak di David Silva Icona 91 CAM con la maglia del Manchester City e Diogo Jota Eroe 86 ST con la maglia del Liverpool",
    excerpt:
      "Niente più Hall of FUT, ma con la Season 3 arrivano 12 nuovi nomi tra Icone ed Eroi, quasi tutti legati alla Premier League. Ti dico chi sono, cosa arriva venerdì e come muoverti col fodder.",
    body: `Con la Hall of FUT avevamo iniziato a sognare: se EA può aggiungere le leggende di FIFA, perché non anche altre? Invece la notizia di queste settimane è che in FC 27 **non arriveranno altri giocatori Hall of FUT**.

Però la porta non è chiusa: con la **Season 3**, che parte il **3 dicembre**, arrivano **nuovi Eroi e nuove Icone**. E da ieri circola la lista dei nomi. Ti spiego chi sono, cosa arriva già venerdì e cosa fare adesso col mercato.

> ⚠️ Nota: la lista dei giocatori, i rating e le carte che vedi in giro **arrivano da leak** (FifaTradingRomania e ASY FUT) e non sono confermati da EA. Le immagini delle carte sono ricostruzioni dei leaker, non carte ufficiali.

## Season 3: cosa sappiamo

Nella roadmap ufficiale di EA, la Season 3 (dicembre-gennaio) ha una voce chiara: **"New Historic Players"**, una nuova campagna in arrivo. Accanto ci sono **Winter Wildcards**, **Festive Showdowns**, nuovi eventi live e un aggiornamento per rendere le **SBC più snelle**. Il **Team of the Year** invece è nella Season 4.

Secondo i leak, la Season 3 si chiamerà **"Barclaysmen"**, sarà tutta a tema **calcio inglese** e porterà anche nuove ricompense della **Gallery**.

## I 12 nomi della lista

Ecco i giocatori usciti nei leak:

- **David Silva** (probabilmente come Icona)
- **Diogo Jota**
- **Tugay Kerimoğlu**
- **Kolo Touré**
- **Samir Nasri**
- **Sami Hyypiä**
- **Rafael van der Vaart**
- **Leighton Baines**
- **Daniel Sturridge**
- **Michael Carrick**
- **Jermain Defoe**
- **Morten Gamst Pedersen**

Quasi tutti hanno fatto la storia in **Premier League**, e torna con il tema della stagione. Qualcuno dirà che non tutti meritano una carta Eroe, ma per chi gioca da anni a FIFA tanti di questi nomi sono ricordi veri: Defoe, Sturridge e Carrick hanno avuto carte che abbiamo usato in tanti.

**Diogo Jota** merita un pensiero a parte: vederlo di nuovo nel gioco con una carta speciale è un bel gesto.

### Come si otterranno

Qui non c'è ancora niente di ufficiale. Un leak parla di carte legate al **Season Pass**, altre potrebbero arrivare con obiettivi, SBC o la nuova campagna. Spero che non siano **solo nei pacchetti**: una versione giocabile ottenibile senza fortuna farebbe la differenza.

### E Coutinho, Nainggolan, Busquets, Jordi Alba?

Qualche settimana fa questi nomi erano comparsi nei file del gioco. A parte Jota, **nessuno è nella lista**. Visto che non arriveranno altri Hall of FUT e che la stagione è a tema inglese, io non li aspetterei a breve.

## Venerdì: Chiesa e Goretzka in SBC

Prima della Season 3 c'è la promo **Hall of FUT Unleashed**, e i leak danno due SBC molto interessanti:

- **Federico Chiesa 86 RM** (Liverpool): PAC 92, SHO 85, PAS 81, DRI 88, DEF 50, PHY 77. Il gold ha anche ST e RW, quindi potrebbe giocare punta o esterno. Una carta da Premier che si collega facile in molte squadre.
- **Leon Goretzka 86 CDM** (Aston Villa): PAC 82, SHO 82, PAS 85, DRI 84, DEF 84, PHY 86. Ha 80 o più in ogni statistica: un mediano completo.

Si parla anche di una SBC di **Florenzi**. Tra Calafiori, Chiesa e Florenzi, è un periodo pieno di italiani.

Un dettaglio: le carte **FC Heritage** del Season Pass hanno quasi lo stesso design della Hall of FUT, ma secondo me **non hanno il bonus intesa** dei giocatori Hall of FUT, che sono sempre a intesa piena nel loro ruolo. Prima di costruire la squadra intorno a Chiesa o Goretzka, aspetta di vedere la carta vera.

## Fodder: è il momento di muoversi

Con SBC così in arrivo, il fodder sta già salendo. Dopo le SBC di lunedì gli **87** sono passati da meno di 7.000 a circa **7.700**, gli **86** sono a **5.700** e gli **85** a **2.900**. Subito dopo l'uscita di Mbappé, per qualche ora gli **89** sono scesi a **17-18.000**: chi ha comprato lì ha fatto bene.

Come mi muoverei:

1. **Se vuoi fare Chiesa o Goretzka, compra il fodder adesso**, non quando escono le SBC: il giorno dell'uscita i prezzi salgono.
2. **I momenti migliori per comprare** sono quando entra offerta sul mercato: **giovedì dopo i premi Rivals**, comprando all'asta, oppure **oggi** se tornano i pacchetti dello store.
3. **Se hai già fodder, tienilo:** con queste SBC e i prossimi POTM la domanda resta alta. Un **90 a circa 30.000** resta un buon prezzo d'ingresso.

## La patch 1.2: poco cambia

Ieri è uscito il **Title Update 1.2**, con le prime modifiche al gameplay. Le prime impressioni sono di un aggiornamento **piccolo**:

- i **terzini** restano un po' più in linea con la difesa, come promesso (ne ho parlato nell'[articolo sulla patch](/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia));
- qualche **gol da calcio d'inizio** in meno;
- la **difesa molto alta (95 di profondità)** resta un tema: girano già clip in cui sembra ancora efficace.

Quello che manca è un intervento sugli **attaccanti che recuperano palla troppo facilmente** dopo averla persa: oggi un attaccante piccolo e veloce intercetta quasi come un difensore. EA ha detto che modifiche su **tiro e intercetti** arriveranno più avanti.

Il mio consiglio: **non giudicare la patch dai video su X**. Gioca qualche partita, guarda come si comporta la tua difesa e adatta la squadra.

## Le altre cose da fare oggi

- **POTM Liga F:** non è Guijarro, ma è la SBC POTM **più economica dell'anno** (circa 14.000 di item score). Fatela, anche solo per la Gallery.
- **Note degli sviluppatori FUT:** escono oggi, con novità su Evo, SBC e premi. Le Evo finora sono state molto indietro, vediamo cosa cambia.
- **TOTW:** esce oggi. Tieni d'occhio le carte da 80 in su a prezzo minimo per le Evo future.
- **POTM in arrivo:** le votazioni di Premier, Serie A e Bundesliga sono chiuse. Serie A e Bundesliga potrebbero arrivare già giovedì, la Premier venerdì.
- **RTTK femminile:** le partite di Champions femminile sono iniziate e le carte stanno già muovendosi: le squadre che vincono e segnano sono a metà strada verso i primi upgrade.

## Il consiglio del coach

Le nuove Icone e i nuovi Eroi arrivano tra tre settimane: adesso non serve risparmiare per loro, serve giocare bene le prossime settimane. Prendi il fodder prima delle SBC, fai la Liga F POTM e prova la patch con le tue mani. E se dopo la patch la tua difesa non ti convince, lavoriamoci insieme: 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [la patch dei terzini](/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia), [la SBC di Mbappé POTM](/newsletter/fc-27-sbc-mbappe-potm-92-conviene-costo) e [Road to the Knockouts](/newsletter/fc-27-road-to-the-knockouts-rttk-data-giocatori-upgrade).

---

*Fonti: [roadmap e Pitch Notes ufficiali di EA SPORTS FC 27](https://www.ea.com/games/ea-sports-fc/fc-27/news/update-v1-2-pitch-notes), leak di FifaTradingRomania e ASY FUT riportati nel [video di TheFutAccountant dell'11 novembre](https://www.youtube.com/watch?v=zZKZ14TduiM). Prezzi del fodder all'11 novembre 2026. Lista dei giocatori, rating e date delle SBC non sono confermati da EA.*`,
    en: {
      title: "FC 27 Season 3 from December 3: David Silva, Jota and the New Heroes on the Way",
      description:
        "FC 27: Season 3 starts on December 3 with new Heroes and Icons, from David Silva to Diogo Jota, Defoe and Carrick. Plus Chiesa and Goretzka SBCs, patch 1.2 and what to do with fodder now.",
      category: "News",
      dateLabel: "November 11, 2026",
      heroAlt:
        "EA FC 27: the leaked cards of David Silva 91 CAM Icon in a Manchester City shirt and Diogo Jota 86 ST Hero in a Liverpool shirt",
      excerpt:
        "No more Hall of FUT, but Season 3 brings 12 new names between Icons and Heroes, almost all tied to the Premier League. I tell you who they are, what drops on Friday and how to move with fodder.",
      body: `Hall of FUT got us dreaming: if EA can add FIFA legends, why not more? Instead, the news of the last few weeks is that **no more Hall of FUT players are coming to FC 27**.

The door is not shut, though: **Season 3**, starting on **December 3**, brings **new Heroes and new Icons**. And since yesterday the list of names is out. I explain who they are, what arrives as early as Friday and what to do with the market now.

> ⚠️ Note: the player list, ratings and cards you see around **come from leaks** (FifaTradingRomania and ASY FUT) and are not confirmed by EA. The card images are leaker reconstructions, not official cards.

## Season 3: what we know

On EA's official roadmap, Season 3 (December-January) has a clear item: **"New Historic Players"**, a new campaign coming soon. Next to it are **Winter Wildcards**, **Festive Showdowns**, new live events and an update to make **SBCs more streamlined**. **Team of the Year** is in Season 4.

According to the leaks, Season 3 will be called **"Barclaysmen"**, fully themed on **English football**, and it will also bring new **Gallery** rewards.

## The 12 names on the list

These are the players in the leaks:

- **David Silva** (probably as an Icon)
- **Diogo Jota**
- **Tugay Kerimoğlu**
- **Kolo Touré**
- **Samir Nasri**
- **Sami Hyypiä**
- **Rafael van der Vaart**
- **Leighton Baines**
- **Daniel Sturridge**
- **Michael Carrick**
- **Jermain Defoe**
- **Morten Gamst Pedersen**

Almost all of them made history in the **Premier League**, which fits the season theme. Some will say not all of them deserve a Hero card, but for anyone who has played FIFA for years many of these names are real memories: Defoe, Sturridge and Carrick had cards that lots of us used.

**Diogo Jota** deserves a special mention: seeing him back in the game with a special card is a nice gesture.

### How they will be available

Nothing is official yet. One leak talks about cards tied to the **Season Pass**, others could come through objectives, SBCs or the new campaign. I hope they are not **only in packs**: a usable version you can get without luck would make a big difference.

### What about Coutinho, Nainggolan, Busquets, Jordi Alba?

A few weeks ago these names showed up in the game files. Apart from Jota, **none of them is on the list**. Since no more Hall of FUT players are coming and the season is English-themed, I would not expect them any time soon.

## Friday: Chiesa and Goretzka SBCs

Before Season 3 there is the **Hall of FUT Unleashed** promo, and the leaks point to two very interesting SBCs:

- **Federico Chiesa 86 RM** (Liverpool): PAC 92, SHO 85, PAS 81, DRI 88, DEF 50, PHY 77. His gold also has ST and RW, so he could play up front or out wide. A Premier League card that links easily in many squads.
- **Leon Goretzka 86 CDM** (Aston Villa): PAC 82, SHO 82, PAS 85, DRI 84, DEF 84, PHY 86. He has 80 or more in every stat: a complete holding midfielder.

There is also talk of a **Florenzi** SBC. Between Calafiori, Chiesa and Florenzi, it is a period full of Italians.

One detail: the **FC Heritage** Season Pass cards have almost the same design as Hall of FUT, but in my view they **do not get the chemistry bonus** of Hall of FUT players, who are always on full chemistry in their position. Before building a squad around Chiesa or Goretzka, wait to see the real card.

## Fodder: time to move

With SBCs like these coming, fodder is already rising. After Monday's SBCs, **87s** went from under 7,000 to around **7,700**, **86s** are at **5,700** and **85s** at **2,900**. Right after Mbappé dropped, **89s** fell to **17-18,000** for a few hours: whoever bought there did well.

How I would move:

1. **If you want Chiesa or Goretzka, buy fodder now**, not when the SBCs drop: prices rise on release day.
2. **The best times to buy** are when supply hits the market: **Thursday after Rivals rewards**, on bids, or **today** if the store packs come back.
3. **If you already have fodder, hold it:** with these SBCs and the next POTMs, demand stays high. A **90 at around 30,000** is still a good entry price.

## Patch 1.2: not much changes

Yesterday **Title Update 1.2** went live, with the first gameplay changes. First impressions point to a **small** update:

- **fullbacks** stay a bit more in line with the defence, as promised (I covered it in the [patch article](/en/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia));
- a few fewer **kick-off goals**;
- **very high defensive depth (95)** is still an issue: clips are already going around where it still looks effective.

What is missing is a fix for **attackers winning the ball back too easily** after losing it: right now a small, quick attacker intercepts almost like a defender. EA said changes to **shooting and interceptions** will come later.

My advice: **do not judge the patch from videos on X**. Play a few games, watch how your defence behaves and adapt your squad.

## Other things to do today

- **Liga F POTM:** it is not Guijarro, but it is the **cheapest POTM SBC of the year** (around 14,000 item score). Do it, even just for the Gallery.
- **FUT developer notes:** out today, with news on Evos, SBCs and rewards. Evos have been well behind so far, let's see what changes.
- **TOTW:** drops today. Watch the 80+ cards at minimum price for future Evos.
- **POTMs coming:** Premier League, Serie A and Bundesliga votes are closed. Serie A and Bundesliga could arrive as early as Thursday, the Premier League on Friday.
- **Women's RTTK:** the Women's Champions League games have started and the cards are already moving: teams that win and score are halfway to their first upgrades.

## The coach's take

The new Icons and Heroes arrive in three weeks: you do not need to save for them now, you need to play the next few weeks well. Get fodder before the SBCs, do the Liga F POTM and try the patch yourself. And if your defence does not convince you after the patch, let's work on it together: 👉 **[book your coaching here](/en/coaching)**.

Continue here: [the fullback patch](/en/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia), [the Mbappé POTM SBC](/en/newsletter/fc-27-sbc-mbappe-potm-92-conviene-costo) and [Road to the Knockouts](/en/newsletter/fc-27-road-to-the-knockouts-rttk-data-giocatori-upgrade).

---

*Sources: [EA SPORTS FC 27 official roadmap and Pitch Notes](https://www.ea.com/games/ea-sports-fc/fc-27/news/update-v1-2-pitch-notes), leaks by FifaTradingRomania and ASY FUT shown in [TheFutAccountant's November 11 video](https://www.youtube.com/watch?v=zZKZ14TduiM). Fodder prices as of November 11, 2026. Player list, ratings and SBC dates are not confirmed by EA.*`,
    },
  },
  {
    slug: "fc-27-sbc-mbappe-potm-92-conviene-costo",
    title: "FC 27, SBC Mbappé POTM 92: quanto costa davvero e conviene farla?",
    description:
      "FC 27: è uscita la SBC di Mbappé POTM LALIGA 92. Requisiti, costo reale in crediti, statistiche, differenze con il TOTW e con l'oro, e per chi conviene farla prima del 7 dicembre.",
    category: "Mercato",
    date: "2026-11-10",
    dateLabel: "10 Novembre 2026",
    readingTime: "6 min",
    badge: "SBC",
    heroImage: "/img/articles/fc-27-sbc-mbappe-potm-92-conviene-costo-hero.jpg",
    heroAlt:
      "EA FC 27: due carte POTM LALIGA di Mbappé 92 affiancate, una con la X rossa, e Fabio Denuzzo che le indica",
    excerpt:
      "La SBC di Mbappé POTM è arrivata: 5,2 milioni di item score, tra i 5,4 e i 6 milioni di crediti. Ti spiego cosa ti dà in più rispetto al TOTW e all'oro, e quando conviene farla.",
    body: `Ci siamo: la **SBC di Mbappé POTM LALIGA** di ottobre è uscita ieri sera, **lunedì 9 novembre** intorno alle 18, e scade il **7 dicembre**. È la SBC più grossa di FC 27 finora e se ne parla ovunque.

Nell'[articolo del 29 ottobre](/newsletter/fc-27-potm-mbappe-guijarro-fodder-quando-comprare) avevo previsto un **92** a circa 4 milioni di item score, cioè 5,5-6 milioni di crediti. Il rating era giusto e il costo in crediti quasi. L'uscita invece l'avevo data per venerdì 6, ed è arrivata lunedì. Ora che la carta c'è, vediamo se vale quei crediti.

> ⚠️ Nota: i costi qui sotto sono quelli rilevati tra il 9 e il 10 novembre e cambiano ogni giorno, soprattutto nei primi giorni di una SBC così grande.

## Requisiti e costo

La SBC è **una sola sfida**, senza intesa né campionati da rispettare:

- **5.200.000 di item score** con giocatori **da 45 in su**;
- si può fare **una volta sola**;
- scade il **7 dicembre**.

Quanto costa in crediti:

- **la via più economica:** tra **5,4 e 6,1 milioni**, ma con migliaia di carte da 84 da comprare;
- **la via consigliata:** circa **6,7 milioni**, con circa 1.200 carte tra 86 e 87;
- **la via più veloce:** oltre **18 milioni** con 88 e 90. Non ha senso.

Il punto è questo: risparmiare qualche centinaio di migliaia di crediti vuol dire comprare e inserire **migliaia di carte**. Se hai già tanto fodder nel club, il conto reale si abbassa di molto.

## La carta

**Mbappé POTM 92 ST**, con **LW** come seconda posizione:

- **PAC 97, SHO 92, PAS 81, DRI 93, DEF 30, PHY 77**
- dribbling a **5 stelle**, piede debole a **4 stelle**
- PlayStyle+ **Gamechanger**

È il Mbappé che conosciamo: velocità, dribbling e tiro di altissimo livello. Non serve che ti spieghi come gioca.

## Rispetto al TOTW e all'oro

Qui sta la vera domanda.

- **Il TOTW 92** ha praticamente **le stesse statistiche** (DEF 31, PHY 78) e il PlayStyle+ Quick Step. Il POTM aggiunge il **Gamechanger+** e la posizione **LW**. Se hai già il TOTW, la SBC ti dà pochissimo in più.
- **L'oro 91** costa circa **2,9 milioni** ed è vendibile. Il POTM costa più del doppio, ha +1 di rating e il Gamechanger+, ma è **non vendibile**: i crediti che ci metti non li rivedi più.

## Per chi conviene

**La farei se:**

- hai **tanto fodder nel club** e il costo reale per te è molto più basso dei 6 milioni;
- cerchi **un attaccante da tenere fino a primavera**: con l'aumento dei rating più lento di quest'anno, una carta così resta forte a lungo;
- non hai già un Mbappé e vuoi la versione migliore senza pagare il TOTW.

**La salterei se:**

- hai già il **TOTW**: stessa carta, con qualche differenza nei PlayStyle;
- dovresti comprare **tutto il fodder da zero** ai prezzi di oggi;
- ti mancano ancora pezzi in difesa o a centrocampo: con 6 milioni sistemi più di un ruolo.

## Come la farei

1. **Non comprare fodder nei primi giorni.** Ora tutti lo cercano e i prezzi sono più alti. Hai tempo fino al **7 dicembre**.
2. **Parti dal club:** metti dentro prima i doppioni e i giocatori che non usi, poi compra solo quello che manca.
3. **Compra all'asta**, non al compralo subito, e punta su **86-87**: sono il compromesso migliore tra prezzo e numero di carte.
4. **Occhio al Black Friday** (27 novembre): con tante SBC e pacchetti in arrivo il fodder può muoversi in entrambe le direzioni. Non lasciare tutto all'ultima settimana.

## E Patri Guijarro?

*Aggiornamento dell'11 novembre:* il POTM di ottobre della **Liga F** è uscito, ma **non è Guijarro**. È una SBC molto economica, circa 14.000 di item score, quindi da fare anche solo per la Gallery. Ne parlo nell'[articolo sulla Season 3](/newsletter/fc-27-season-3-nuovi-eroi-icone-david-silva-jota).

## Il consiglio del coach

Mbappé è una carta che vince le partite da sola, ma 6 milioni sono 6 milioni. Fai i conti con il tuo club, non con quello di un creator: se il fodder ce l'hai già, è un ottimo affare, se devi comprarlo tutto spesso conviene sistemare la squadra intera. E ricorda che le partite in Weekend League le vinci con le scelte in campo, non solo con un 97 di velocità. Se vuoi lavorare sul tuo gioco con me, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [quando comprare il fodder per il POTM](/newsletter/fc-27-potm-mbappe-guijarro-fodder-quando-comprare), [Road to the Knockouts](/newsletter/fc-27-road-to-the-knockouts-rttk-data-giocatori-upgrade) e [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Fonti: [FUT.GG](https://www.fut.gg/sbc/players/27-128-laliga-potm-october/) per requisiti e costi, [FUTFC](https://futfc.gg/fc-27-mbappe-laliga-potm/) per statistiche, PlayStyle e prezzo dell'oro, [FUTMind](https://futmind.com/articles/21654/fc-27-laliga-potm-october-sbc-requirements-cost-and-kylian-mbappe-player-review) e [FUTWIZ](https://www.futwiz.com/fc27/player/kylian-mbappe/120506) per scadenza e carta TOTW. Prezzi del 9-10 novembre 2026, cambiano in fretta; nessuna garanzia di guadagno.*`,
    en: {
      title: "FC 27 Mbappé POTM 92 SBC: What It Really Costs and Is It Worth It?",
      description:
        "FC 27: the Mbappé LALIGA POTM 92 SBC is out. Requirements, real coin cost, stats, how it compares with the TOTW and the gold, and who should do it before December 7.",
      category: "Market",
      dateLabel: "November 10, 2026",
      heroAlt:
        "EA FC 27: two Mbappé 92 LALIGA POTM cards side by side, one with a red X, and Fabio Denuzzo pointing at them",
      excerpt:
        "The Mbappé POTM SBC is here: 5.2 million item score, between 5.4 and 6 million coins. I explain what it gives you over the TOTW and the gold, and when it is worth doing.",
      body: `Here we go: the October **Mbappé LALIGA POTM SBC** dropped last night, **Monday November 9** around 6pm CET, and it expires on **December 7**. It is the biggest SBC of FC 27 so far and everyone is talking about it.

In my [October 29 article](/en/newsletter/fc-27-potm-mbappe-guijarro-fodder-quando-comprare) I predicted a **92** at around 4 million item score, so 5.5-6 million coins. The rating was right and the coin cost almost. I had the release on Friday the 6th, though, and it came on Monday. Now that the card is here, let's see if it is worth those coins.

> ⚠️ Note: the costs below are the ones recorded between November 9 and 10 and they change every day, especially in the first days of an SBC this big.

## Requirements and cost

The SBC is **a single challenge**, with no chemistry or league restrictions:

- **5,200,000 item score** using players **rated 45 or higher**;
- it can be done **only once**;
- it expires on **December 7**.

What it costs in coins:

- **cheapest route:** between **5.4 and 6.1 million**, but with thousands of 84s to buy;
- **recommended route:** around **6.7 million**, with about 1,200 cards rated 86 and 87;
- **quickest route:** over **18 million** with 88s and 90s. It makes no sense.

The key point: saving a few hundred thousand coins means buying and submitting **thousands of cards**. If you already have lots of fodder in your club, your real cost drops a lot.

## The card

**Mbappé POTM 92 ST**, with **LW** as an alternative position:

- **PAC 97, SHO 92, PAS 81, DRI 93, DEF 30, PHY 77**
- **5-star** skill moves, **4-star** weak foot
- **Gamechanger** PlayStyle+

It is the Mbappé we know: elite pace, dribbling and shooting. I do not need to explain how he plays.

## Compared with the TOTW and the gold

This is the real question.

- **The 92 TOTW** has practically **the same stats** (DEF 31, PHY 78) and Quick Step+. The POTM adds **Gamechanger+** and the **LW** position. If you already own the TOTW, the SBC gives you very little extra.
- **The 91 gold** costs around **2.9 million** and is tradeable. The POTM costs more than double, has +1 rating and Gamechanger+, but it is **untradeable**: the coins you put in never come back.

## Who should do it

**I would do it if:**

- you have **lots of fodder in your club** and your real cost is well below 6 million;
- you want **a striker to keep until spring**: with the slower power curve this year, a card like this stays strong for a long time;
- you do not own a Mbappé yet and want the best version without paying for the TOTW.

**I would skip it if:**

- you already have the **TOTW**: same card, with a few PlayStyle differences;
- you would have to **buy all the fodder from scratch** at today's prices;
- you still have gaps in defence or midfield: with 6 million you can fix more than one position.

## How I would do it

1. **Do not buy fodder in the first days.** Everyone wants it now and prices are higher. You have until **December 7**.
2. **Start from your club:** submit duplicates and players you do not use first, then buy only what is missing.
3. **Buy on bids**, not buy now, and target **86-87**: the best balance between price and number of cards.
4. **Watch Black Friday** (November 27): with lots of SBCs and packs coming, fodder can move either way. Do not leave everything to the last week.

## What about Patri Guijarro?

*Update, November 11:* the October **Liga F** POTM is out, but **it is not Guijarro**. It is a very cheap SBC, around 14,000 item score, so it is worth doing even just for the Gallery. I cover it in the [Season 3 article](/en/newsletter/fc-27-season-3-nuovi-eroi-icone-david-silva-jota).

## The coach's take

Mbappé is a card that wins games on his own, but 6 million is 6 million. Do the maths with your club, not with a creator's: if you already have the fodder, it is a great deal; if you have to buy it all, fixing your whole squad is often the better move. And remember that you win Weekend League games with your decisions on the pitch, not only with 97 pace. If you want to work on your gameplay with me, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [when to buy fodder for the POTM](/en/newsletter/fc-27-potm-mbappe-guijarro-fodder-quando-comprare), [Road to the Knockouts](/en/newsletter/fc-27-road-to-the-knockouts-rttk-data-giocatori-upgrade) and [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Sources: [FUT.GG](https://www.fut.gg/sbc/players/27-128-laliga-potm-october/) for requirements and costs, [FUTFC](https://futfc.gg/fc-27-mbappe-laliga-potm/) for stats, PlayStyles and the gold price, [FUTMind](https://futmind.com/articles/21654/fc-27-laliga-potm-october-sbc-requirements-cost-and-kylian-mbappe-player-review) and [FUTWIZ](https://www.futwiz.com/fc27/player/kylian-mbappe/120506) for the expiry and the TOTW card. Prices as of November 9-10, 2026, they change fast; no guarantee of profit.*`,
    },
  },
  {
    slug: "fc-27-road-to-the-knockouts-rttk-data-giocatori-upgrade",
    title: "FC 27, Road to the Knockouts: data, nomi usciti e come possono salire le carte",
    description:
      "FC 27: Road to the Knockouts atteso venerdì 6 novembre alle 19. Nomi usciti nei leak, come funzionavano gli upgrade negli anni scorsi, calendario UEFA e cosa farei prima di spendere crediti.",
    category: "News",
    date: "2026-11-04",
    dateLabel: "4 Novembre 2026",
    readingTime: "6 min",
    badge: "Leak",
    excerpt:
      "RTTK è atteso per venerdì, ma EA non ha ancora pubblicato squadra e percorso degli upgrade. Ti separo le certezze dalle voci e ti dico perché, per le carte maschili, i primi upgrade non dovrebbero arrivare prima di fine novembre.",
    body: `**Road to the Knockouts** dovrebbe uscire **venerdì 6 novembre alle 19:00** italiane, al posto di Ultimate Scream. È la promo legata alle coppe europee: le carte possono salire di livello in base a quello che succede nella realtà.

Il rischio è comprare al lancio una carta per gli upgrade che *pensi* arriveranno. EA quelle regole non le ha ancora pubblicate. Quindi prima di spendere separiamo ciò che è certo da ciò che è voce.

> ⚠️ Nota: data, giocatori e percorso degli upgrade di RTTK **non sono confermati da EA** al 4 novembre. I nomi arrivano da leak e previsioni sui social, e possono cambiare.

## Cosa è certo e cosa no

**Risulta già:**

- RTTK è nella **roadmap della Season 2** di EA.
- Ultimate Scream lascia i pacchetti **venerdì 6 novembre alle 19:00** italiane.
- Il **negozio dei token Scream** chiude entro il **13 novembre alle 19:00** italiane.
- La **Season 2** finisce il **3 dicembre**.

**Non è ancora ufficiale:**

- la data e l'ora di RTTK (venerdì alle 19:00 è l'orario più probabile, perché le promo partono di solito così);
- la squadra;
- il percorso degli upgrade;
- la durata della promo, una o due settimane;
- se le partite giocate prima del lancio contano e se gli upgrade valgono anche per le Evo.

## I nomi usciti finora

La lista che circola da ieri, sempre da leak e senza conferme, è questa.

**Nei pacchetti (Team 1):** Bellingham, Pedri, Bonmatí, Dembélé, Doku, Marcos Llorente e Karchaoui.

**Via SBC o obiettivi:** Calafiori, Aleix García, Brobbey, Nwaneri, Openda, Buendía e Tiago Djaló.

Un'altra lista più lunga, basata sui post di FutSheriff e ASYFut, aggiunge anche diversi nomi di Serie A: **Bastoni, Tomori, Conceição, Anguissa e Soulé**. Però è presentata come previsione. Anche i rating che girano sono stime, quindi non ci costruirei sopra la squadra.

## Come possono salire le carte

Questa è la domanda vera, e la risposta di oggi è: **non lo sappiamo**. Possiamo solo guardare cosa ha fatto EA negli ultimi due anni, e sono due sistemi diversi.

- **FC 25, conta la squadra:** +1 con 3 vittorie, +1 e Role++ se il club segna in 4 partite, PlayStyle+ e Role++ se chiude tra le prime due. Contavano tutte le partite della fase a campionato, anche quelle giocate prima del lancio. Il giocatore non doveva nemmeno scendere in campo.
- **FC 26, conta anche il giocatore:** la promo si chiamava UEFA Primetime e aveva cinque passaggi, alcuni legati al club e altri alle prestazioni individuali. Contavano solo le partite dopo il lancio e le carte evolute non ricevevano gli upgrade.

Per FC 27 un report parla di upgrade legati sia al giocatore che alla squadra, FUT.GG si aspetta qualcosa di simile a FC 26. Cambia tutto, per due motivi:

1. **Se conta anche il giocatore,** un infortunio o una panchina possono bloccare la carta, anche se il club vince.
2. **Se contano solo le partite dopo il lancio,** la classifica di oggi conta poco. Un club già lanciato non parte in vantaggio.

## Il dettaglio che molti non guardano: il calendario

Dopo le partite di questa settimana, le coppe europee maschili si fermano fino al **24 novembre**. Se gli upgrade seguiranno lo schema degli anni scorsi, un Bellingham o un Pedri comprato venerdì **non si muoverà per tre settimane**.

Le carte femminili invece possono muoversi prima, perché la Women's Champions League torna già il 10 e l'11 novembre. Ecco i venerdì in cui FUT.GG si aspetta gli upgrade:

- **13 novembre:** Women's Champions League, giornata 4
- **20 novembre:** Women's Champions League, giornata 5
- **27 novembre:** Champions League ed Europa League giornata 5, Conference League giornata 4
- **11 dicembre:** Champions League ed Europa League giornata 6, Conference League giornata 5
- **18 dicembre:** Women's Champions League e Conference League, giornata 6
- **22 gennaio:** Champions League ed Europa League, giornata 7
- **29 gennaio:** Champions League ed Europa League, giornata 8 (ultimo upgrade atteso)

## Cosa farei prima di spendere

1. **Compra la carta per com'è, non per come diventerà.** Finché il percorso non è ufficiale, l'upgrade è un bonus. Se la carta non ti serve così com'è, aspetta.
2. **Non avere fretta il primo giorno.** Con le coppe maschili ferme, su quelle carte non c'è nessun upgrade da inseguire fino a fine novembre.
3. **Attento alle carte SBC e obiettivi:** non puoi rivenderle. Se gli upgrade deludono, resta tua. Le carte dei pacchetti invece restano vendibili.
4. **Non contare sugli upgrade sulle Evo.** L'anno scorso non arrivavano e per quest'anno non c'è conferma.
5. **Occhio a gennaio.** Un giocatore che cambia squadra nel mercato invernale potrebbe smettere di ricevere upgrade.
6. **Spendi i token Scream.** Il negozio chiude al massimo il 13 novembre: se ti manca una carta, non ridurti all'ultimo.

Per il mercato il ragionamento è quello di ogni promo: più pacchetti aperti vogliono dire più offerta, e i prezzi tendono a scendere. L'ho spiegato nell'articolo sul [crash prima di Ultimate Scream](/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora).

## Il consiglio del coach

RTTK può darti carte che crescono per mesi, ma solo se scegli con le regole in mano. Aspetta squadra e percorso ufficiali, compra quello che ti serve davvero e usa i crediti con calma. E ricorda che una carta con un +1 non ti fa vincere le partite che perdi per come difendi. Se vuoi lavorare sul tuo gioco con me, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [il POTM di Mbappé e il fodder](/newsletter/fc-27-potm-mbappe-guijarro-fodder-quando-comprare), [la patch dei terzini di metà novembre](/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia) e [cosa cambia con la Season 2](/newsletter/fc-27-season-2-cosa-cambia).

---

*Fonti: [FUT.GG](https://www.fut.gg/news/ea-fc-27-road-to-the-knockouts-rttk-release-date-upgrade-path-fixtures/) per date, storico degli upgrade e calendario atteso, [Destructoid](https://www.destructoid.com/all-fc-27-rttk-team-1-players-and-release-countdown/) per i leak del Team 1, [SportsDunia](https://www.sportsdunia.com/esports/ea-fc-27-road-to-the-knockouts-rttk-player-predictions-team-1) per la lista estesa. Informazioni aggiornate al 4 novembre 2026: non sono annunci ufficiali di EA e possono cambiare.*`,
    en: {
      title: "FC 27 Road to the Knockouts: Date, Leaked Names and How Cards Could Upgrade",
      description:
        "FC 27: Road to the Knockouts is expected on Friday November 6 at 6pm UK. Leaked names, how upgrades worked in past years, the UEFA calendar and what I would do before spending coins.",
      category: "News",
      dateLabel: "November 4, 2026",
      excerpt:
        "RTTK is expected on Friday, but EA has not published the squad or the upgrade path yet. I separate facts from rumours and explain why men's cards should not upgrade before late November.",
      body: `**Road to the Knockouts** should drop on **Friday November 6 at 6pm UK time**, replacing Ultimate Scream. It is the promo tied to the European competitions: cards can level up based on what happens in real life.

The risk is buying a card on launch day for upgrades you *think* are coming. EA has not published those rules yet. So before you spend, let's separate what is certain from what is rumour.

> ⚠️ Note: the date, players and upgrade path of RTTK are **not confirmed by EA** as of November 4. The names come from social media leaks and predictions, and they can change.

## What is certain and what is not

**Already known:**

- RTTK is on EA's **Season 2 roadmap**.
- Ultimate Scream leaves packs on **Friday November 6 at 6pm UK**.
- The **Scream token store** closes by **November 13 at 6pm UK**.
- **Season 2** ends on **December 3**.

**Not official yet:**

- the date and time of RTTK (Friday at 6pm UK is the most likely slot, because promos usually start then);
- the squad;
- the upgrade path;
- how long the promo lasts, one or two weeks;
- whether matches played before launch count and whether upgrades apply to Evolutions.

## The names so far

This is the list circulating since yesterday, again from leaks and with no confirmation.

**In packs (Team 1):** Bellingham, Pedri, Bonmatí, Dembélé, Doku, Marcos Llorente and Karchaoui.

**Through SBCs or objectives:** Calafiori, Aleix García, Brobbey, Nwaneri, Openda, Buendía and Tiago Djaló.

A longer list, based on posts by FutSheriff and ASYFut, also adds several Serie A names: **Bastoni, Tomori, Conceição, Anguissa and Soulé**. It is presented as a prediction, though. The ratings going around are estimates too, so I would not build a squad on them.

## How cards could upgrade

This is the real question, and today's answer is: **we do not know**. We can only look at what EA did in the last two years, and those were two different systems.

- **FC 25, the team is what counts:** +1 for 3 wins, +1 and Role++ if the club scores in 4 matches, PlayStyle+ and Role++ for a top-two finish. All league phase matches counted, including those played before launch. The player did not even need to feature.
- **FC 26, the player counts too:** the promo was called UEFA Primetime and had five steps, some tied to the club and others to individual performances. Only post-launch matches counted and Evolutions did not receive upgrades.

For FC 27 one report talks about upgrades tied to both player and team, while FUT.GG expects something similar to FC 26. It changes everything, for two reasons:

1. **If the player counts too,** an injury or a spot on the bench can stall the card, even if the club wins.
2. **If only post-launch matches count,** today's table matters little. A club already flying does not start ahead.

## The detail many people miss: the calendar

After this week's matches, the men's European competitions stop until **November 24**. If upgrades follow the pattern of past years, a Bellingham or a Pedri bought on Friday **will not move for three weeks**.

Women's cards can move earlier, because the Women's Champions League is already back on November 10 and 11. These are the Fridays when FUT.GG expects upgrades:

- **November 13:** Women's Champions League, matchday 4
- **November 20:** Women's Champions League, matchday 5
- **November 27:** Champions League and Europa League matchday 5, Conference League matchday 4
- **December 11:** Champions League and Europa League matchday 6, Conference League matchday 5
- **December 18:** Women's Champions League and Conference League, matchday 6
- **January 22:** Champions League and Europa League, matchday 7
- **January 29:** Champions League and Europa League, matchday 8 (last expected upgrade)

## What I would do before spending

1. **Buy the card as it is, not as it might become.** Until the path is official, the upgrade is a bonus. If you do not need the card as it is, wait.
2. **Do not rush on day one.** With the men's competitions on hold, there is no upgrade to chase on those cards until late November.
3. **Careful with SBC and objective cards:** you cannot resell them. If the upgrades disappoint, you are stuck with them. Pack cards stay tradeable.
4. **Do not count on upgrades for Evolutions.** They did not apply last year and there is no confirmation for this year.
5. **Watch January.** A player who moves club in the winter window could stop receiving upgrades.
6. **Spend your Scream tokens.** The store closes by November 13 at the latest: if you are missing a card, do not leave it to the last minute.

For the market the logic is the same as every promo: more packs opened means more supply, and prices tend to drop. I explained it in the article on the [crash before Ultimate Scream](/en/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora).

## The coach's take

RTTK can give you cards that grow for months, but only if you choose with the rules in hand. Wait for the official squad and path, buy what you really need and use your coins calmly. And remember that a +1 on a card will not win the games you lose because of how you defend. If you want to work on your gameplay with me, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [Mbappé's POTM and fodder](/en/newsletter/fc-27-potm-mbappe-guijarro-fodder-quando-comprare), [the mid-November fullback patch](/en/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia) and [what changes with Season 2](/en/newsletter/fc-27-season-2-cosa-cambia).

---

*Sources: [FUT.GG](https://www.fut.gg/news/ea-fc-27-road-to-the-knockouts-rttk-release-date-upgrade-path-fixtures/) for dates, upgrade history and the expected calendar, [Destructoid](https://www.destructoid.com/all-fc-27-rttk-team-1-players-and-release-countdown/) for the Team 1 leaks, [SportsDunia](https://www.sportsdunia.com/esports/ea-fc-27-road-to-the-knockouts-rttk-player-predictions-team-1) for the extended list. Information as of November 4, 2026: these are not official EA announcements and may change.*`,
    },
  },
  {
    slug: "fc-27-potm-mbappe-guijarro-fodder-quando-comprare",
    title: "FC 27: arriva il POTM di Mbappé (e di Guijarro). Quando comprare il fodder",
    description:
      "FC 27: votazioni POTM di ottobre, Mbappé e Patri Guijarro favoriti. Quanto potrebbero costare le SBC, quando escono e a che prezzo comprare il fodder (87-90). Più derby Inter-Milan e mercato Rivals.",
    category: "Mercato",
    date: "2026-10-29",
    dateLabel: "29 Ottobre 2026",
    readingTime: "8 min",
    badge: "Mercato",
    excerpt:
      "Le SBC più grosse dell'anno stanno per scadere e arrivano i POTM di Mbappé e Guijarro. Ti dico quanto potrebbero costare, quando usciranno e come muoverti adesso col fodder per non arrivare tardi.",
    body: `Le SBC più grosse che abbiamo avuto finora su FC 27 scadono in questi giorni. Al loro posto arrivano i **Player of the Month di ottobre**: le votazioni sono uscite ieri. E quando arriva una SBC enorme, la domanda è sempre la stessa: **quando compro il fodder?**

Ti spiego cosa mi aspetto, quanto potrebbero costare queste SBC e come prepararti **già da oggi**, con i premi Rivals che muovono il mercato.

> ⚠️ Nota: rating, prezzi e date delle SBC POTM qui sotto sono **mie previsioni**, basate su quello che EA ha fatto finora. Finché la SBC non esce, niente è confermato. I prezzi di mercato sono quelli di oggi e cambiano in fretta.

## POTM Liga: Mbappé ha già vinto (quasi)

Nelle votazioni del POTM di LALIGA c'è anche **Matías Dituro** dell'Elche, con tre partite senza subire gol e nove parate in tre partite. Numeri ottimi, ma **Mbappé** ha fatto un mese pazzesco, con la doppietta nel Clásico. Lo do per favorito netto.

E qui parliamo di quella che sarà probabilmente **la SBC più grossa di FC 27 finora**. Il suo oro è la carta oro più cara del gioco (circa **3,1 milioni**), e il TOTW appena uscito è già un **92**.

### 91 o 92?

Questa è la vera domanda. Senza il TOTW mi aspetterei un POTM **91**. Ma guardiamo cosa ha fatto EA con **Raphinha**: aveva un TOTW e il POTM è uscito **allo stesso rating del TOTW**, non più basso. Per questo la mia previsione è un **Mbappé POTM 92**.

### Quanto costerà

La mia stima: intorno ai **4 milioni di item score**, che oggi vogliono dire circa **5,5-6 milioni di crediti**, considerando che il fodder salirà quando la SBC esce. Ti sembra una follia? EA ha già fatto una SBC POTM di Mbappé da 4 milioni lo scorso anno, alla seconda settimana di gioco.

Ma metti in prospettiva: il TOTW 92 oggi viaggia su cifre molto più alte e, quando si assesta, mi aspetto che resti tra i **7 e gli 8 milioni**. Quindi una SBC a 5,5-6 milioni, con un mese di tempo per completarla e una carta che può restare in squadra fino a primavera (quest'anno le carte si rinforzano più lentamente), **non è un cattivo affare**. È una grossa impresa, questo sì.

### Quando esce

Le SBC POTM di LALIGA escono **di venerdì**. Le votazioni sono appena partite, quindi non mi aspetto Mbappé domani, ma **venerdì 6 novembre**.

## POTM Liga F: Patri Guijarro, la carta meta

Nella Liga F la favorita è **Patri Guijarro**, una delle **migliori centrocampiste difensive del gioco**. Il suo TOTW 89 costa già sui **1,3-1,4 milioni**, e sta salendo.

Qui la situazione è identica a Raphinha, quindi mi aspetto un **POTM 89** (se EA vuole esagerare, 90). Il costo dovrebbe essere vicino a quello del TOTW: tra **1,1 e 1,3 milioni di item score**, cioè circa **1,5-1,7 milioni di crediti** oggi.

**Quando esce:** secondo me **prima di Mbappé**, quando scade la SBC di Claudia Pina, quindi **martedì o mercoledì della prossima settimana**.

### Guijarro o Jill Scott?

Se ti serve un mediano, c'è una scelta da fare. **Jill Scott** nel negozio dei token Scream non ti costa crediti: giochi, raccogli i token e la prendi. **Guijarro** costa tanto, ma è una CDM di livello assoluto. Puoi prendere Jill Scott gratis e tenere il fodder per Mbappé, oppure puntare tutto su Guijarro. Decidi in base a cosa manca davvero alla tua squadra.

## Il fodder: cosa comprare e a che prezzo

Che tu voglia fare queste SBC o solo guadagnarci, il punto è **comprare il fodder al momento giusto**. E secondo me il momento giusto parte **oggi** e dura **tutto il weekend**.

### Perché adesso

Da inizio settimana è entrato poco fodder sul mercato. La SBC con il pacchetto Heroes è scaduta domenica e i prezzi sono scesi, ma non abbastanza. Ora scadono una dopo l'altra le SBC più grosse (Olise oggi, Raphinha e Malen domani, Claudia Pina tra pochi giorni): **meno SBC attive = meno domanda di fodder**. Poi con i premi Rivals di oggi e quelli della Weekend League entra tanta offerta.

Meno domanda più tanta offerta: è la **finestra per comprare**. Poi arrivano i POTM, probabilmente il primo **pacchetto Icone** dell'anno e la promo dopo Ultimate Scream, e il fodder risalirà.

### Quali rating

Concentrati su **87, 88, 89 e 90**. Con una SBC enorme come Mbappé, nessuno vuole comprare migliaia di 84: chi spende crediti sceglie i rating alti per comprare meno carte e fare prima. Se l'88 non costa molto di più per punto rispetto all'85-86, la gente va sugli 87+. È lì che si sposta la domanda.

### I miei prezzi obiettivo

- **87:** sotto i **7.000** (a 6.000 sarebbe perfetto, se li prendi all'asta)
- **88:** **12.000** massimo, **11.000** ideale, sotto gli 11.000 sono soldi facili
- **89:** sotto i **20.000**
- **90:** intorno ai **33.000**

La regola: compra vicino al **punto più basso di questa settimana** (martedì). Non serve essere troppo pignoli: è un investimento da tenere **una, due, anche tre settimane**.

### Perché non salirà venerdì sera

Le SBC in arrivo domani sera non sono abbastanza grosse da muovere il fodder. Quello che lo farebbe davvero è un pacchetto Icone, e i leaker lo anticiperebbero giorni prima. Per questo vedo **il weekend come il momento per comprare**.

## SBC Showdown: il derby di Milano

Sono uscite le prime **Showdown** dell'anno, per il **derby Inter-Milan** di questo weekend. Sono le SBC più interessanti degli ultimi giorni.

- **Loftus-Cheek (Milan):** sembra molto buono, e con un upgrade in caso di vittoria diventa davvero forte. Si parla di **+2 per la vittoria e +1 per il pareggio**, anche se EA non l'ha confermato quest'anno.
- **Carlos Augusto (Inter):** questo mi piace ancora di più. PlayStyle Anticipate, Whipped Pass e Aerial, 83 di rating, alto più di 1,80, e può giocare **difensore centrale**. Se l'Inter vince diventa un **85** con circa **83 di velocità**: un centrale molto interessante, con link brasiliani e di Serie A comodi.

Costano poco: il totale al momento è sui **28.000 crediti**. E anche se la tua squadra perde, restano carte con margine per le Evo future. Io ne farei almeno una, magari entrambe.

## TOTW 7: chi mettere nel club

Il **TOTW 7** è guidato proprio da **Mbappé 92**, con PlayStyle+ Quick Step come il suo oro, ed è carissimo. Il resto ha qualche nome interessante:

- **Gabriel:** con +12 di velocità diventa un centrale usabile, con statistiche difensive enormi. A 400.000 il primo giorno mi sembra poco, credo salirà dopo l'aggiornamento della fascia di prezzo.
- **Stanway:** da 40.000 a 750.000 mi sembra un'esagerazione. Può salire nel breve, ma non credo regga quel prezzo a lungo.
- **Mathys Tel:** un 80 fortissimo per il suo rating. Quando scende sui **20-30.000** è un buon investimento per le Evo.
- **Nicolas Jackson:** attaccante di Premier con una bella carta dinamica, da tenere nel club.
- **James Hill:** centrale/terzino destro di Premier con Anticipate, Aerial Fortress e Long Throw. Da mettere nella lista degli investimenti: in futuro salirà.

Il consiglio vale ogni settimana: guarda il TOTW e **tieni nel club 1-2 carte per le Evo future**, comprandole al prezzo minimo.

## Premi Rivals: come muoverti oggi

Il mercato è già **altissimo**: Vinícius, Valverde e gli altri big sono carissimi. Non mi aspetto un crollo oggi con i premi Rivals, anzi, potrebbe salire ancora, perché la gente incassa crediti e compra.

Dove si guadagna oggi:

- **Carte fuori dai pacchetti** (Icone, Heroes, vecchi TOTW): nessuna nuova offerta le colpisce, mentre la gente con più crediti le compra. È il modo più sottovalutato di fare crediti: i vecchi TOTW si muovono tantissimo e la gente se li dimentica.
- **Carte Ultimate Scream Team 1:** sono già salite, ma se le prendi con le aste o i "colpi" durante i premi, hanno hype e la gente le vuole in squadra.

Più va avanti l'anno, meno conviene investire sugli ori per i premi Rivals e più conviene puntare su **speciali fuori dai pacchetti, Heroes e Icone**.

### Apro i pacchetti o li tengo per il Team 2?

Domani esce **Ultimate Scream Team 2**. Le prime linee sono più forti del Team 1 (Olise, Messi, Kvaratskhelia, Valverde terzino, McTominay mediano), ma sono carte che difficilmente troverai. Nella parte media e bassa, per me, il **Team 1 è migliore**. Quindi io **apro i premi Rivals oggi**. Tienili solo se nel Team 2 c'è un giocatore a cui tieni davvero.

## Altre cose da fare oggi

- **SBC del Completista Scream:** la nuova è da fare **assolutamente** (pacchetto giocatore grande). In totale tra uscite, scadute e SBC dei token, i token Scream disponibili sono **930**.
- **Aggiornamenti campionato** (Bundesliga, Ligue 1 e altri): non li amo, i pacchetti max 85 danno quasi sempre 78-80. Servono solo se cerchi **bronzi e argenti da primo proprietario** per la Gallery.
- **Evo difensore centrale (max 81):** un'Evo "di catena", con boost a passaggio e dribbling, PlayStyle Pinged Pass e piede debole a 3 stelle. Va bene solo per far crescere un argento o un oro basso.
- **Stasera:** Marquee Matchups (da fare per i crediti), Showdown della Liga MX e il refresh degli obiettivi settimanali per i punti del Season Pass.

## Il consiglio del coach

Su FC 27 si guadagna anticipando, non inseguendo. Il fodder si compra quando nessuno lo vuole (questo weekend), non il giorno in cui esce Mbappé. Fissa i tuoi prezzi obiettivo, compra all'asta e abbi pazienza. E ricorda che i crediti servono a migliorare la squadra, ma le partite le vinci col gioco. Se vuoi che ti aiuti a gestire club, crediti e rendimento in campo, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading), [conviene vendere prima del crash?](/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora) e [la patch dei terzini di metà novembre](/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia).

---

*Nota: analisi di mercato con prezzi del 29 ottobre 2026. Rating, costi e date delle SBC POTM sono previsioni non confermate da EA. I prezzi dipendono da domanda e offerta e possono cambiare in fretta; nessuna garanzia di guadagno.*`,
    en: {
      title: "FC 27: Mbappé's POTM Is Coming (and Guijarro's). When to Buy Fodder",
      description:
        "FC 27: October POTM votes, Mbappé and Patri Guijarro are the favourites. What the SBCs could cost, when they drop and what prices to buy fodder at (87-90). Plus the Inter-Milan derby and the Rivals market.",
      category: "Market",
      dateLabel: "October 29, 2026",
      excerpt:
        "The biggest SBCs of the year are about to expire and Mbappé and Guijarro POTMs are on the way. I tell you what they could cost, when they will drop and how to move with fodder now so you are not late.",
      body: `The biggest SBCs we have had so far in FC 27 expire in the next few days. Replacing them are the **October Player of the Month** cards: the votes went live yesterday. And when a huge SBC is coming, the question is always the same: **when do I buy fodder?**

Here is what I expect, what these SBCs could cost and how to prepare **starting today**, with Rivals rewards moving the market.

> ⚠️ Note: the ratings, prices and dates of the POTM SBCs below are **my predictions**, based on what EA has done so far. Nothing is confirmed until the SBC drops. Market prices are today's and change fast.

## LALIGA POTM: Mbappé has (almost) won it

The LALIGA POTM vote also includes **Matías Dituro** from Elche, with three clean sheets and nine saves in three games. Great numbers, but **Mbappé** had a crazy month, with a brace in El Clásico. I see him as the clear favourite.

And here we are talking about what will probably be **the biggest SBC of FC 27 so far**. His gold is the most expensive gold card in the game (around **3.1 million**), and the TOTW that just dropped is already a **92**.

### 91 or 92?

That is the real question. Without the TOTW I would expect a **91** POTM. But look at what EA did with **Raphinha**: he had a TOTW and his POTM came out **at the same rating as the TOTW**, not lower. That is why my prediction is an **Mbappé POTM 92**.

### What it will cost

My estimate: around **4 million item score**, which today means roughly **5.5-6 million coins**, considering fodder will rise when the SBC drops. Sounds crazy? EA already released a 4 million Mbappé POTM SBC last year, in the second week of the game.

But put it in perspective: the 92 TOTW trades at much higher numbers today and, once it settles, I expect it to stay between **7 and 8 million**. So a 5.5-6 million SBC, with a month to complete it and a card that can stay in your team until spring (the power curve is slower this year), **is not a bad deal**. It is a big grind, that is for sure.

### When it drops

LALIGA POTM SBCs drop **on Fridays**. The vote has just started, so I do not expect Mbappé tomorrow, but on **Friday November 6**.

## Liga F POTM: Patri Guijarro, the meta card

In Liga F the favourite is **Patri Guijarro**, one of the **best defensive midfielders in the game**. Her 89 TOTW already costs around **1.3-1.4 million**, and it is rising.

The situation is identical to Raphinha, so I expect an **89 POTM** (90 if EA wants to go big). The cost should be close to the TOTW: between **1.1 and 1.3 million item score**, so roughly **1.5-1.7 million coins** today.

**When it drops:** in my view **before Mbappé**, when the Claudia Pina SBC expires, so **Tuesday or Wednesday next week**.

### Guijarro or Jill Scott?

If you need a defensive midfielder, there is a choice to make. **Jill Scott** in the Scream token store costs you no coins: you play, collect tokens and grab her. **Guijarro** costs a lot, but she is a top-level CDM. You can take Jill Scott for free and keep your fodder for Mbappé, or go all-in on Guijarro. Decide based on what your team really needs.

## Fodder: what to buy and at what price

Whether you want to do these SBCs or just profit from them, the key is **buying fodder at the right time**. And for me the right time starts **today** and lasts **all weekend**.

### Why now

Little fodder has hit the market since the start of the week. The Heroes pack SBC expired on Sunday and prices dropped, but not enough. Now the biggest SBCs expire one after another (Olise today, Raphinha and Malen tomorrow, Claudia Pina in a few days): **fewer live SBCs = less fodder demand**. Then today's Rivals rewards and the Weekend League rewards bring lots of supply.

Less demand plus lots of supply: that is the **buying window**. Then come the POTMs, probably the first **Icon pack** of the year and the promo after Ultimate Scream, and fodder will climb back.

### Which ratings

Focus on **87, 88, 89 and 90**. With a huge SBC like Mbappé, nobody wants to buy thousands of 84s: people spending coins go for higher ratings to buy fewer cards and finish faster. If an 88 does not cost much more per point than an 85-86, people go for 87+. That is where demand moves.

### My target prices

- **87:** under **7,000** (6,000 would be perfect, if you get them on bids)
- **88:** **12,000** max, **11,000** ideal, under 11,000 is easy money
- **89:** under **20,000**
- **90:** around **33,000**

The rule: buy close to **this week's low point** (Tuesday). No need to be too picky: this is an investment to hold **one, two, even three weeks**.

### Why it will not rise on Friday night

The SBCs coming tomorrow night are not big enough to move fodder. What would really move it is an Icon pack, and leakers would tease it days in advance. That is why I see **the weekend as the time to buy**.

## Showdown SBCs: the Milan derby

The first **Showdowns** of the year are out, for this weekend's **Inter-Milan derby**. They are the most interesting SBCs of the last few days.

- **Loftus-Cheek (Milan):** looks very good, and with a win upgrade he becomes really strong. The talk is of **+2 for a win and +1 for a draw**, although EA has not confirmed it this year.
- **Carlos Augusto (Inter):** I like this one even more. Anticipate, Whipped Pass and Aerial, 83 rated, over 1.80m tall, and he can play **centre back**. If Inter win he becomes an **85** with around **83 pace**: a very interesting centre back, with handy Brazilian and Serie A links.

They are cheap: the total is currently around **28,000 coins**. And even if your team loses, they remain cards with room for future Evos. I would do at least one, maybe both.

## TOTW 7: who to stock in your club

**TOTW 7** is headlined by **Mbappé 92** himself, with Quick Step+ like his gold, and it is very expensive. The rest has a few interesting names:

- **Gabriel:** with +12 pace he becomes a usable centre back, with huge defensive stats. At 400,000 on day one he looks cheap to me, I think he will rise after his price range update.
- **Stanway:** from 40,000 to 750,000 looks excessive to me. She may rise short-term, but I do not think she holds that price for long.
- **Mathys Tel:** a very strong 80 for his rating. When he drops to **20-30,000** he is a good investment for Evos.
- **Nicolas Jackson:** a Premier League striker with a nice dynamic card, worth stocking in the club.
- **James Hill:** Premier League centre back/right back with Anticipate, Aerial Fortress and Long Throw. Put him on your investment list: he will go up in the future.

The advice works every week: check the TOTW and **stock 1-2 cards in your club for future Evos**, buying them at minimum price.

## Rivals rewards: how to move today

The market is already **sky-high**: Vinícius, Valverde and the other big names are very expensive. I do not expect a crash today with Rivals rewards, if anything it could rise further, as people cash in coins and buy.

Where to make coins today:

- **Out-of-packs cards** (Icons, Heroes, old TOTWs): no new supply hits them, while people with more coins buy them. It is the most underrated way to make coins: old TOTWs move a lot and people forget about them.
- **Ultimate Scream Team 1 cards:** they are already up, but if you get them on bids or snipes during rewards, they have hype and people want them in their teams.

The further the year goes, the less it pays to invest in golds for Rivals rewards and the more it pays to target **out-of-packs specials, Heroes and Icons**.

### Do I open my packs or save them for Team 2?

**Ultimate Scream Team 2** drops tomorrow. The top lines are stronger than Team 1 (Olise, Messi, Kvaratskhelia, Valverde at right back, McTominay at CDM), but those are cards you will hardly pack. In the middle and lower tiers, for me, **Team 1 is better**. So I **open my Rivals rewards today**. Save them only if Team 2 has a player you really care about.

## Other things to do today

- **Scream Completionist SBC:** the new one is a **must-do** (large player pack). In total, across released, expired and token SBCs, there are **930** Scream tokens available.
- **League upgrades** (Bundesliga, Ligue 1 and others): I do not love them, the max 85 packs almost always give 78-80s. They are only useful if you chase **first-owner bronzes and silvers** for the Gallery.
- **Centre back Evo (max 81):** a "chain" Evo, with passing and dribbling boosts, the Pinged Pass PlayStyle and a 3-star weak foot. Only good to grow a silver or low gold.
- **Tonight:** Marquee Matchups (do them for the coins), the Liga MX Showdown and the weekly objectives refresh for Season Pass points.

## The coach's take

In FC 27 you make coins by anticipating, not chasing. You buy fodder when nobody wants it (this weekend), not on the day Mbappé drops. Set your target prices, buy on bids and be patient. And remember: coins improve your squad, but you win games with your gameplay. If you want me to help you manage club, coins and on-pitch performance, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading), [should you sell before the crash?](/en/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora) and [the mid-November fullback patch](/en/newsletter/fc-27-patch-meta-novembre-terzini-cosa-cambia).

---

*Note: market analysis with prices as of October 29, 2026. Ratings, costs and dates of the POTM SBCs are predictions not confirmed by EA. Prices depend on supply and demand and can change fast; no guarantee of profit.*`,
    },
  },
  {
    slug: "fc-27-patch-meta-novembre-terzini-cosa-cambia",
    title: "FC 27, patch di metà novembre: EA sistema i terzini (e non solo)",
    description:
      "FC 27 Title Update 1.2.0 a metà novembre: EA sistema i terzini che scendono troppo e tengono in gioco gli attaccanti. Tutte le modifiche alle note di EA spiegate da un coach, e come prepararti.",
    category: "News",
    date: "2026-10-29",
    dateLabel: "29 Ottobre 2026",
    readingTime: "8 min",
    badge: "Patch",
    heroImage: "/img/articles/fc-27-patch-meta-novembre-terzini-cosa-cambia-hero.jpg",
    heroAlt:
      "EA FC 27 note degli sviluppatori sul gameplay di ottobre: aggiornamento gameplay",
    excerpt:
      "EA ha annunciato la prima patch di gameplay di FC 27, a metà novembre. La modifica più importante riguarda i terzini. Ti spiego cosa cambia, perché ti costava gol e come difendere adesso, in attesa dell'aggiornamento.",
    body: `EA ha pubblicato le **note degli sviluppatori sul gameplay di ottobre** e finalmente abbiamo una data: a **metà novembre** arriva il **Title Update 1.2.0**, la **prima patch che tocca davvero il gameplay** di FC 27. Quella di questa settimana (la 1.1.0) sistemava solo menu e Ultimate Team. Questa invece cambia come si difende.

E la modifica numero uno, la prima che EA mette in lista, è quella che aspettavo di più: **i terzini**.

> ⚠️ Nota: EA parla di "metà novembre" ma **non ha ancora dato una data precisa**. Quelle che leggi qui sono le modifiche annunciate nelle note di sviluppo del 28 ottobre: le patch notes complete usciranno il giorno dell'aggiornamento e potrebbero contenere altro.

## Il problema dei terzini (e perché ti costa gol)

Lo avrai visto mille volte in Weekend League. L'avversario attacca, tu tieni la linea, sali per mettere in fuorigioco la punta... e il gol è regolare. Rivedi il replay e c'è sempre lui: **il terzino che è rimasto basso** e tiene in gioco tutti.

EA lo ammette nero su bianco: i terzini **scendevano troppo in profondità** quando difendevano. Due conseguenze, entrambe pesanti:

1. **La linea difensiva si rompe.** I due centrali sono in linea, il terzino è un metro e mezzo dietro. Si crea uno "scalino" che rovina la forma della difesa.
2. **Gli attaccanti restano in gioco.** È il punto che fa più male: il terzino basso annulla il fuorigioco. Tu fai la scelta giusta e sali, l'AI ti tradisce.

Il risultato? Ti ritrovi a difendere più basso di quanto vorresti, perché non ti fidi della linea. E se difendi basso, l'avversario ha spazio per il tiro dal limite.

## Cosa cambia con la 1.2.0

Questo è il cuore della patch. Secondo EA, dopo l'aggiornamento i terzini:

- **terranno la linea difensiva in modo più costante**, restando allineati ai centrali invece di inseguire ogni movimento dell'esterno avversario;
- **si staccheranno per seguire un uomo solo quando c'è una vera minaccia offensiva**, cioè un inserimento che porta pericolo, non un movimento qualsiasi.

Tradotto in campo: difesa più **compatta**, linea più **pulita**, **fuorigioco che funziona** come dovrebbe.

![FC 27 patch 1.2.0: i terzini salgono in linea con i centrali e la linea difensiva mette in fuorigioco gli attaccanti](/img/articles/fc-27-patch-meta-novembre-terzini-linea.jpg)

EA però mette le mani avanti: dice che questo comportamento **potrebbe ancora capitare ogni tanto**. Quindi non aspettarti terzini perfetti, ma molto meno errori di quelli di adesso.

### Cosa significa per il tuo modo di difendere

Da coach, ecco le conseguenze pratiche che mi aspetto:

- **Puoi tornare ad alzare la linea con più fiducia.** Se i terzini restano allineati, la trappola del fuorigioco diventa un'arma vera e non una scommessa.
- **Meno gol "fantasma" sul secondo palo.** Molti gol nascevano dal terzino lontano che restava basso e teneva in gioco la punta sul cross. Con la linea compatta dovrebbero calare.
- **Attenzione agli inserimenti veri.** Se il terzino segue l'uomo solo quando c'è una minaccia reale, i movimenti "finti" dell'avversario non ti sposteranno più la difesa. Ma su una sovrapposizione vera il terzino uscirà: lì devi essere pronto a coprire con il centrale o il mediano.
- **Il 4-3-1-2 ne guadagna.** Il modulo che va tanto adesso tra i pro ha poca ampiezza a centrocampo e chiede ai terzini di essere solidi. Terzini più disciplinati rendono questo modulo ancora più forte. Se lo usi, [qui trovi la mia lettura del meta](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

## Le altre 4 modifiche della patch

### 2. Attaccanti più attenti al fuorigioco

EA ha migliorato la **lettura della linea difensiva** da parte degli attaccanti: dovrebbero riconoscerla meglio e **tempificare i movimenti** per restare in gioco. Questo è l'altro lato della medaglia: tu tieni meglio la linea, ma anche le punte avversarie (e le tue) partiranno meno spesso in fuorigioco. Il duello sul filo del fuorigioco diventa più "pulito" da entrambe le parti.

### 3. Movimenti offensivi dell'AI più intelligenti

Gli attaccanti controllati dall'AI non sempre facevano **movimenti decisi verso lo spazio libero**, soprattutto vicino all'area. Con la 1.2.0 dovrebbero fare **corse di supporto più sensate** e usare meglio lo spazio attorno all'area. Per chi attacca significa più linee di passaggio nell'ultimo terzo. Per chi difende, più movimenti da leggere.

### 4. Meno gol dal calcio d'inizio

Altra piaga di queste settimane: il gol subito **subito dopo il calcio d'inizio**. Succedeva perché, alla ripresa del gioco, la linea difensiva **scendeva troppo** e l'avversario arrivava in area quasi indisturbato. EA farà in modo che dopo il calcio d'inizio la linea **resti più alta**, pressando il portatore prima dell'area. Meno gol facili subiti, ma ovviamente anche meno gol facili segnati.

### 5. Cambio giocatore sui palloni vaganti

Il cambio automatico a volte **non selezionava il giocatore più vicino alla palla**. EA interviene in tre situazioni precise:

- dopo una **scivolata riuscita** di un compagno;
- dopo un **passaggio di testa**;
- dopo un **tiro finito fuori**.

Sembra un dettaglio, ma su una palla vagante al limite dell'area un cambio sbagliato è un gol subito. Chi difende con tanto controllo manuale lo sentirà subito.

## Cosa NON c'è (ed è importante saperlo)

Qui serve onestà, perché la community non è contenta di tutto. Alcuni problemi sono **ancora "in fase di analisi"**, senza una data:

- **Linee difensive molto alte** che mettono troppa pressione all'avversario. Il famoso **"95 di profondità"** che molti usano non viene nominato direttamente: questo è il punto più vicino, ma **non è nella patch di novembre**.
- **Contrasti tra giocatori** di fisico diverso (il piccolo che rimbalza sul grosso, o viceversa).
- **Precisione di alcuni tipi di tiro** insieme al **posizionamento del portiere**.

Tradotto: se speravi in un nerf della linea altissima o dei tiri a giro, non arriva a novembre. EA dice che ogni modifica a un sistema ha effetti sugli altri, quindi va per gradi.

## I dati del primo mese (secondo EA)

EA ha anche condiviso cosa dicono i dati delle partite dal lancio:

- **Si tira meno, ma si segna di più:** meno tiri totali, conversione più alta.
- **Più passaggi completati**, anche se se ne fanno un po' meno, e qualche intercetto in più con il difensore controllato a mano.
- **Più contrasti vinti:** i giocatori si stanno abituando alla difesa manuale.
- **Più varietà tattica rispetto a FC 26:** le percentuali di vittoria per modulo sono **molto equilibrate**, nessun modulo domina.

Su quest'ultimo punto ho un parere diverso: ai livelli alti il 4-3-1-2 è ovunque. Il dato medio può essere equilibrato, ma in Elite il meta c'è eccome. EA comunque dice che sta monitorando i moduli più usati nelle divisioni alte.

EA spiega anche di aver **evitato di proposito patch di gameplay nelle prime settimane**, per lasciare il tempo ai giocatori di adattarsi. Un approccio nuovo rispetto agli anni scorsi.

## Come prepararti adesso, in attesa della patch

Fino a metà novembre i terzini restano quelli di oggi. Ecco cosa fare nel frattempo:

1. **Imposta i terzini su "resta dietro in attacco"**, così almeno in fase di possesso non li perdi in avanti e sono già vicini alla linea quando perdi palla.
2. **Prima di alzare la linea, guarda il terzino lontano.** Se è basso, non salire: è lui che terrà in gioco la punta.
3. **Sui cross dal lato opposto, prendi tu il terzino** e riportalo in linea a mano. Due secondi di controllo manuale salvano un gol.
4. **Non stravolgere la tattica adesso.** Tra due-tre settimane il comportamento cambia: tieni pronta una versione con linea più alta da provare subito dopo la patch.

E se vuoi difendere bene a prescindere dalle patch, parti dalle basi: [ecco la mia guida completa alla difesa su FC 27](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

## Il consiglio del coach

È la patch giusta nel punto giusto. I terzini che scendono troppo erano il problema difensivo numero uno di FC 27, perché ti toglievano l'arma del fuorigioco e ti costringevano a difendere basso. Con la linea più compatta tornerà a pagare chi legge il gioco e sa quando salire. Resta il dubbio sulle linee altissime, che EA rimanda a più avanti.

Quando la patch uscirà la proverò subito in Weekend League e aggiornerò questo articolo con le patch notes ufficiali. Se intanto vuoi sistemare la tua difesa e capire come sfruttare la linea più alta, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [cosa ha cambiato il Title Update 1.1.0](/newsletter/fc-27-title-update-1-1-patch-notes-cosa-cambia), [il meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro) e [come si difende su FC 27](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

---

*Fonti: [note degli sviluppatori sul gameplay di ottobre di EA SPORTS FC 27](https://www.ea.com/games/ea-sports-fc/fc-27/news/fc27-october-gameplay-developer-notes) (28 ottobre 2026), e la copertura di [Futevolution](https://www.futevolution.com/news/fc-27-title-update-v1-2-0) e [Output Lag](https://outputlag.com/news/ea-fc-27s-first-gameplay-patch-lands-mid-november-and-the-95-depth-meta-isnt-in-it/). La data esatta del Title Update 1.2.0 e le patch notes definitive non sono ancora state pubblicate da EA al momento della pubblicazione.*`,
    en: {
      title: "FC 27 Mid-November Patch: EA Fixes Fullbacks (and More)",
      description:
        "FC 27 Title Update 1.2.0 in mid-November: EA fixes fullbacks dropping too deep and keeping attackers onside. Every change in EA's notes explained by a coach, and how to prepare.",
      category: "News",
      dateLabel: "October 29, 2026",
      heroAlt:
        "EA FC 27 October gameplay developer notes: gameplay update",
      excerpt:
        "EA announced FC 27's first gameplay patch, coming mid-November. The biggest change is about fullbacks. I explain what changes, why it was costing you goals and how to defend now, while you wait for the update.",
      body: `EA has published its **October gameplay developer notes** and we finally have a window: in **mid-November** comes **Title Update 1.2.0**, the **first patch that really touches FC 27's gameplay**. This week's update (1.1.0) only fixed menus and Ultimate Team. This one changes how you defend.

And change number one, the first one on EA's list, is the one I was waiting for the most: **fullbacks**.

> ⚠️ Note: EA says "mid-November" but **has not given an exact date yet**. What you read here are the changes announced in the October 28 developer notes: the full patch notes will come out on update day and may include more.

## The fullback problem (and why it costs you goals)

You have seen it a thousand times in the Weekend League. Your opponent attacks, you hold the line, you step up to catch the striker offside... and the goal stands. You check the replay and there he is: **the fullback who stayed deep** and kept everyone onside.

EA admits it in black and white: fullbacks **dropped too deep** while defending. Two consequences, both painful:

1. **The defensive line breaks.** Your two centre backs are level, the fullback is a step and a half behind. It creates a "step" that ruins the shape of the back line.
2. **Attackers stay onside.** This is the one that hurts most: the deep fullback kills the offside. You make the right call and step up, the AI betrays you.

The result? You end up defending deeper than you want, because you do not trust the line. And if you defend deep, your opponent has space to shoot from the edge of the box.

## What changes with 1.2.0

This is the heart of the patch. According to EA, after the update fullbacks will:

- **hold the defensive line more consistently**, staying level with the centre backs instead of chasing every movement of the opposing winger;
- **break away to track a man only when there is a genuine attacking threat**, meaning a run that brings real danger, not just any movement.

On the pitch: a more **compact** defence, a **cleaner** line, an **offside trap that works** as it should.

![FC 27 patch 1.2.0: fullbacks step up level with the centre backs and the back line catches attackers offside](/img/articles/fc-27-patch-meta-novembre-terzini-linea.jpg)

EA does cover itself though: it says this behaviour **may still happen occasionally**. So do not expect perfect fullbacks, but far fewer mistakes than now.

### What it means for the way you defend

As a coach, here are the practical consequences I expect:

- **You can push the line up with more confidence again.** If fullbacks stay level, the offside trap becomes a real weapon and not a gamble.
- **Fewer "ghost" goals at the back post.** Many goals came from the far fullback staying deep and keeping the striker onside on the cross. With a compact line they should drop.
- **Watch out for real runs.** If the fullback follows his man only when there is a real threat, your opponent's "fake" movements will no longer drag your defence around. But on a real overlap the fullback will step out: be ready to cover with the centre back or the defensive midfielder.
- **The 4-3-1-2 gets stronger.** The formation the pros are using right now has little width in midfield and asks fullbacks to be solid. More disciplined fullbacks make it even stronger. If you use it, [here is my read on the meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

## The other 4 changes in the patch

### 2. Attackers more aware of offside

EA improved attackers' **reading of the defensive line**: they should recognise it better and **time their runs** to stay onside. That is the other side of the coin: you hold the line better, but opposing strikers (and yours) will also go offside less often. The battle on the offside line gets "cleaner" on both sides.

### 3. Smarter AI attacking runs

AI-controlled attackers did not always make **decisive runs into open space**, especially near the box. With 1.2.0 they should make **more purposeful supporting runs** and use the space around the box better. For attackers it means more passing lanes in the final third. For defenders, more movements to read.

### 4. Fewer goals from kick-off

Another plague of recent weeks: conceding **right after kick-off**. It happened because, at the restart, the defensive line **dropped too deep** and the opponent reached the box almost unchallenged. EA will make the line **stay higher** after kick-off, pressing the ball carrier before the box. Fewer cheap goals conceded, but obviously fewer cheap goals scored too.

### 5. Switching on loose balls

Auto switching sometimes **did not select the player closest to the ball**. EA is fixing three specific situations:

- after a teammate's **successful slide tackle**;
- after a **headed pass**;
- after a **shot that misses the target**.

It sounds like a detail, but on a loose ball at the edge of the box a wrong switch is a goal conceded. If you defend with lots of manual control, you will feel it right away.

## What is NOT in it (and it matters)

Honesty is needed here, because the community is not happy about everything. Some issues are **still "under investigation"**, with no date:

- **Very high defensive lines** putting too much pressure on the opponent. The famous **"95 depth"** many people use is not named directly: this is the closest point, but **it is not in the November patch**.
- **Collisions between players** with different builds (the small player bouncing off the big one, or vice versa).
- **Accuracy of certain shot types** together with **goalkeeper positioning**.

In short: if you were hoping for a nerf to the ultra-high line or finesse shots, it is not coming in November. EA says every change to one system affects others, so it is going step by step.

## The first month's data (according to EA)

EA also shared what match data says since launch:

- **Fewer shots, more goals:** fewer total shots, higher conversion.
- **More completed passes**, even if slightly fewer are made, and a few more interceptions by manually controlled defenders.
- **More tackles won:** players are getting used to manual defending.
- **More tactical variety than FC 26:** win rates by formation are **very even**, no formation dominates.

On that last point I see it differently: at the top level the 4-3-1-2 is everywhere. The average may be balanced, but in Elite there definitely is a meta. EA does say it is monitoring the most used formations in the higher divisions.

EA also explains it **deliberately avoided gameplay patches in the first weeks**, to give players time to adapt. A new approach compared to previous years.

## How to prepare now, while you wait

Until mid-November fullbacks stay as they are. Here is what to do in the meantime:

1. **Set your fullbacks to "stay back while attacking"**, so at least in possession you do not lose them upfield and they are already near the line when you lose the ball.
2. **Before stepping up, check the far fullback.** If he is deep, do not step up: he is the one keeping the striker onside.
3. **On crosses from the far side, take control of the fullback** and bring him back into line manually. Two seconds of manual control save a goal.
4. **Do not overhaul your tactic now.** In two or three weeks the behaviour changes: keep a higher-line version ready to try right after the patch.

And if you want to defend well regardless of patches, start from the basics: [here is my complete defending guide for FC 27](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

## The coach's take

It is the right patch in the right place. Fullbacks dropping too deep were FC 27's number one defensive problem, because they took away the offside weapon and forced you to defend deep. With a more compact line, reading the game and knowing when to step up will pay off again. The doubt about ultra-high lines remains, which EA postpones to later.

When the patch drops I will test it straight away in the Weekend League and update this article with the official patch notes. Meanwhile, if you want to fix your defending and learn how to use a higher line, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [what Title Update 1.1.0 changed](/en/newsletter/fc-27-title-update-1-1-patch-notes-cosa-cambia), [the 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro) and [how to defend in FC 27](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

---

*Sources: [EA SPORTS FC 27 October gameplay developer notes](https://www.ea.com/games/ea-sports-fc/fc-27/news/fc27-october-gameplay-developer-notes) (October 28, 2026), plus coverage from [Futevolution](https://www.futevolution.com/news/fc-27-title-update-v1-2-0) and [Output Lag](https://outputlag.com/news/ea-fc-27s-first-gameplay-patch-lands-mid-november-and-the-95-depth-meta-isnt-in-it/). The exact date of Title Update 1.2.0 and the final patch notes had not been published by EA at the time of writing.*`,
    },
  },
  {
    slug: "fc-27-title-update-1-1-patch-notes-cosa-cambia",
    title: "FC 27 Title Update 1.1.0: cosa cambia davvero in Ultimate Team",
    description:
      "FC 27 Title Update 1.1.0 è live: pack opening più corti, filtri SBC che restano salvati, fix su tattiche e Gallery. Niente cambi al gameplay: il parere del coach su cosa conta.",
    category: "News",
    date: "2026-10-27",
    dateLabel: "27 Ottobre 2026",
    readingTime: "5 min",
    badge: "Patch",
    heroImage: "/img/articles/fc-27-title-update-1-1-patch-notes-cosa-cambia-hero.jpg",
    heroAlt:
      "EA FC 27 Title Update 1.1.0: pannello olografico di aggiornamento al 100% in uno stadio notturno",
    excerpt:
      "È uscito il primo grande aggiornamento di FC 27. Ti dico cosa cambia in Ultimate Team, il fix sulle tattiche che devi controllare subito e perché il gameplay resta uguale (per ora).",
    body: `È uscito oggi il **Title Update 1.1.0** di FC 27, il primo aggiornamento corposo della stagione. Lista lunghissima, ma da coach ti dico subito la cosa più importante: **il gameplay non cambia**. EA lo dice chiaramente, questa patch non tocca il bilanciamento. Si sistemano menu, Ultimate Team, Carriera e The Grounds.

Vediamo cosa conta davvero per chi gioca Ultimate Team.

## Le novità che senti subito

- **Pack opening più corto.** L'animazione di apertura dei pacchetti è stata accorciata. Con Ultimate Scream in corso e tanti pacchetti da aprire, si risparmia parecchio tempo.
- **Filtri delle SBC che restano salvati.** Nelle SBC "semplificate" i filtri e l'ordinamento ora restano impostati da una sfida all'altra nella stessa sessione. Chi fa tante SBC di fila lo apprezzerà.
- **Pulsante "Riscatta tutto"** negli obiettivi. Finalmente niente più premi da riscattare uno per uno.

## Il fix che devi controllare SUBITO: le tattiche

Tra le correzioni ce n'è una che mi interessa più di tutte: EA ha sistemato un bug per cui **i salvataggi delle tattiche potevano spostare i giocatori nelle posizioni sbagliate**.

Se negli ultimi giorni ti sei ritrovato un terzino al posto sbagliato o un centrocampista fuori ruolo senza capire perché, la causa poteva essere questa. Il mio consiglio:

1. **Apri la tua squadra principale** dopo l'aggiornamento.
2. **Ricontrolla modulo, ruoli e istruzioni** giocatore per giocatore.
3. **Salva di nuovo la tattica** da zero.

Due minuti di controllo prima della Weekend League ti evitano di perdere una partita per un errore che non è tuo. Se usi il 4-3-1-2 che va tanto adesso, controlla bene le due punte e il trequartista.

## Le altre correzioni di Ultimate Team

- **Evoluzioni:** sistemate le statistiche evidenziate in verde in modo sbagliato nelle anteprime delle Evo Percorso e delle Evo portiere. Ora l'anteprima mostra davvero cosa migliora.
- **Gallery:** tanti fix su valutazione dei set, premi, gradi che si accendevano su set incompleti e animazioni che si sovrapponevano.
- **SBC:** risolto il bug per cui gli oggetti dello Storage delle SBC semplificate comparivano in altre SBC, più alcuni errori dalla schermata squadra.
- **Mercato:** sistemato un caso in cui la ricerca nel mercato si bloccava.
- **Partite:** non vedi più ballone, colore della rete e linee del campo dell'avversario al posto dei tuoi.

## E il gameplay?

Qui sta la notizia vera: **niente nerf, niente buff**. Chi sperava in correzioni sulle meccaniche più fastidiose dovrà aspettare. EA però ha annunciato che **la prossima settimana** pubblicherà delle note degli sviluppatori sul gameplay, con un bilancio del primo mese di FC 27 e le modifiche previste per il prossimo aggiornamento.

Tradotto: il meta che conosci resta valido almeno per un'altra settimana. Non cambiare modulo o stile di gioco per paura di una patch: non c'è stata.

## Il consiglio del coach

Questa patch è "di pulizia": rende il gioco più comodo, non cambia come si vince. La differenza in campo continua a farla come difendi, come gestisci i ritmi e le scelte che prendi sotto pressione. Ricontrolla le tattiche, apri i tuoi pacchetti più velocemente e concentrati sul gioco. Se vuoi che analizziamo insieme le tue partite e il tuo modulo, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [il nuovo meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [come si difende su FC 27](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) e [Ultimate Scream: cosa sappiamo](/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo).

---

*Fonti: note ufficiali del Title Update 1.1.0 di EA SPORTS FC 27 (27 ottobre 2026) e copertura di [KhelNow](https://khelnow.com/gaming/ea-fc-27-title-update-1-1-0-patch-notes-202610) e [Operation Sports](https://www.operationsports.com/ea-sports-fc-27-update-1-1-0-arrives-tomorrow-patch-notes-revealed). L'aggiornamento è disponibile su tutte le piattaforme; i tempi di rilascio possono variare.*`,
    en: {
      title: "FC 27 Title Update 1.1.0: What Really Changes in Ultimate Team",
      description:
        "FC 27 Title Update 1.1.0 is live: shorter pack openings, SBC filters that stay saved, fixes to tactics and the Gallery. No gameplay changes: the coach's take on what matters.",
      category: "News",
      dateLabel: "October 27, 2026",
      heroAlt:
        "EA FC 27 Title Update 1.1.0: holographic update panel at 100% in a night stadium",
      excerpt:
        "FC 27's first big update is out. I tell you what changes in Ultimate Team, the tactics fix you should check right away and why gameplay stays the same (for now).",
      body: `FC 27's **Title Update 1.1.0** dropped today, the first big update of the season. The list is huge, but from the coach, here is the most important thing first: **gameplay does not change**. EA says it clearly, this patch does not touch balancing. It fixes menus, Ultimate Team, Career Mode and The Grounds.

Let's see what actually matters if you play Ultimate Team.

## The changes you notice right away

- **Shorter pack opening.** The pack opening animation has been shortened. With Ultimate Scream running and lots of packs to open, it saves a lot of time.
- **SBC filters that stay saved.** In "streamlined" SBCs, filters and sorting now stay set from one challenge to the next in the same session. If you grind lots of SBCs in a row, you will love it.
- **"Claim All" button** on objectives. No more claiming rewards one by one.

## The fix you should check RIGHT NOW: tactics

Among the fixes there is one I care about more than any other: EA fixed a bug where **saved tactics could move players into the wrong positions**.

If in the last few days you found a full back in the wrong spot or a midfielder out of position without knowing why, this could be the cause. My advice:

1. **Open your main squad** after the update.
2. **Recheck formation, roles and instructions** player by player.
3. **Save the tactic again** from scratch.

Two minutes of checking before the Weekend League saves you from losing a game to a mistake that is not yours. If you use the 4-3-1-2 that is so popular right now, check your two strikers and your CAM carefully.

## The other Ultimate Team fixes

- **Evolutions:** fixed incorrect green stat highlights in Pathway Evolution and Goalkeeper Evolution previews. The preview now shows what really improves.
- **Gallery:** lots of fixes to set grading, rewards, grades lighting up on incomplete sets and overlapping animations.
- **SBCs:** fixed SBC Storage items from streamlined SBCs showing up in other SBCs, plus some errors from the squad screen.
- **Market:** fixed a case where Transfer Market search stopped working.
- **Matches:** you no longer see your opponent's ball, net colour and pitch lines instead of yours.

## What about gameplay?

This is the real news: **no nerfs, no buffs**. If you were hoping for fixes to the most annoying mechanics, you will have to wait. EA did announce that **next week** it will publish gameplay developer notes, with a review of FC 27's first month and the changes planned for the next update.

In short: the meta you know stays valid for at least another week. Do not change formation or playstyle out of fear of a patch: there was none.

## The coach's take

This is a "clean-up" patch: it makes the game more comfortable, it does not change how you win. On the pitch the difference is still how you defend, how you manage the tempo and the choices you make under pressure. Recheck your tactics, open your packs faster and focus on the game. If you want us to analyse your matches and your formation together, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [the new 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [how to defend in FC 27](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) and [Ultimate Scream: what we know](/en/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo).

---

*Sources: official EA SPORTS FC 27 Title Update 1.1.0 notes (October 27, 2026) and coverage from [KhelNow](https://khelnow.com/gaming/ea-fc-27-title-update-1-1-0-patch-notes-202610) and [Operation Sports](https://www.operationsports.com/ea-sports-fc-27-update-1-1-0-arrives-tomorrow-patch-notes-revealed). The update is available on all platforms; release timing may vary.*`,
    },
  },
  {
    slug: "fc-27-ultimate-scream-in-arrivo-cosa-sappiamo",
    title: "FC 27 Ultimate Scream in arrivo venerdì: cosa sappiamo e come prepararsi",
    description:
      "FC 27 Ultimate Scream atteso venerdì 23 ottobre con la Season 2: leak, meccanica Full Moon, e come preparare i crediti prima della promo di Halloween. Il parere del coach.",
    category: "News",
    date: "2026-10-20",
    dateLabel: "20 Ottobre 2026",
    readingTime: "5 min",
    badge: "Leak",
    heroImage: "/img/articles/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo-hero.jpg",
    heroAlt:
      "EA FC 27 Ultimate Scream: key art Halloween con stadio, luna e carte a tema",
    excerpt:
      "La promo di Halloween è alle porte. Ti spiego cosa dicono i leak su Ultimate Scream, la meccanica Full Moon, e come farti trovare pronto coi crediti prima di venerdì.",
    body: `Si avvicina la promo più spettrale dell'anno: **Ultimate Scream** è atteso per **venerdì 23 ottobre**, dentro la nuova **Season 2** (che parte il 22). Ti metto ordine, da coach: cosa sappiamo davvero, cosa è solo leak, e come prepararti.

> ⚠️ Importante: al momento EA **non ha ancora annunciato ufficialmente** Ultimate Scream per FC 27. La data di venerdì e i nomi che girano sono **leak** (FUT Sheriff e altri). Prendili con le pinze fino al reveal.

## Cos'è Ultimate Scream

È la promo di **Halloween** di Ultimate Team: carte speciali a tema dark, con boost importanti. La chicca storica sono le **carte dinamiche**: ricevono **upgrade permanenti** in corrispondenza delle "Full Moon" (lune piene). Dai leak girano come date possibili il **24 novembre** e il **24 dicembre** 2026. Da confermare.

## Cosa dicono i leak

I leaker anticipano una squadra a tema con giocatori in forma e qualche nome a sorpresa, più le solite **SBC e Obiettivi** dedicati. Ti ripeto l'avviso: sono **anticipazioni**, non la lista ufficiale. Non comprare giocatori "perché ho visto il leak": aspetta il reveal di EA.

## Come prepararti adesso (la parte importante)

1. **Tieni i crediti pronti.** È la regola numero uno. All'uscita di una promo forte il mercato si muove e devi poter agire. Se hai bruciato tutto, resti a guardare.
2. **Vendi prima del reveal** le carte che pensi caleranno. Quando arriva una promo grossa, il resto del mercato spesso **scende**: meglio liquidare adesso e ricomprare dopo.
3. **Non inseguire i leak.** I prezzi dei "papabili" si gonfiano sulle voci e crollano se non escono.
4. **Occhio alle SBC/Evo del primo giorno:** spesso sono il modo migliore di prendere una carta Scream a buon prezzo.

## Il consiglio del coach

Le promo fanno hype, ma il mercato lo gestisci con la testa: liquidità pronta, niente acquisti d'impulso sui leak, e si compra quando i prezzi scendono, non quando salgono. Se vuoi che ti aiuti a gestire club e crediti e a rendere davvero in campo, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [conviene vendere ora prima del crash?](/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora), [cosa cambia con la Season 2](/newsletter/fc-27-season-2-cosa-cambia) e [il nuovo meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

---

*Fonti: calendario promo e roadmap Season 2 di EA SPORTS FC 27, più anticipazioni della community (FUT Sheriff e altri). Data, lista giocatori e meccaniche di Ultimate Scream non sono ancora confermate ufficialmente da EA al momento della pubblicazione.*`,
    en: {
      title: "FC 27 Ultimate Scream Coming Friday: What We Know and How to Prepare",
      description:
        "FC 27 Ultimate Scream expected Friday October 23 with Season 2: leaks, the Full Moon mechanic, and how to prepare your coins before the Halloween promo. The coach's take.",
      category: "News",
      dateLabel: "October 20, 2026",
      excerpt:
        "The Halloween promo is near. I explain what the leaks say about Ultimate Scream, the Full Moon mechanic, and how to be ready with your coins before Friday.",
      body: `The spookiest promo of the year is near: **Ultimate Scream** is expected on **Friday October 23**, inside the new **Season 2** (which starts on the 22nd). Let me sort it out, from the coach: what we actually know, what is just a leak, and how to prepare.

> ⚠️ Important: EA has **not officially announced** Ultimate Scream for FC 27 yet. Friday's date and the names going around are **leaks** (FUT Sheriff and others). Take them with a pinch of salt until the reveal.

## What Ultimate Scream is

It is Ultimate Team's **Halloween** promo: dark-themed special cards with big boosts. The classic twist is **dynamic items**: they get **permanent upgrades** on the "Full Moons". Leaks point to **November 24** and **December 24**, 2026 as possible dates. To be confirmed.

## What the leaks say

Leakers tease a themed squad with in-form players and a few surprise names, plus the usual dedicated **SBCs and Objectives**. Again, my warning: these are **predictions**, not the official list. Do not buy players "because I saw the leak": wait for EA's reveal.

## How to prepare now (the important part)

1. **Keep your coins ready.** Rule number one. When a strong promo drops the market moves and you need to be able to act. If you burned everything, you just watch.
2. **Sell before the reveal** the cards you think will drop. When a big promo arrives, the rest of the market usually **falls**: better to cash out now and rebuy later.
3. **Do not chase the leaks.** Prices of the "likely" names inflate on rumors and crash if they do not come out.
4. **Watch the day-one SBCs/Evos:** often the best way to grab a Scream card cheaply.

## The coach's take

Promos create hype, but you manage the market with your head: ready liquidity, no impulse buys on leaks, and you buy when prices drop, not when they rise. If you want me to help you manage your club and coins and truly perform on the pitch, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [should you sell now before the crash?](/en/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora), [what changes with Season 2](/en/newsletter/fc-27-season-2-cosa-cambia) and [the new 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

---

*Sources: EA SPORTS FC 27 promo calendar and Season 2 roadmap, plus community predictions (FUT Sheriff and others). The Ultimate Scream date, player list and mechanics are not yet officially confirmed by EA at the time of publishing.*`,
    },
  },
  {
    slug: "fc-27-crash-mercato-ultimate-scream-vendere-ora",
    title: "Crash del mercato pre-Ultimate Scream: conviene vendere ora?",
    description:
      "FC 27: prima di Ultimate Scream il mercato può crollare. Conviene vendere ora? Ti spiego perché i prezzi scendono prima di una promo e cosa fare coi crediti, dal coach.",
    category: "Mercato",
    date: "2026-10-20",
    dateLabel: "20 Ottobre 2026",
    readingTime: "4 min",
    badge: "Mercato",
    heroImage: "/img/articles/fc-27-crash-mercato-ultimate-scream-vendere-ora-hero.jpg",
    heroAlt:
      "EA FC 27: grafico del mercato in crollo con freccia rossa e monete FUT che cadono",
    excerpt:
      "Prima di una promo grossa il mercato tende a crollare. Con Ultimate Scream in arrivo, ti dico se conviene vendere adesso e come muoverti coi crediti.",
    body: `Con **Ultimate Scream** atteso per venerdì, si torna a parlare di una cosa che vedi ogni anno: il **crollo del mercato** prima di una promo forte. Conviene **vendere ora**? Da coach ti spiego la logica, senza prometterti miracoli.

## Perché il mercato scende prima di una promo

Semplice: quando sta per uscire una promo grossa, **tutti aprono pacchetti** e immettono carte sul mercato, e in più la gente **tiene i crediti** per i nuovi giocatori invece di comprare gli attuali. Più offerta + meno domanda = **prezzi che scendono**. È un meccanismo che si ripete a ogni grande evento.

## Conviene vendere adesso?

**Spesso sì, per le carte che useresti solo "di passaggio".** Se hai giocatori oro non-meta o carte speciali che pensi caleranno, venderle **prima** del picco di offerta ti fa incassare di più, e potrai **ricomprarle più in basso** dopo l'uscita.

**Attenzione a non svuotare la rosa con cui giochi:** se una carta ti serve per la Weekend League di questi giorni, tienila. Si vende quello che non è essenziale, non la squadra titolare.

## Cosa fare coi crediti

1. **Liquida le carte "da rivendere"** ora, finché i prezzi reggono.
2. **Tieni i crediti pronti:** la liquidità è la tua arma quando escono le carte Scream (comprare basso) o per le SBC del primo giorno.
3. **Non farti prendere dall'ansia:** non è un crollo totale, è un fisiologico calo pre-promo. Compra quando è sceso, non quando risale.

## Il consiglio del coach

Il trading su FC 27 non ti fa ricco in un giorno: è disciplina. Vendi il superfluo prima del calo, tieni liquidità, ricompra in basso. E ricorda: i crediti servono a migliorare la squadra, ma le partite le vinci col manico. Se vuoi che ti aiuti a gestire club, crediti e gioco, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [Ultimate Scream in arrivo venerdì](/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo), [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading) e [cosa cambia con la Season 2](/newsletter/fc-27-season-2-cosa-cambia).

---

*Nota: analisi di mercato basata sull'andamento tipico pre-promo di Ultimate Team. I prezzi dipendono da domanda e offerta e possono variare; nessuna garanzia di guadagno.*`,
    en: {
      title: "Pre-Ultimate Scream Market Crash: Should You Sell Now?",
      description:
        "FC 27: before Ultimate Scream the market can crash. Should you sell now? I explain why prices drop before a promo and what to do with your coins, from the coach.",
      category: "Market",
      dateLabel: "October 20, 2026",
      excerpt:
        "Before a big promo the market tends to crash. With Ultimate Scream coming, I tell you whether to sell now and how to move with your coins.",
      body: `With **Ultimate Scream** expected on Friday, we are back to something you see every year: the **market crash** before a strong promo. Should you **sell now**? From the coach, here is the logic, with no miracle promises.

## Why the market drops before a promo

Simple: when a big promo is about to drop, **everyone opens packs** and floods the market with cards, and people **hold their coins** for the new players instead of buying current ones. More supply + less demand = **falling prices**. It repeats at every big event.

## Is it worth selling now?

**Often yes, for cards you would only use "in passing".** If you have non-meta gold players or special cards you think will drop, selling them **before** the supply spike nets you more, and you can **rebuy them lower** after the release.

**Careful not to gut the squad you actually play:** if a card is needed for this week's Weekend League, keep it. You sell what is not essential, not your starting eleven.

## What to do with your coins

1. **Cash out the "to resell" cards** now, while prices hold.
2. **Keep coins ready:** liquidity is your weapon when the Scream cards drop (buy low) or for the day-one SBCs.
3. **Do not panic:** it is not a total crash, it is a normal pre-promo dip. Buy when it is down, not when it bounces back.

## The coach's take

Trading on FC 27 does not make you rich in a day: it is discipline. Sell the surplus before the dip, keep liquidity, rebuy low. And remember: coins improve the squad, but you win games with skill. If you want me to help you manage club, coins and gameplay, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [Ultimate Scream coming Friday](/en/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo), [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading) and [what changes with Season 2](/en/newsletter/fc-27-season-2-cosa-cambia).

---

*Note: market analysis based on the typical pre-promo pattern of Ultimate Team. Prices depend on supply and demand and can vary; no guarantee of profit.*`,
    },
  },
  {
    slug: "fc-27-season-2-cosa-cambia",
    title: "FC 27 Season 2 parte il 22 ottobre: cosa cambia",
    description:
      "FC 27 Season 2 dal 22 ottobre al 3 dicembre: nuovo reward track, obiettivi e premi, più l'arrivo di Ultimate Scream. Cosa cambia e cosa fare, dal coach.",
    category: "News",
    date: "2026-10-20",
    dateLabel: "20 Ottobre 2026",
    readingTime: "4 min",
    badge: "News",
    heroImage: "/img/articles/fc-27-season-2-cosa-cambia-hero.jpg",
    heroAlt:
      "EA FC 27 Season 2: scala di forzieri premio blu e oro, nuovo reward track",
    excerpt:
      "Parte la Season 2: nuovo percorso premi, nuovi obiettivi e la promo di Halloween dietro l'angolo. Ti dico cosa cambia e come sfruttarla da subito.",
    body: `Si cambia stagione: la **Season 2** di FC 27 parte **giovedì 22 ottobre** e dura fino al **3 dicembre**. Porta un nuovo **reward track** (percorso premi) e nuovi obiettivi, e fa da cornice all'arrivo di **Ultimate Scream**. Ti dico cosa cambia, da coach.

## Cosa porta una nuova Season

- **Nuovo percorso premi (XP):** si riparte, con un tracciato di ricompense da sbloccare giocando (pacchetti, giocatori, consumabili, crediti).
- **Nuovi obiettivi stagionali:** task da completare per premi garantiti. Sono spesso il modo migliore per prendere carte utili **senza spendere**.
- **Premi di fine Season 1:** se eri a buon punto nel vecchio percorso, assicurati di aver **riscosso tutto** prima del cambio.

## Cosa fare adesso

1. **Chiudi gli ultimi premi della Season 1** che stai per completare: al cambio stagione non tornano.
2. **Punta subito agli obiettivi nuovi** che danno pacchetti e giocatori: XP facile e premi garantiti.
3. **Tieni d'occhio Ultimate Scream** (atteso venerdì 23): molti obiettivi e SBC saranno legati alla promo, quindi gestisci bene i crediti.

## Il consiglio del coach

Le Season sono "benzina gratis": più giochi con criterio, più sblocchi senza aprire il portafoglio. Concentrati sugli obiettivi che danno roba utile alla tua rosa e non disperdere energie su task inutili. Se vuoi che ti aiuti a far rendere squadra e tempo di gioco, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [Ultimate Scream in arrivo venerdì](/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo), [conviene vendere ora prima del crash?](/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora) e [il nuovo meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

---

*Fonti: roadmap live-service e calendario di EA SPORTS FC 27 (Season 2 indicata dal 22 ottobre al 3 dicembre 2026). Dettagli di obiettivi e premi possono variare col reveal ufficiale.*`,
    en: {
      title: "FC 27 Season 2 Starts October 22: What Changes",
      description:
        "FC 27 Season 2 from October 22 to December 3: new reward track, objectives and rewards, plus the arrival of Ultimate Scream. What changes and what to do, from the coach.",
      category: "News",
      dateLabel: "October 20, 2026",
      excerpt:
        "Season 2 begins: new reward track, new objectives and the Halloween promo around the corner. I tell you what changes and how to use it right away.",
      body: `New season incoming: FC 27 **Season 2** starts **Thursday October 22** and runs until **December 3**. It brings a new **reward track** and new objectives, and frames the arrival of **Ultimate Scream**. Here is what changes, from the coach.

## What a new Season brings

- **New reward track (XP):** it restarts, with a path of rewards to unlock by playing (packs, players, consumables, coins).
- **New seasonal objectives:** tasks to complete for guaranteed rewards. Often the best way to get useful cards **without spending**.
- **End of Season 1 rewards:** if you were far along the old track, make sure you have **claimed everything** before the switch.

## What to do now

1. **Finish the last Season 1 rewards** you are close to completing: they do not come back at the season change.
2. **Go for the new objectives** that give packs and players right away: easy XP and guaranteed rewards.
3. **Keep an eye on Ultimate Scream** (expected Friday 23): many objectives and SBCs will be tied to the promo, so manage your coins well.

## The coach's take

Seasons are "free fuel": the more you play smart, the more you unlock without opening your wallet. Focus on objectives that give useful stuff for your squad and do not waste energy on pointless tasks. If you want me to help you get the most from your squad and playtime, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [Ultimate Scream coming Friday](/en/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo), [should you sell now before the crash?](/en/newsletter/fc-27-crash-mercato-ultimate-scream-vendere-ora) and [the new 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

---

*Sources: EA SPORTS FC 27 live-service roadmap and calendar (Season 2 listed from October 22 to December 3, 2026). Objective and reward details may change with the official reveal.*`,
    },
  },
  {
    slug: "fc-27-future-stars-team-2-live-giocatori",
    title: "FC 27 Future Stars Team 2 è live: i nuovi giocatori e chi prendere",
    description:
      "FC 27 Future Stars Team 2 è live dal 16 ottobre: 15 nuove carte con Rayan, Mainoo e Pubill. Le migliori, come funzionano gli upgrade e cosa fare, dal coach.",
    category: "Promo",
    date: "2026-10-20",
    dateLabel: "20 Ottobre 2026",
    readingTime: "4 min",
    badge: "Promo",
    heroImage: "/img/articles/fc-27-future-stars-team-2-live-giocatori-hero.jpg",
    heroAlt:
      "EA FC 27 Future Stars Team 2: carte viola olografiche con cristalli",
    excerpt:
      "È uscito il Team 2 dei Future Stars: 15 nuovi giovani con Rayan, Mainoo e Pubill. Ti dico le carte migliori e chi conviene prendere.",
    body: `Secondo giro di giovani: il **Future Stars Team 2** è live **dal 16 ottobre**, con **15 nuove carte** guidate da nomi come **Rayan, Mainoo e Pubill**. Dopo il Team 1 (dove spiccava Vicky López 90), arrivano altri wonderkid con upgrade sul potenziale. Ti dico cosa fare, da coach.

## Come funzionano i Future Stars

Sono **giovani talenti (under 23)** con carte speciali potenziate. La meccanica chiave: gli **upgrade sono legati alle prestazioni reali** (gol, assist, clean sheet) e contano **solo le partite di campionato**. Quindi i giocatori **titolari che rendono davvero** sono quelli che fanno crescere la carta nel tempo: è lì il valore.

## Chi prendere

- **Le carte top del Team 2** (tra cui Rayan, Mainoo, Pubill): profili moderni, utili nel [4-3-1-2 meta](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).
- **Occhio ai link:** scegli il giovane che si incastra nella tua rosa (lega/nazione) e che **gioca da titolare** nel suo club, così cresce.
- **SBC e Obiettivo:** come per il Team 1, spesso le carte migliori per costo-resa sono quelle da SBC/Obiettivo, non da pacchetto.

## Cosa fare coi crediti

Con **Ultimate Scream in arrivo venerdì**, non svuotare il club sui Future Stars Team 2: prendi 1-2 carte che usi davvero e **tieni liquidità** per la promo di Halloween.

## Il consiglio del coach

Un Future Stars giusto ti alza il livello solo se ci giochi e se cresce: punta sui titolari veri, non sul nome che "suona bene". E ricorda, la carta non basta: servono modulo e manico. Se vuoi scegliere bene e rendere al massimo, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [i Future Stars Team 1](/newsletter/fc-27-future-stars-team-1-live-giocatori-carte-migliori), [Ultimate Scream in arrivo](/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo) e [il nuovo meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

---

*Fonti: calendario e contenuti Ultimate Team di EA SPORTS FC 27 (Future Stars Team 2 dal 16 ottobre 2026). Rating e lista completa vanno verificati in gioco.*`,
    en: {
      title: "FC 27 Future Stars Team 2 Is Live: The New Players and Who to Get",
      description:
        "FC 27 Future Stars Team 2 is live from October 16: 15 new cards with Rayan, Mainoo and Pubill. The best ones, how upgrades work and what to do, from the coach.",
      category: "Promo",
      dateLabel: "October 20, 2026",
      excerpt:
        "Future Stars Team 2 is out: 15 new youngsters with Rayan, Mainoo and Pubill. I tell you the best cards and who is worth getting.",
      body: `Second round of youngsters: **Future Stars Team 2** is live **from October 16**, with **15 new cards** led by names like **Rayan, Mainoo and Pubill**. After Team 1 (where Vicky López 90 stood out), more wonderkids arrive with potential-based upgrades. Here is what to do, from the coach.

## How Future Stars work

They are **young talents (under 23)** with boosted special cards. The key mechanic: **upgrades are tied to real-world form** (goals, assists, clean sheets) and only **domestic league matches** count. So **starters who actually perform** are the ones that grow the card over time: that is the value.

## Who to get

- **The top Team 2 cards** (including Rayan, Mainoo, Pubill): modern profiles, useful in the [meta 4-3-1-2](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).
- **Mind the links:** pick the youngster who fits your squad (league/nation) and who **starts** at his club, so he grows.
- **SBC and Objective:** as with Team 1, often the best value cards are the SBC/Objective ones, not the pack ones.

## What to do with your coins

With **Ultimate Scream coming Friday**, do not gut your club on Future Stars Team 2: grab 1-2 cards you actually use and **keep liquidity** for the Halloween promo.

## The coach's take

The right Future Stars only raises your level if you play him and he grows: back real starters, not the name that "sounds good". And remember, the card is not enough: you need formation and skill. If you want to pick well and get the most out of it, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [the Future Stars Team 1](/en/newsletter/fc-27-future-stars-team-1-live-giocatori-carte-migliori), [Ultimate Scream incoming](/en/newsletter/fc-27-ultimate-scream-in-arrivo-cosa-sappiamo) and [the new 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

---

*Sources: EA SPORTS FC 27 Ultimate Team calendar and content (Future Stars Team 2 from October 16, 2026). Ratings and the full list should be checked in-game.*`,
    },
  },
  {
    slug: "fc-27-intesa-conta-davvero",
    title: "L'intesa conta davvero su EA FC 27? Il parere del coach",
    description:
      "Si vince senza intesa su FC 27? Quanto conta davvero la chimica, cosa toglie l'intesa bassa e quando puoi sacrificarla. La guida del coach per non buttare crediti.",
    category: "Guida",
    date: "2026-10-20",
    dateLabel: "20 Ottobre 2026",
    readingTime: "5 min",
    badge: "Guida",
    heroImage: "/img/articles/fc-27-intesa-conta-davvero-hero.jpg",
    heroAlt:
      "EA FC 27: schema dell'intesa con link di chimica verdi tra i giocatori sul campo",
    excerpt:
      "Si può vincere senza intesa? Ti spiego quanto conta davvero la chimica su FC 27, cosa perdi con l'intesa bassa e quando puoi permetterti di sacrificarla.",
    body: `Domanda che mi fate sempre: **si può vincere senza intesa su FC 27?** E soprattutto, **conta davvero?** Da coach ti do la risposta onesta, senza leggende.

## Cosa fa davvero l'intesa

L'intesa (chimica) dà **boost alle statistiche** dei giocatori in base a quanti punti chimica hanno. Un giocatore a piena intesa ha le stat "vere" potenziate; uno a intesa bassa gira con stat **ridotte** rispetto al suo overall. Si parla soprattutto di **velocità, tiro, dribbling, difesa**: le cose che senti in campo.

## Si vince senza intesa?

**Sì, si può vincere lo stesso, ma parti svantaggiato.** Con un'intesa bassa (es. 11/33) i tuoi giocatori rendono meno di quanto dovrebbero: senti la squadra più lenta e meno reattiva. Se sei molto più forte dell'avversario col manico, lo nascondi; ad alti livelli, dove i margini sono minimi, l'intesa bassa **la paghi**.

## Quando puoi sacrificarla

- **Early game / primi giorni:** per provare un top player appena preso, fuori posizione o fuori lega, può valerne la pena qualche partita.
- **Giocatori "immuni" al calo:** quelli con stat mostruose reggono meglio anche con intesa non piena (ma rendono comunque meno del loro massimo).
- **Mai in Weekend League seria:** se giochi per i premi, l'intesa piena è quasi sempre meglio: non regalare stat all'avversario.

## Come non buttare crediti

Prima di strapagare una carta per l'intesa, chiediti: **mi dà più l'intesa piena di questa carta, o una carta leggermente peggiore ma a intesa piena?** Spesso la seconda. Costruisci la rosa pensando a **lega/nazione/club** compatibili fin da subito: risparmi crediti e giochi meglio.

## Il consiglio del coach

L'intesa conta, ma non è tutto: una squadra a intesa piena giocata male perde contro una a intesa media giocata bene. Prima il **manico e il modulo**, poi ottimizzi la chimica. Se vuoi che ti aiuti a costruire la rosa giusta e a renderla al massimo, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [il nuovo meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [come si difende per arrivare in Elite](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) e [i moduli e le tattiche meta](/newsletter/fc-27-moduli-tattiche-meta).`,
    en: {
      title: "Does Chemistry Really Matter on EA FC 27? The Coach's Take",
      description:
        "Can you win without chemistry on FC 27? How much it really matters, what low chemistry takes away, and when you can sacrifice it. The coach's guide to not wasting coins.",
      category: "Guide",
      dateLabel: "October 20, 2026",
      excerpt:
        "Can you win without chemistry? I explain how much it really matters on FC 27, what you lose with low chemistry, and when you can afford to sacrifice it.",
      body: `A question you always ask me: **can you win without chemistry on FC 27?** And above all, **does it really matter?** From the coach, here is the honest answer, no myths.

## What chemistry actually does

Chemistry gives **stat boosts** to players based on how many chem points they have. A full-chemistry player has his "real" stats boosted; a low-chemistry one plays with **reduced** stats compared to his overall. It mainly affects **pace, shooting, dribbling, defending**: the things you feel on the pitch.

## Can you win without chemistry?

**Yes, you can still win, but you start at a disadvantage.** With low chemistry (e.g. 11/33) your players perform below what they should: the team feels slower and less responsive. If you are much better than your opponent with skill, you hide it; at high level, where margins are tiny, low chemistry **costs you**.

## When you can sacrifice it

- **Early game / first days:** to try a top player you just got, out of position or out of league, it can be worth a few games.
- **Players "immune" to the drop:** those with monster stats hold up better even without full chem (but still perform below their peak).
- **Never in serious Weekend League:** if you play for rewards, full chemistry is almost always better: do not hand stats to your opponent.

## How to not waste coins

Before overpaying for a card for chemistry, ask yourself: **does full chemistry on this card give me more, or a slightly worse card at full chemistry?** Often the second. Build the squad thinking about compatible **league/nation/club** from the start: you save coins and play better.

## The coach's take

Chemistry matters, but it is not everything: a full-chem squad played badly loses to a mid-chem one played well. First **skill and formation**, then you optimize chemistry. If you want me to help you build the right squad and get the most out of it, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [the new 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [how to defend to reach Elite](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) and [meta formations and tactics](/en/newsletter/fc-27-moduli-tattiche-meta).`,
    },
  },
  {
    slug: "fc-27-future-stars-team-1-live-giocatori-carte-migliori",
    title: "FC 27 Future Stars Team 1 è live: giocatori, carte migliori e cosa fare",
    description:
      "FC 27 Future Stars Team 1 è live dal 9 ottobre: Ngumoha headliner, Vicky López 90 la carta top, 15 giovani talenti con upgrade sulle prestazioni reali. Chi prendere e cosa fare, dal coach.",
    category: "News",
    date: "2026-10-10",
    dateLabel: "10 Ottobre 2026",
    readingTime: "5 min",
    badge: "Promo",
    excerpt:
      "È uscita la promo Future Stars Team 1: 15 wonderkid con upgrade legati alle prestazioni reali. Ti dico le carte migliori, come funzionano gli upgrade e cosa conviene fare.",
    body: `Ci siamo: la promo che ti avevo anticipato nei [leak](/newsletter/fc-27-future-stars-leak-promo-venerdi-cosa-sappiamo) è ufficiale. **I Future Stars Team 1 sono live dal 9 ottobre** e, come dicevo, c'è dentro la **Vicky López**. Ti metto ordine, da coach: chi sono, quali carte valgono e cosa fare.

## Cos'è Future Stars

Sono i **giovani talenti (under 23)** che ricevono una carta speciale potenziata, con l'idea di rappresentare il loro futuro. La chicca di quest'anno: gli **upgrade sono legati alle prestazioni reali**. Attaccanti e centrocampisti crescono con gol e assist, difensori e portieri con i clean sheet, e contano **solo le partite di campionato**. Gli upgrade live sono previsti per il **3 febbraio 2027**.

## I 15 giocatori del Team 1

Headliner ufficiale: **Rio Ngumoha** (Liverpool). Insieme a lui:

- **Vicky López (Barcellona)** – la carta più forte del team
- **Myles Lewis-Skelly** (Arsenal), **Mika Godts** (Ajax)
- **Yoan Bonny (Inter)** – occhio, link **Serie A**
- **Jacobo Ramón** (Como), **Gilberto Mora** (Tijuana), **Tom Bischof** (Bayern)
- **Lewis Hall** (Newcastle), **Josh King** (Fulham), **Julian Hall** (NY Red Bulls)
- **Lily Yohannes** (OL Lyonnes), **Laura Blindkilde Brown** (Man City), **Jon Martín** (Real Sociedad), **Robin Risser** (Lens)

## Le carte migliori (rating)

Secondo i primi riscontri: **Vicky López RW 90** (la top), **Ngumoha 89**, **Lewis-Skelly e Godts 88**, **Jacobo Ramón, Gilberto Mora e Yoan Bonny 87**. I rating definitivi li vedi in gioco, ma la gerarchia è questa.

## SBC e Obiettivi

Oltre alle carte da pacchetto, la promo porta **SBC e Obiettivi**: gira il nome di **Carlos Espí** come SBC (intorno ai 40k di fodder) e c'è il **Future Stars Academy Objective**, che ti fa guadagnare premi giocando con la tua carta Academy. Verifica requisiti e costi aggiornati su Futbin/FUT.GG prima di buttare fodder.

## Cosa fare, da coach

1. **Vicky López 90** è la più forte: se ci giochi (ottima da ala o trequartista nel [4-3-1-2 meta](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro)) ed è nel tuo budget, è la carta della promo.
2. **Yoan Bonny (Inter)** è l'occasione per chi ha una rosa **Serie A**: link comodi e crescerà con le prestazioni.
3. **Non svuotare il club sui pacchetti.** I Future Stars sono tanti e i prezzi all'inizio ballano: le carte da SBC/Obiettivo spesso rendono di più di quelle da pack.
4. **Punta sui giovani che giocano davvero** in campionato: se il giocatore è titolare e segna/assiste, la carta cresce nel tempo. È lì il valore vero.

## Il consiglio del coach

Una carta Future Stars fa gola, ma non ti fa salire di divisione da sola: contano il modulo e il manico. Se vuoi scegliere bene chi prendere e renderlo al massimo nella tua rosa, 👉 **[prenota il tuo coaching qui](/coaching)**. Tutto il meta aggiornato è anche ne **Il Corso di Fabio**.

Continua qui: [il nuovo meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [il TOTW 4 con Putellas 92](/newsletter/fc-27-totw-4-putellas-92-cam-squadra-della-settimana) e [come si difende per arrivare in Elite](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

---

*Fonti: pagina ufficiale EA SPORTS FC 27 Future Stars (Team 1 live dal 9 ottobre 2026, headliner Rio Ngumoha, upgrade sulle prestazioni reali live dal 3 febbraio 2027) e roundup della community per rating e SBC, non tutti confermati ufficialmente da EA al momento della pubblicazione.*`,
    en: {
      title: "FC 27 Future Stars Team 1 Is Live: Players, Best Cards and What to Do",
      description:
        "FC 27 Future Stars Team 1 is live from October 9: Ngumoha headliner, Vicky López 90 the top card, 15 young talents with upgrades based on real-world form. Who to get and what to do, from the coach.",
      category: "News",
      dateLabel: "October 10, 2026",
      excerpt:
        "The Future Stars Team 1 promo is out: 15 wonderkids with upgrades tied to real-world form. I give you the best cards, how the upgrades work and what to do.",
      body: `Here we go: the promo I teased in the [leaks](/en/newsletter/fc-27-future-stars-leak-promo-venerdi-cosa-sappiamo) is official. **Future Stars Team 1 is live from October 9** and, as I said, **Vicky López** is in it. Let me sort it out, from the coach: who they are, which cards are worth it and what to do.

## What Future Stars is

These are the **young talents (under 23)** who get a boosted special card representing their future. This year's twist: **upgrades are tied to real-world form**. Forwards and midfielders grow with goals and assists, defenders and keepers with clean sheets, and only **domestic league matches** count. The live upgrades are planned for **February 3, 2027**.

## The 15 Team 1 players

Official headliner: **Rio Ngumoha** (Liverpool). Alongside him:

- **Vicky López (Barcelona)** – the strongest card of the team
- **Myles Lewis-Skelly** (Arsenal), **Mika Godts** (Ajax)
- **Yoan Bonny (Inter)** – note the **Serie A** link
- **Jacobo Ramón** (Como), **Gilberto Mora** (Tijuana), **Tom Bischof** (Bayern)
- **Lewis Hall** (Newcastle), **Josh King** (Fulham), **Julian Hall** (NY Red Bulls)
- **Lily Yohannes** (OL Lyonnes), **Laura Blindkilde Brown** (Man City), **Jon Martín** (Real Sociedad), **Robin Risser** (Lens)

## The best cards (ratings)

According to the first reports: **Vicky López RW 90** (the top), **Ngumoha 89**, **Lewis-Skelly and Godts 88**, **Jacobo Ramón, Gilberto Mora and Yoan Bonny 87**. Final ratings are in-game, but this is the hierarchy.

## SBCs and Objectives

Beyond the pack cards, the promo brings **SBCs and Objectives**: the name **Carlos Espí** is going around as an SBC (around 40k of fodder) and there is the **Future Stars Academy Objective**, which earns you rewards by playing with your Academy card. Check updated requirements and costs on Futbin/FUT.GG before dumping fodder.

## What to do, from the coach

1. **Vicky López 90** is the strongest: if you play her (great as a winger or attacking mid in the [meta 4-3-1-2](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro)) and she fits your budget, she is the card of the promo.
2. **Yoan Bonny (Inter)** is the pick for anyone on a **Serie A** squad: handy links and he will grow with form.
3. **Do not empty your club on packs.** There are many Future Stars and prices swing early on: SBC/Objective cards often give more value than pack ones.
4. **Back the youngsters who actually play** in their league: if the player starts and scores/assists, the card grows over time. That is the real value.

## The coach's take

A Future Stars card is tempting, but it does not climb divisions by itself: formation and skill matter. If you want to pick the right one and get the most out of it in your squad, 👉 **[book your coaching here](/en/coaching)**. All the up-to-date meta is in **Fabio's Course** too.

Continue here: [the new 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [TOTW 4 with Putellas 92](/en/newsletter/fc-27-totw-4-putellas-92-cam-squadra-della-settimana) and [how to defend to reach Elite](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

---

*Sources: official EA SPORTS FC 27 Future Stars page (Team 1 live from October 9, 2026, headliner Rio Ngumoha, real-form upgrades live from February 3, 2027) and community roundups for ratings and SBCs, not all officially confirmed by EA at the time of publishing.*`,
    },
  },
  {
    slug: "fc-27-totw-4-putellas-92-cam-squadra-della-settimana",
    title: "FC 27 TOTW 4: Putellas 92 CAM guida la squadra della settimana",
    description:
      "FC 27 TOTW 4 (7-14 ottobre): Alexia Putellas 92 CAM in testa, con Bellingham, Donnarumma e Pajor. Le carte migliori, perché Putellas è perfetta per il 4-3-1-2 meta e come averla. Il parere del coach.",
    category: "News",
    date: "2026-10-08",
    dateLabel: "8 Ottobre 2026",
    readingTime: "4 min",
    badge: "TOTW",
    excerpt:
      "Nel TOTW 4 spicca Alexia Putellas 92 CAM: una delle migliori trequartiste del gioco. Ti dico la squadra, perché è top per il 4-3-1-2 e come provare a prenderla.",
    body: `È live il **Team of the Week 4** su FC 27 (nei pacchetti dal **7 al 14 ottobre**) e c'è una carta che spicca su tutte: **Alexia Putellas, 92 CAM.** Per come si gioca quest'anno, è una delle trequartiste più interessanti in assoluto.

## Le carte migliori del TOTW 4

- **Alexia Putellas, 92 CAM** (la migliore della settimana)
- **Jude Bellingham, 91 CAM**
- **Gianluigi Donnarumma, 90 POR**
- **Ewa Pajor, 90 ATT**
- **Débora, 88 CAM** e **Lauren Hemp, 88 LM**
- In squadra anche nomi pesanti come **De Bruyne, Lewandowski, Cancelo, Marmoush e Troy Parrott**.

## La carta: Putellas 92 CAM

- **PAC 81, SHO 91, PAS 92, DRI 93, DEF 73, PHY 77**
- **5 stelle skill moves** e **5 stelle piede debole**, mancina
- PlayStyle **Incisive Pass** (passaggio) e **Finesse Shot** (tiro a giro)
- Nazione **Spagna**, lega **Barclays WSL** (London City Lionesses)

Numeri da sogno per un trequartista: passaggio 92, dribbling 93, tiro 91 e quelle 5 stelle skill + 5 stelle piede debole che la rendono imprevedibile sotto porta e nello stretto. È una carta che ti risolve la zona più importante del campo.

## Perché è perfettissima adesso

Te l'ho appena raccontato: il meta si è spostato sul **4-3-1-2**, e quel modulo vive sul **trequartista dietro le due punte**. Putellas in quel ruolo (Shadow Striker) è una bomba: riceve tra le linee, gira su se stessa con il dribbling a 93 e serve l'assist o tira. Se stai montando il 4-3-1-2, è esattamente il profilo che cerchi. Ti ho spiegato tutto il modulo [qui](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

In più, i link **Spagna / WSL** sono comodi se hai già giocatrici di quei campionati in rosa.

## Come si prende

Le carte **Team of the Week (informi)** si trovano **solo nei pacchetti**, e **solo per una settimana**: questo TOTW 4 resta nei pack **fino al 14 ottobre**, poi lascia spazio al TOTW 5. Non c'è una SBC dedicata: puoi provare a pacchetto, oppure puntare ai **pacchetti premio di Rivals e Champions** e agli obiettivi che regalano pacchetti. Dopo il 14 sparisce, quindi se la vuoi provare è adesso. Sul mercato Putellas è carissima (è la migliore della settimana), quindi valuta bene.

## Il parere del coach

Putellas 92 è una carta vera, di quelle che ti alzano il livello della squadra, soprattutto nel 4-3-1-2. Ma occhio: è un **informe a tempo**, costa e dura una settimana nei pack. Prendila solo se ci giochi davvero e hai i link giusti, altrimenti tieni i crediti per la promo in arrivo. E ricorda: anche la carta più forte rende solo se sai farla giocare. Se vuoi che ti aiuti a sfruttarla nel modulo giusto, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [il nuovo meta del 4-3-1-2](/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [come si difende per arrivare in Elite](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) e [cosa fare con Destined for Glory Team 2](/newsletter/ea-fc-27-destined-for-glory-team-2-cosa-fare-ora).`,
    en: {
      title: "FC 27 TOTW 4: Putellas 92 CAM Leads the Team of the Week",
      description:
        "FC 27 TOTW 4 (October 7-14): Alexia Putellas 92 CAM on top, with Bellingham, Donnarumma and Pajor. The best cards, why Putellas is perfect for the meta 4-3-1-2 and how to get her. The coach's take.",
      category: "News",
      dateLabel: "October 8, 2026",
      excerpt:
        "TOTW 4 is headlined by Alexia Putellas 92 CAM: one of the best attacking midfielders in the game. I give you the squad, why she is top for the 4-3-1-2 and how to try for her.",
      body: `**Team of the Week 4** is live on FC 27 (in packs from **October 7 to 14**) and one card stands above the rest: **Alexia Putellas, 92 CAM.** For the way the game plays this year, she is one of the most interesting attacking midfielders out there.

## The best cards in TOTW 4

- **Alexia Putellas, 92 CAM** (the best of the week)
- **Jude Bellingham, 91 CAM**
- **Gianluigi Donnarumma, 90 GK**
- **Ewa Pajor, 90 ST**
- **Débora, 88 CAM** and **Lauren Hemp, 88 LM**
- The squad also features big names like **De Bruyne, Lewandowski, Cancelo, Marmoush and Troy Parrott**.

## The card: Putellas 92 CAM

- **PAC 81, SHO 91, PAS 92, DRI 93, DEF 73, PHY 77**
- **5-star skill moves** and **5-star weak foot**, left-footed
- PlayStyles **Incisive Pass** and **Finesse Shot**
- Nation **Spain**, league **Barclays WSL** (London City Lionesses)

Dream numbers for an attacking midfielder: 92 passing, 93 dribbling, 91 shooting and those 5-star skills + 5-star weak foot that make her unpredictable in front of goal and in tight spaces. A card that sorts out the most important zone of the pitch.

## Why she is perfect right now

I just told you: the meta has shifted to the **4-3-1-2**, and that formation lives on the **attacking midfielder behind the two forwards**. Putellas in that role (Shadow Striker) is a monster: she receives between the lines, turns with her 93 dribbling and plays the assist or shoots. If you are building the 4-3-1-2, she is exactly the profile you want. I explained the whole formation [here](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro).

On top of that, the **Spain / WSL** links are handy if you already run players from those leagues.

## How to get her

**Team of the Week (in-form)** cards are found **only in packs**, and **only for one week**: this TOTW 4 stays in packs **until October 14**, then it makes way for TOTW 5. There is no dedicated SBC: you can try through packs, or go for the **Rivals and Champions reward packs** and the objectives that give packs. After the 14th she disappears, so if you want to try for her, it is now. On the market Putellas is very expensive (she is the best of the week), so weigh it up.

## The coach's take

Putellas 92 is a real card, the kind that raises your squad's level, especially in the 4-3-1-2. But careful: she is a **time-limited in-form**, she costs and she lasts a week in packs. Only get her if you actually play that way and have the right links, otherwise keep your coins for the promo coming up. And remember: even the strongest card only delivers if you can make it play. If you want me to help you use her in the right formation, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [the new 4-3-1-2 meta](/en/newsletter/fc-27-meta-4312-addio-4411-modulo-pro), [how to defend to reach Elite](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) and [what to do with Destined for Glory Team 2](/en/newsletter/ea-fc-27-destined-for-glory-team-2-cosa-fare-ora).`,
    },
  },
  {
    slug: "fc-27-meta-4312-addio-4411-modulo-pro",
    title: "FC 27, il meta è cambiato: tutti sul 4-3-1-2, addio 4-4-1-1",
    description:
      "FC 27, il meta è cambiato: i migliori hanno mollato il 4-4-1-1 e sono passati al 4-3-1-2. Perché domina, il setup giusto e la mia variante per salire in Elite. Il parere del coach.",
    category: "Tattiche",
    date: "2026-10-08",
    dateLabel: "8 Ottobre 2026",
    readingTime: "5 min",
    badge: "Tattiche",
    excerpt:
      "Lo vedo dal campo contro i migliori: il 4-4-1-1 è stato abbandonato, ora si gioca tutti 4-3-1-2. Ti spiego perché domina, il setup e la mia versione per l'Elite.",
    body: `Te lo dico da chi il meta lo vive sul campo, non sulle tabelle: **è cambiato tutto.** Fino a poche settimane fa andava forte il 4-4-1-1, adesso ai livelli alti l'hanno **abbandonato** e sono passati quasi tutti al **4-3-1-2**. Se giochi contro gente tosta in Weekend League o nelle divisioni alte, lo stai già notando anche tu.

> Nota: i siti di statistiche vanno in ritardo, fotografano le rose di giorni prima. Questo è un cambio fresco, letto in partita contro i migliori.

## Perché il 4-3-1-2 ha preso il sopravvento

FC 27 è un gioco di **recupero palla e verticalità veloce nel mezzo**, e il 4-3-1-2 è fatto apposta per questo:

- **Tre centrocampisti centrali.** Sono la chiave: ti danno una densità pazzesca a centrocampo per il **contropressing**. Appena perdi palla sei già in cinque a riaggredire, e su questo gioco chi riaggredisce bene vince.
- **Il trequartista (Shadow Striker) dietro le due punte.** Attacca lo spazio tra difesa e centrocampo avversario: quando la palla arriva lì, è un incubo da difendere.
- **Due punte che spaccano i centrali.** Allargano la difesa avversaria e ti aprono i corridoi per l'imbucata.

Il 4-4-1-1, al confronto, lasciava il **centro più scoperto** e meno verticale: con una sola punta di riferimento era più facile da leggere e ti dava meno uomini per aggredire a centrocampo. In un meta dove si segna soprattutto sul recupero palla, il 4-3-1-2 fa semplicemente la differenza.

## Il setup che gira (standard)

- **Costruzione: Bilanciata.**
- **Linea difensiva: Bilanciata, profondità 60.**
- **Punte: Attaccante offensivo in focus Attacco** (la scelta più usata), con una **Shadow Striker** come seconda punta per attaccare la profondità.
- **Centrocampo:** un box-to-box che si inserisce, uno più di equilibrio, uno che costruisce.

## La mia variante per l'Elite

Io gioco lo stesso 4-3-1-2 ma con la **profondità estrema (100)**: così il gioco mi fa il **fuorigioco in automatico**, tengo la difesa sempre alta e la squadra compatta, e aggredisco altissimo. È più aggressiva e più rischiosa sui lanci lunghi, ma per il mio stile di pressing è quella che mi sta trascinando su. Ti ho spiegato tutto questo meccanismo nella [guida completa su come difendere e arrivare in Elite](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

## I giocatori giusti per questo modulo

- **Terzini:** Mastino (anchor) e veloci, per coprire quando sali alto.
- **Due centrali:** rapidi, perché devono reggere la linea alta.
- **I tre di centrocampo:** Low Driven e, se possibile, Pinged Pass, per verticalizzare veloce.
- **Trequartista:** un giocatore agile con buon dribbling che attacca lo spazio.

## Il consiglio del coach

Il modulo giusto ti mette in condizione, ma il 4-3-1-2 rende davvero solo se sai **riaggredire e leggere la partita**: altrimenti quei tre a centrocampo non servono a niente. Se vuoi che ti aiuti a far funzionare questo modulo con la tua rosa e a salire di divisione, 👉 **[prenota il tuo coaching qui](/coaching)**. Trovi tutto anche ne **Il Corso di Fabio**, con i video meta aggiornati ogni settimana.

Continua qui: [come si difende per arrivare in Elite](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite), [i moduli e le tattiche meta](/newsletter/fc-27-moduli-tattiche-meta) e [cosa fare con Destined for Glory Team 2](/newsletter/ea-fc-27-destined-for-glory-team-2-cosa-fare-ora).`,
    en: {
      title: "FC 27, the Meta Has Shifted: Everyone Is on the 4-3-1-2, Goodbye 4-4-1-1",
      description:
        "FC 27, the meta has shifted: the best players dropped the 4-4-1-1 and moved to the 4-3-1-2. Why it dominates, the right setup and my variant to climb to Elite. The coach's take.",
      category: "Tactics",
      dateLabel: "October 8, 2026",
      excerpt:
        "I see it on the pitch against the best: the 4-4-1-1 has been abandoned, now everyone plays 4-3-1-2. I explain why it dominates, the setup and my version for Elite.",
      body: `Let me tell you as someone who lives the meta on the pitch, not on the charts: **everything has changed.** Until a few weeks ago the 4-4-1-1 was strong, now at the top level they have **abandoned** it and almost everyone moved to the **4-3-1-2**. If you play tough opponents in Weekend League or the high divisions, you are already noticing it too.

> Note: stats sites lag behind, they capture squads from days earlier. This is a fresh shift, read in games against the best.

## Why the 4-3-1-2 took over

FC 27 is a game of **ball recovery and fast vertical play through the middle**, and the 4-3-1-2 is built exactly for that:

- **Three central midfielders.** They are the key: they give you insane density in midfield for **counter-pressing**. The moment you lose the ball you are already five men swarming back, and on this game whoever counter-presses well wins.
- **The attacking midfielder (Shadow Striker) behind the two forwards.** He attacks the space between the opponent's defense and midfield: when the ball gets there, it is a nightmare to defend.
- **Two strikers who split the center-backs.** They stretch the opposing defense and open the channels for through balls.

The 4-4-1-1, by comparison, left the **center more exposed** and less vertical: with a single reference striker it was easier to read and gave you fewer men to press in midfield. In a meta where you score mostly off ball recovery, the 4-3-1-2 simply makes the difference.

## The setup that is going around (standard)

- **Build-up: Balanced.**
- **Defensive line: Balanced, depth 60.**
- **Strikers: Advanced Forward on Attack focus** (the most used choice), with a **Shadow Striker** as the second forward to attack depth.
- **Midfield:** a box-to-box who makes runs, one for balance, one who builds.

## My variant for Elite

I play the same 4-3-1-2 but with **extreme depth (100)**: that way the game runs the **offside trap automatically**, I keep the defense high and the team compact, and I press very high. It is more aggressive and riskier against long balls, but for my pressing style it is the one dragging me up. I explained this whole mechanism in the [complete guide on how to defend and reach Elite](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite).

## The right players for this formation

- **Fullbacks:** Anchor and fast, to cover when you push up.
- **Two center-backs:** quick, because they have to hold the high line.
- **The three midfielders:** Low Driven and, if possible, Pinged Pass, to go vertical fast.
- **Attacking midfielder:** an agile player with good dribbling who attacks space.

## The coach's take

The right formation sets you up, but the 4-3-1-2 only truly works if you can **counter-press and read the game**: otherwise those three in midfield are useless. If you want me to help you make this formation work with your squad and climb divisions, 👉 **[book your coaching here](/en/coaching)**. You will find everything in **Fabio's Course** too, with meta videos updated every week.

Continue here: [how to defend to reach Elite](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite), [meta formations and tactics](/en/newsletter/fc-27-moduli-tattiche-meta) and [what to do with Destined for Glory Team 2](/en/newsletter/ea-fc-27-destined-for-glory-team-2-cosa-fare-ora).`,
    },
  },
  {
    slug: "fc-27-future-stars-leak-promo-venerdi-cosa-sappiamo",
    title: "FC 27 Future Stars: i leak e cosa sappiamo della promo di venerdì",
    description:
      "FC 27 Future Stars in arrivo venerdì: i leak di FUT Sheriff, come funziona la promo dei giovani talenti, cosa c'è di confermato e cosa no, e come prepararsi. Il parere del coach.",
    category: "News",
    date: "2026-10-06",
    dateLabel: "6 Ottobre 2026",
    readingTime: "5 min",
    badge: "Leak",
    heroImage: "/img/articles/fc-27-future-stars-leak-promo-venerdi-cosa-sappiamo-hero.jpg",
    heroAlt:
      "FC 27 Future Stars: leak della carta Vicky López e promo in arrivo venerdì",
    excerpt:
      "Venerdì tocca ai Future Stars. Ti spiego cosa dicono i leak (FUT Sheriff e altri), come funziona la promo, cosa è confermato e come farti trovare pronto coi crediti.",
    body: `La prossima grande promo di FC 27 è alle porte: i **Future Stars** sono attesi **questo venerdì**. In rete girano già i primi leak, in particolare dal profilo **FUT Sheriff**. Ti metto ordine, da coach: cosa sappiamo davvero, cosa è solo rumor e come prepararti.

> ⚠️ Importante: finché non parla EA, i nomi e le carte che vedi in giro sono **leak, non ufficiali**. Prendili con le pinze. L'elenco vero esce solo al reveal.

## Cos'è la promo Future Stars

È una delle promo più amate dell'anno. Protagonisti i **giovani talenti (under 23)** che non sono mai apparsi in un Future Stars precedente: EA gli dà una carta speciale con **upgrade importanti** di overall, statistiche e spesso ruolo, per rappresentare il loro potenziale futuro. Di solito la promo porta **due squadre** (Team 1 e Team 2), più **SBC, Obiettivi ed Evoluzioni** dedicate, oltre alle carte nei pacchetti.

## Cosa dicono i leak (FUT Sheriff e altri)

I leaker stanno anticipando i possibili protagonisti del Team 1: giovani in forma dei campionati top, con salti di overall notevoli e ruoli potenziati (le classiche carte "da Future Stars" con PlayStyle forti e statistiche gonfiate). Tra i nomi e le grafiche che circolano c'è anche quella di **Vicky López** (Barcellona) come ala.

Ti ripeto il mio avviso da coach: sono **anticipazioni**, non la lista ufficiale. Alcune ci prendono, altre no. Non comprare giocatori sul mercato "perché ho visto il leak": aspetta che EA confermi.

## Cosa è confermato e cosa no

- **Confermato:** i Future Stars sono la promo in arrivo, con la formula dei giovani under 23 e gli upgrade sul potenziale.
- **Da confermare:** la **data esatta** (attesa venerdì, ma EA non l'ha ancora ufficializzata nelle sue note) e soprattutto **la lista dei giocatori**. Tutto ciò che vedi adesso come roster è leak.

## Come prepararti adesso

1. **Tieni i crediti pronti.** È la cosa più importante. Se hai bruciato tutto nelle SBC di Destined for Glory, al reveal non potrai muoverti. A inizio promo la liquidità vale oro.
2. **Non inseguire i leak sul mercato.** I prezzi dei giovani "papabili" si gonfiano sulle voci e poi crollano. Compra solo a carte uscite.
3. **Occhio alle SBC ed Evo del primo giorno.** Spesso i Future Stars migliori per rapporto costo-resa sono quelli da SBC o da Evoluzione, non quelli da pacchetto.
4. **Vendi prima del reveal** le carte che pensi caleranno: all'arrivo di una promo forte il resto del mercato spesso scende.

## Il consiglio del coach

Le promo fanno hype, ma una carta Future Stars non ti fa salire di divisione da sola: contano il modulo, la difesa e il manico. Se vuoi arrivare pronto a sfruttare le nuove carte e finalmente salire, 👉 **[prenota il tuo coaching qui](/coaching)**. Trovi tutto anche ne **Il Corso di Fabio**, con i video meta aggiornati ogni settimana.

Continua qui: [cosa fare con Destined for Glory Team 2](/newsletter/ea-fc-27-destined-for-glory-team-2-cosa-fare-ora), [come si difende per arrivare in Elite](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) e [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Fonti: anticipazioni della community di leaker (tra cui FUT Sheriff) e calendario promo di EA SPORTS FC 27 Ultimate Team. Data e lista giocatori dei Future Stars non sono ancora confermate ufficialmente da EA al momento della pubblicazione.*`,
    en: {
      title: "FC 27 Future Stars: The Leaks and What We Know About Friday's Promo",
      description:
        "FC 27 Future Stars coming Friday: the FUT Sheriff leaks, how the young-talent promo works, what is confirmed and what is not, and how to prepare. The coach's take.",
      category: "News",
      dateLabel: "October 6, 2026",
      excerpt:
        "Friday it is Future Stars. I explain what the leaks say (FUT Sheriff and others), how the promo works, what is confirmed and how to be ready with your coins.",
      body: `FC 27's next big promo is at the door: **Future Stars** is expected **this Friday**. The first leaks are already circulating, especially from the **FUT Sheriff** account. Let me sort it out, from the coach: what we actually know, what is just a rumor, and how to prepare.

> ⚠️ Important: until EA speaks, the names and cards you see around are **leaks, not official**. Take them with a pinch of salt. The real list only drops at the reveal.

## What the Future Stars promo is

It is one of the most loved promos of the year. The stars are the **young talents (under 23)** who have never appeared in a previous Future Stars: EA gives them a special card with **big upgrades** to overall, stats and often role, to represent their future potential. The promo usually brings **two teams** (Team 1 and Team 2), plus dedicated **SBCs, Objectives and Evolutions**, on top of the cards in packs.

## What the leaks say (FUT Sheriff and others)

Leakers are teasing the possible Team 1 names: in-form youngsters from the top leagues, with big overall jumps and upgraded roles (the classic "Future Stars" cards with strong PlayStyles and boosted stats). Among the names and graphics circulating there is also **Vicky López** (Barcelona) as a winger.

My coach's warning again: these are **predictions**, not the official list. Some land, some do not. Do not buy players on the market "because I saw the leak": wait for EA to confirm.

## What is confirmed and what is not

- **Confirmed:** Future Stars is the promo coming up, with the under-23 formula and potential-based upgrades.
- **To be confirmed:** the **exact date** (expected Friday, but EA has not made it official in its notes yet) and above all **the player list**. Everything you see now as a roster is a leak.

## How to prepare now

1. **Keep your coins ready.** This is the most important thing. If you burned everything on the Destined for Glory SBCs, you will not be able to move at the reveal. Early in a promo, liquidity is gold.
2. **Do not chase the leaks on the market.** Prices of the "likely" youngsters inflate on rumors and then crash. Only buy once cards are out.
3. **Watch the day-one SBCs and Evos.** Often the best value Future Stars are the SBC or Evolution ones, not the pack ones.
4. **Sell before the reveal** the cards you think will drop: when a strong promo arrives, the rest of the market often falls.

## The coach's take

Promos create hype, but a Future Stars card does not climb divisions by itself: formation, defending and skill are what matter. If you want to be ready to use the new cards and finally move up, 👉 **[book your coaching here](/en/coaching)**. You will find everything in **Fabio's Course** too, with meta videos updated every week.

Continue here: [what to do with Destined for Glory Team 2](/en/newsletter/ea-fc-27-destined-for-glory-team-2-cosa-fare-ora), [how to defend to reach Elite](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite) and [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Sources: leak community predictions (including FUT Sheriff) and the EA SPORTS FC 27 Ultimate Team promo calendar. The Future Stars date and player list are not yet officially confirmed by EA at the time of publishing.*`,
    },
  },
  {
    slug: "ea-fc-27-destined-for-glory-team-2-cosa-fare-ora",
    title: "EA FC 27: è uscito Destined for Glory Team 2, cosa fare adesso",
    description:
      "EA FC 27: è live il Team 2 di Destined for Glory con le SBC POTM di Raphinha e Olise, più Malen, Frattesi e Renato Veiga. Obiettivi Stagione 1 e cosa fare coi crediti prima del 9 ottobre. Il parere del coach.",
    category: "News",
    date: "2026-10-03",
    dateLabel: "3 Ottobre 2026",
    readingTime: "5 min",
    badge: "News",
    heroImage: "/img/articles/ea-fc-27-destined-for-glory-team-2-cosa-fare-ora-hero.jpg",
    heroAlt:
      "EA FC 27 Destined for Glory Team 2: SBC POTM Olise e Malen, cosa fare prima del 9 ottobre",
    youtubeId: "03KEU5WeMgU",
    excerpt:
      "È arrivato il Team 2 di Destined for Glory con le SBC POTM di Raphinha e Olise, più Malen. Ti dico quali SBC valgono, come gestire i crediti e cosa aspettarti dal 9 ottobre.",
    body: `Il trend del momento su FC 27 è chiaro: è appena uscito il **Team 2 di Destined for Glory** (dal 2 ottobre) e la promo chiude intorno al **9 ottobre**. Ti dico, da coach, cosa fare adesso per non arrivare impreparato.

Qui sopra trovi il **mio video** in cui analizzo proprio queste SBC: guardalo e poi leggi i punti chiave qui sotto.

## Cos'è Destined for Glory

È la promo di lancio di FC 27, costruita sulla community: carte speciali con **upgrade live legati alla forma reale** dei giocatori. Il **Team 2**, uscito il 2 ottobre, aggiunge nuove carte e nuovi contenuti da sbloccare: significa mercato in movimento e nuove occasioni (e nuove trappole).

## Le SBC del momento

Le SBC a tema ancora attive meritano un occhio. Le due più grosse del momento sono due **Player of the Month (POTM)**:

- **Raphinha POTM (89)**, LALIGA, attaccante: velocità altissima (92), tiro e dribbling ottimi, un finalizzatore top per una rosa Barcellona/LALIGA.
- **Michael Olise POTM (91)**, Bundesliga, ala destra: dribbling (92) e passaggio (90) da fuoriclasse, uno dei migliori creatori che puoi prendere via SBC adesso.

E c'è anche la SBC di **Donyell Malen (85)**, attaccante della Roma (Serie A): veloce (87), con buon dribbling (86), ottima se cerchi una punta rapida a prezzo umano e per i link di Serie A.

E le SBC mirate di centrocampo e difesa:

- **Davide Frattesi (84)**, centrocampista box-to-box: veloce, con il **Pinged Pass** meta per i CC e link di Serie A. Ottima anche per la Gallery. Ne ho parlato nel dettaglio [qui](/newsletter/sbc-frattesi-fc-27-conviene-costo-requisiti).
- **Renato Veiga (84)**: difensore versatile, utile se ti serve struttura dietro a poco prezzo.
- **Intro to Player**: la SBC economica che regala **Cristian Espinoza (82)**, una Squad Foundations buona per iniziare.

> ⚠️ Prezzi e requisiti cambiano di ora in ora: controlla sempre la soluzione più economica su Futbin o FUT.GG prima di buttare fodder.

## Cosa fare adesso, prima del 9 ottobre

1. **Chiudi gli obiettivi della Stagione 1** che stai per completare: sono premi garantiti che non tornano.
2. **Fai solo le SBC mirate** che usi davvero (Frattesi se giochi Serie A, Veiga se ti serve dietro). Non completare SBC "perché ci sono".
3. **Non svuotare il club.** Intorno al 9 ottobre è attesa una nuova promo (storicamente tocca ai **Future Stars**, data non ancora confermata da EA). A inizio ciclo la liquidità vale oro: tieni crediti pronti.
4. **Occhio al mercato:** all'uscita del Team 2 e a fine promo i prezzi ballano. Le carte base tendono a scendere quando escono le nuove: buon momento per prendere i meta economici.

## I meta economici da prendere ora

Con la power curve più lenta di quest'anno, non ti serve lo squadrone. Cerca velocità e PlayStyle giusti: ali/punte rapide con Finesse o Rapid, centrocampisti con Low Driven o Pinged Pass, terzini con Mastino. Tante di queste carte costano pochissimo proprio adesso.

## Il consiglio del coach

Le promo riempiono il club, ma i match li vinci col manico. Il modo migliore di sfruttare Destined for Glory è prendere 2-3 carte giuste e lavorare sul tuo gioco, non inseguire ogni SBC. Se vuoi che ti aiuti a rendere con la tua rosa e a salire di divisione, 👉 **[prenota il tuo coaching qui](/coaching)**.

Continua qui: [come si difende per arrivare in Elite](/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite), [le migliori Evoluzioni day one](/newsletter/fc-27-migliori-evoluzioni-day-one) e [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Fonti: calendario promo e contenuti Ultimate Team di EA SPORTS FC 27 (Destined for Glory, Team 2 dal 2 ottobre 2026). La promo successiva (presumibilmente Future Stars, attesa intorno al 9 ottobre) non è ancora confermata ufficialmente da EA.*`,
    en: {
      title: "EA FC 27: Destined for Glory Team 2 Is Out, What to Do Now",
      description:
        "EA FC 27: Destined for Glory Team 2 is live with the POTM SBCs of Raphinha and Olise, plus Malen, Frattesi and Renato Veiga. Season 1 objectives and what to do with your coins before October 9. The coach's take.",
      category: "News",
      dateLabel: "October 3, 2026",
      heroAlt:
        "EA FC 27 Destined for Glory Team 2: Olise and Malen POTM/SBC, what to do before October 9",
      excerpt:
        "Destined for Glory Team 2 just landed with the POTM SBCs of Raphinha and Olise, plus Malen. I tell you which SBCs are worth it, how to manage your coins and what to expect from October 9.",
      body: `The trend of the moment on FC 27 is clear: **Destined for Glory Team 2** just dropped (from October 2) and the promo ends around **October 9**. Here is what to do now, from the coach, so you are not caught off guard.

Above you will find **my video** where I break down these exact SBCs: watch it, then read the key points below.

## What Destined for Glory is

It is FC 27's launch promo, built around the community: special cards with **live upgrades tied to players' real-world form**. **Team 2**, out on October 2, adds new cards and new content to unlock: that means a moving market and fresh opportunities (and fresh traps).

## The SBCs of the moment

The themed SBCs still live are worth a look. The two biggest right now are two **Player of the Month (POTM)** cards:

- **Raphinha POTM (89)**, LALIGA, striker: huge pace (92), great shooting and dribbling, a top finisher for a Barcelona/LALIGA squad.
- **Michael Olise POTM (91)**, Bundesliga, right winger: elite dribbling (92) and passing (90), one of the best creators you can bring in via SBC right now.

There is also the **Donyell Malen (85)** SBC, a Roma striker (Serie A): fast (87), with good dribbling (86), great if you want a quick striker at a fair price and for the Serie A links.

And the targeted midfield/defense SBCs:

- **Davide Frattesi (84)**, box-to-box midfielder: fast, with the meta **Pinged Pass** for CMs and Serie A links. Great for the Gallery too. I covered it in detail [here](/en/newsletter/sbc-frattesi-fc-27-conviene-costo-requisiti).
- **Renato Veiga (84)**: versatile defender, useful if you need structure at the back cheaply.
- **Intro to Player**: the cheap SBC that gives **Cristian Espinoza (82)**, a solid Squad Foundations card to start with.

> ⚠️ Prices and requirements change by the hour: always check the cheapest solution on Futbin or FUT.GG before dumping fodder.

## What to do now, before October 9

1. **Finish the Season 1 objectives** you are close to completing: they are guaranteed rewards that will not come back.
2. **Only do the targeted SBCs** you will actually use (Frattesi if you play Serie A, Veiga if you need defense). Do not complete SBCs "just because".
3. **Do not empty your club.** Around October 9 a new promo is expected (historically it is **Future Stars**, date not yet confirmed by EA). Early in the cycle liquidity is gold: keep coins ready.
4. **Watch the market:** with Team 2's release and the promo ending, prices swing. Base cards tend to drop when new ones arrive: a good moment to grab cheap meta.

## The cheap meta to grab now

With this year's slower power curve, you do not need a super-team. Look for pace and the right PlayStyles: fast wingers/strikers with Finesse or Rapid, midfielders with Low Driven or Pinged Pass, fullbacks with Anchor. Many of these cards are very cheap right now.

## The coach's take

Promos fill the club, but you win matches with skill. The best way to use Destined for Glory is to grab 2-3 right cards and work on your game, not chase every SBC. If you want me to help you perform with your squad and climb divisions, 👉 **[book your coaching here](/en/coaching)**.

Continue here: [how to defend to reach Elite](/en/newsletter/come-si-difende-fc-27-guida-completa-arrivare-elite), [the best day-one Evolutions](/en/newsletter/fc-27-migliori-evoluzioni-day-one) and [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).

---

*Sources: EA SPORTS FC 27 Ultimate Team promo calendar and content (Destined for Glory, Team 2 from October 2, 2026). The following promo (presumably Future Stars, expected around October 9) is not yet officially confirmed by EA.*`,
    },
  },
  {
    slug: "come-si-difende-fc-27-guida-completa-arrivare-elite",
    title: "Come si difende su EA FC 27: la guida completa per arrivare in Elite",
    description:
      "Come si difende su EA FC 27: impostazioni, contrasto, raddoppio, temporeggiamento, switching e la tattica del fuorigioco. La guida completa del coach per arrivare in Elite.",
    category: "Guida",
    date: "2026-09-30",
    dateLabel: "30 Settembre 2026",
    readingTime: "9 min",
    badge: "Guida",
    heroImage: "/img/articles/come-si-difende-fc-27-guida-completa-arrivare-elite-hero.jpg",
    heroAlt:
      "Come si difende su EA FC 27: guida completa del coach Fabio Denuzzo per arrivare in Elite Division",
    excerpt:
      "Impostazioni, contrasto, raddoppio, temporeggiamento, switching e la tattica del fuorigioco. Tutto quello che ti serve per difendere davvero su FC 27 e salire di divisione.",
    body: `Te lo dico subito, senza giri di parole: **su FC 27 non si difende in automatico e non è nemmeno tutto manuale come dicono in giro.** Questo gioco è pieno di CPU, e chi lo capisce e impara a sfruttarla è quello che difende bene e sale di divisione. Ti spiego tutto, con calma, dalle impostazioni fino alla tattica che ti svolta la difesa.

## Le impostazioni giuste

Partiamo dalla base. Queste sono le mie personali, ma sono quelle che secondo me contano davvero:

- **Difesa: avanzata** (tackle e jockey più reattivi).
- **Aggancio giocatore: sì**, così lo switch fa quello che vuoi tu.
- **4 giocatori più vicini alla palla** nelle impostazioni di pressing.
- **Palle alte vaganti: classico / in base al giocatore.**
- **Visuale: io uso Tribuna Stampa 20.** La maggior parte dei pro usa Coop 182, provala. La Coop è ottima per leggere gli inserimenti, ma io mi diverto di più con la Tribuna.

Roba semplice, ma se parti con le impostazioni sbagliate ti complichi la vita da solo.

## Perché ti sembra difficile difendere

Prima di dirti cosa premere, devi capire i "difetti" del gioco. Perché è proprio lì che si nasconde il modo per difendere bene.

- **La CPU non fa il tackle in automatico come gli scorsi anni.** Se l'avversario va dritto e tu non premi nulla, il tuo difensore viene trapassato come un birillo. Da qui la storia del "gioco manuale".
- **Ma il gioco è pieno di CPU lo stesso.** Contrasti e intercetti li fanno un po' tutti, soprattutto ad alti livelli, e li fanno bene anche gli attaccanti. Difende meglio un attaccante che un difensore, sembra assurdo ma è così.
- **Gli attaccanti vanno sempre in fuorigioco** (con attaccante offensivo attaccano la profondità in modo stupido) e **non sanno stoppare la palla.** Gli stop sono macchinosi anche con i fenomeni.
- **La tattica del fuorigioco è devastante.** È l'arma più forte per difendere quest'anno.

Tieni a mente questi quattro punti, perché tutto quello che segue serve a sfruttarli.

## Lo switching: la prima cosa da padroneggiare

Se non selezioni il giocatore giusto, non difendi. Punto.

- **L1** ti dà il giocatore più vicino al portatore di palla.
- **Analogico destro:** parti dal giocatore col triangolino in testa e muovi lo stick nella direzione del giocatore che vuoi. È il metodo preciso, quello dei pro.

Allenati a switchare veloce con l'analogico destro finché non ti viene naturale. È la base di tutto il resto.

## Il raddoppio, usato nel modo giusto

Il raddoppio (**R1**) da solo non toglie la palla, e infatti molti dicono "non funziona". Il punto è come lo usi:

1. Premi **R1**: il giocatore CPU va a chiudere l'avversario.
2. Con un altro giocatore, **tu manualmente** intercetti la linea di passaggio o ti metti da secondo raddoppio.
3. Quando il tuo giocatore CPU è vicino al portatore, **premi L1 per selezionarlo** e fai tu il contrasto o il temporeggiamento.

Così il tuo giocatore non resta mai passivo. Questa è la logica da avere sempre in testa.

## Il contrasto: taglia la strada

Il contrasto non si fa premendo a caso L2, R2 e poi tackle. Ecco cosa conta davvero:

- **Il PlayStyle è più importante della fisicità.** I giocatori con l'icona bianca o Plus del PlayStyle giusto fanno il contrasto molto meglio, anche se piccolini. Difensore enorme senza PlayStyle rende meno di una centrocampista con l'icona giusta.
- **Fallo quando l'avversario corre.** Quando corre, la palla si stacca dal piede e non resta incollata: è il momento perfetto per rubargliela.
- **Taglia la strada.** Immagina dove sta andando, seleziona il giocatore che gli va incontro e corri in diagonale a chiudergli la corsa. Non serve premere L2+R2, devi solo essere sicuro della direzione e anticipare.
- **Usa la logica calcistica.** Un terzino che corre sulla fascia tende a spingere sul lungolinea, non a rientrare a slalom. Quindi tu tagli sul lungolinea. Anticipare è quasi tutto intuito.

## Temporeggiare: fermo, non muoverti

Il temporeggiamento si fa con **L2** e **L2+R2**, e c'è una differenza sostanziale:

- **L2** è più lento, per marcare nello stretto quando il giocatore è vicino.
- **L2+R2** è più veloce, per intercettare le linee e le zone del campo.

L'errore che fanno tutti: temporeggiare muovendosi. **Devi stare fermo nella posizione giusta e far sbattere l'avversario addosso a te.** Sei tu che ti piazzi, è lui che ci deve venire dentro.

## La compattezza e la tattica del fuorigioco (il punto chiave)

Questa è la parte che ti svolta la difesa, ascolta bene.

Il problema numero uno è lo **spazio tra difesa e centrocampo**. Quando si apre quel buco, due attaccanti avversari fraseggiano lì dentro e ti fanno male. La maggior parte dei gol su FC 27 nasce così, sul recupero palla e contropiede (ecco perché tanti usano il **4-2-3-1** di contropiede).

Come chiudi quel buco? Con il **fuorigioco manuale**: doppio tocco freccia su sul d-pad, la difesa sale e accorci la distanza tra i reparti. Spammalo. Così la squadra resta compatta, l'avversario non può servire la punta e resta solo con i lanci lunghi. E siccome la CPU intercetta tanto e gli attaccanti non stoppano, appena provano il lancio te la mangi.

Le mie tattiche personali (con cui sono salito dalla settima alla terza divisione):

- **Modulo 4-3-1-2, profondità estrema (100).** Con la profondità estrema il gioco mi fa il fuorigioco in automatico e mi ritrovo la difesa sempre alta.
- **Terzini tornante**, altissimi, per pressare subito chi corre sulla fascia.
- Gioco per **recuperare palla e ripartire**: quando recuperi, la difesa avversaria si muove male ed è facilissimo fare le imbucate.

Attenzione: è una tattica estrema e aggressiva, adatta a chi sa switchare e coprire i buchi. Molti pro usano una profondità intorno al 60-70 e fanno il fuorigioco a mano. Trova il tuo equilibrio.

## Come costruire la squadra per difendere così

Non ti serve uno squadrone. Ti serve la roba giusta al posto giusto:

- **Terzini:** PlayStyle **Mastino (anchor)** + velocità. Con la difesa avanzata ti aiutano tantissimo.
- **Due difensori centrali:** devono solo essere **veloci**, perché per come si gioca devono correre.
- **Centrocampisti:** **Low Driven** e velocità; se hanno anche il **Pinged Pass / Tiki Taka** meglio ancora. Almeno uno con l'icona del PlayStyle per aggredire.
- **Poco utili quest'anno:** tiro a giro. Utili invece **Trivela** e **Power Shot** per i gol da fuori.

La mia rosa è quasi tutta roba da poche migliaia di crediti: si può fare senza spendere.

## Il consiglio del coach

Difendere su FC 27 è pressing, compattezza e fuorigioco, uniti a switching e contrasti fatti bene. Sembra tanto, ma sono pochi principi che, messi insieme e allenati, ti fanno fare il salto. La differenza tra chi resta in divisione 8-9 e chi arriva in Elite è tutta qui: nel manico, non nell'overall.

Se vuoi che ti segua nello specifico, ti corregga i tuoi errori difensivi guardando le tue partite e ti porti su di livello, 👉 **[prenota il tuo coaching qui](/coaching)**. Sul sito trovi anche **Il Corso di Fabio**, con video meta aggiornati ogni settimana pensati proprio per passare dalle divisioni basse all'Elite.

Continua qui: [i moduli e le tattiche meta](/newsletter/fc-27-moduli-tattiche-meta), [le migliori Evoluzioni day one](/newsletter/fc-27-migliori-evoluzioni-day-one) e [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).`,
    en: {
      title: "How to Defend on EA FC 27: The Complete Guide to Reach Elite",
      description:
        "How to defend on EA FC 27: settings, tackling, second-man press, jockeying, switching and the offside trap. The coach's complete guide to reach Elite Division.",
      category: "Guide",
      dateLabel: "September 30, 2026",
      heroAlt:
        "How to defend on EA FC 27: coach Fabio Denuzzo's complete guide to reach Elite Division",
      excerpt:
        "Settings, tackling, second-man press, jockeying, switching and the offside trap. Everything you need to actually defend on FC 27 and climb divisions.",
      body: `Let me tell you straight, no fluff: **on FC 27 you do not defend automatically, and it is not fully manual like everyone says either.** This game is full of CPU, and whoever understands that and learns to exploit it is the one who defends well and climbs divisions. I will walk you through it all, calmly, from settings to the tactic that transforms your defending.

## The right settings

Let's start from the base. These are my personal ones, but they are the ones that really matter:

- **Defending: advanced** (more reactive tackling and jockeying).
- **Player lock: on**, so switching does what you want.
- **4 closest players to the ball** in the pressing settings.
- **Loose balls: classic / player-based.**
- **Camera: I use Tele Broadcast 20.** Most pros use Co-op 182, try it. Co-op is great for reading runs, but I have more fun on Tele Broadcast.

Simple stuff, but if you start with the wrong settings you make life hard for yourself.

## Why defending feels hard

Before I tell you what to press, you need to understand the game's "flaws". Because that is exactly where the way to defend well is hidden.

- **The CPU does not auto-tackle like past years.** If your opponent runs straight and you press nothing, your defender gets walked through like a cone. Hence the "manual game" narrative.
- **But the game is full of CPU anyway.** Everyone can tackle and intercept, especially at high level, and even attackers do it well. An attacker defends better than a defender, sounds absurd but it is true.
- **Attackers constantly run offside** (on offensive-attacker they attack depth stupidly) and **cannot trap the ball.** Touches are clunky even with the superstars.
- **The offside trap is devastating.** It is the strongest defensive weapon this year.

Keep these four points in mind, because everything below is about exploiting them.

## Switching: the first thing to master

If you do not select the right player, you do not defend. Period.

- **L1** gives you the player nearest to the ball carrier.
- **Right stick:** start from the player with the triangle above him and flick the stick toward the player you want. It is the precise method, the one pros use.

Drill fast right-stick switching until it feels natural. It is the foundation of everything else.

## The second-man press, done right

The second-man press (**R1**) on its own does not win the ball, which is why many say "it does not work". The point is how you use it:

1. Press **R1**: the CPU player goes to close the opponent down.
2. With another player, **you manually** cut the passing lane or set up as a second presser.
3. When your CPU player is close to the carrier, **press L1 to take control of him** and do the tackle or jockey yourself.

That way your player is never passive. This is the logic to always have in your head.

## Tackling: cut off the road

Tackling is not mashing L2, R2 and then tackle. Here is what actually matters:

- **PlayStyle beats physicality.** Players with the white or Plus icon of the right PlayStyle tackle far better, even small ones. A huge defender without the PlayStyle does less than a small midfielder with the right icon.
- **Do it when the opponent is running.** When they run, the ball detaches from the foot and does not stay glued: that is the perfect moment to win it.
- **Cut off the road.** Picture where they are going, select the player heading toward them and run diagonally to close their path. No need to press L2+R2, just be sure of the direction and anticipate.
- **Use football logic.** A fullback running down the wing tends to push down the line, not cut inside dribbling. So you cut the line off. Anticipation is almost all instinct.

## Jockeying: stand still, do not move

Jockeying is done with **L2** and **L2+R2**, and there is a key difference:

- **L2** is slower, for tight marking when the player is close.
- **L2+R2** is faster, to intercept lanes and zones of the pitch.

The mistake everyone makes: jockeying while moving. **You have to stand still in the right position and let the opponent run into you.** You set yourself, he has to come into you.

## Compactness and the offside trap (the key point)

This is the part that transforms your defending, listen carefully.

Problem number one is the **space between defense and midfield**. When that gap opens, two opposing attackers combine inside it and hurt you. Most goals on FC 27 come from exactly this, off ball recovery and counterattack (which is why so many run the counter-attacking **4-2-3-1**).

How do you close that gap? With the **manual offside trap**: double-tap up on the d-pad, the defense pushes up and you shorten the distance between the lines. Spam it. That keeps the team compact, the opponent cannot feed the striker and is left with only long balls. And since the CPU intercepts a lot and attackers cannot trap, the moment they try the long ball you eat it up.

My personal tactics (the ones I used to climb from division 7 to division 3):

- **4-3-1-2 formation, extreme depth (100).** With extreme depth the game runs the offside trap automatically and my defense is always high.
- **Overlapping fullbacks**, very high, to instantly press whoever runs down the wing.
- I play to **win the ball and break**: when you recover, the opposing defense moves badly and through balls become easy.

Careful: it is an extreme, aggressive tactic, suited to those who can switch and cover the gaps. Many pros use a depth around 60-70 and trigger the offside trap by hand. Find your own balance.

## How to build the squad to defend like this

You do not need a super-team. You need the right pieces in the right place:

- **Fullbacks:** **Anchor** PlayStyle + pace. With advanced defending they help you a ton.
- **Two center-backs:** they just need to be **fast**, because the way you play they have to run.
- **Midfielders:** **Low Driven** and pace; even better if they also have **Pinged Pass / Tiki Taka**. At least one with the PlayStyle icon to press.
- **Not very useful this year:** the finesse shot. Useful instead are **Trivela** and **Power Shot** for goals from distance.

My squad is almost all a few thousand coins each: you can do it without spending.

## The coach's take

Defending on FC 27 is pressing, compactness and the offside trap, combined with clean switching and tackling. It sounds like a lot, but it is a handful of principles that, put together and drilled, make you jump a level. The difference between staying in division 8-9 and reaching Elite is all here: in the skill, not the overall.

If you want me to work with you specifically, fix your defensive mistakes by watching your games and take you up a level, 👉 **[book your coaching here](/en/coaching)**. On the site you will also find **Fabio's Course**, with meta videos updated every week, designed exactly to move from the lower divisions to Elite.

Continue here: [meta formations and tactics](/en/newsletter/fc-27-moduli-tattiche-meta), [the best day-one Evolutions](/en/newsletter/fc-27-migliori-evoluzioni-day-one) and [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading).`,
    },
  },
  {
    slug: "sbc-frattesi-fc-27-conviene-costo-requisiti",
    title: "SBC Frattesi FC 27: conviene? Costo, requisiti e stat",
    description:
      "SBC Frattesi FC 27: conviene? Costo ~40k, requisiti, stat e il Pinged Pass meta per i centrocampisti. Ottimo per la Serie A e per la Gallery, col parere del coach.",
    category: "SBC",
    date: "2026-09-29",
    dateLabel: "29 Settembre 2026",
    readingTime: "4 min",
    badge: "SBC",
    heroImage: "/img/articles/sbc-frattesi-fc-27-conviene-costo-requisiti-hero.jpg",
    heroAlt:
      "SBC Davide Frattesi su EA FC 27: costo, requisiti, stat e se conviene farla",
    excerpt:
      "È uscita la SBC di Frattesi: 85 box-to-box, circa 37-40k crediti, nuovo sistema a punteggio. Conviene? Ti dico stat, requisiti e come completarla senza strapagare.",
    body: `Oggi è uscita la **SBC di Davide Frattesi** su FC 27 (promo Destined for Glory). Ti dico costo, requisiti, statistiche e soprattutto **se conviene farla**, da coach.

> ⚠️ Prezzi e requisiti cambiano di ora in ora: controlla la soluzione più economica del momento su Futbin o FUT.GG.

## La carta

**Frattesi, 84, centrocampista box-to-box.** Statistiche molto bilanciate:

- **Velocità 84** (conta parecchio su FC 27)
- Tiro 81, Passaggio 81, **Dribbling 84**
- Difesa 77, Fisico 78

E soprattutto ha il **Pinged Pass** (il passaggio teso, il driven pass): è uno degli stili **più meta per i centrocampisti** su FC 27, perché ti fa arrivare la palla forte e precisa tra le linee. Un CC **veloce**, che passa così e con questi link **italiani / Serie A**, è oro per chi gioca con una rosa di Serie A.

## Costo e requisiti

Costo indicativo: **circa 37-40k crediti**. Con il nuovo sistema **a punteggio**, non serve più la media 85: devi raggiungere un **totale di circa 40.000 punti** con la rosa. Puoi chiuderla con **tante carte basse** o **poche carte alte**, come preferisci.

## Conviene? Il parere del coach

**Sì, soprattutto se giochi la Serie A.** Stat rotonde, velocità e dribbling a 84, fisico decente per aiutare in difesa, e il **Pinged Pass** che è meta per i centrocampisti. Con la **power curve più lenta** di quest'anno, le carte da SBC mirate come questa sono tra le **migliori occasioni early-game**: non ti svolta la vita, ma è utilissima e ti dura settimane. In più è un'ottima carta anche per la **Gallery**: la aggiungi al club e contribuisce ai set italiani, quindi vale doppio.

**NON farla se:** hai già un centrocampista migliore, oppure vuoi tenere i crediti per la prima grande promo in arrivo. A inizio ciclo la liquidità vale oro.

## Come completarla senza strapagare

Col sistema a punteggio, usa il **fodder che hai già** (bronzi, argenti, ori) per arrivare ai punti richiesti, invece di comprare tutto sul mercato. Un SBC solver (Futbin/FUT.GG) ti dà la **soluzione più economica** aggiornata al momento in cui la fai.

## Il consiglio del coach

La carta ti mette in condizione, ma le partite le vinci col **manico**, non con l'overall. Se vuoi che ti aiuti a rendere davvero con la tua squadra e a salire di divisione, 👉 [prenota il tuo coaching qui](/coaching).

Continua qui: [come fare crediti dal day one](/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading), [le migliori Evoluzioni](/newsletter/fc-27-migliori-evoluzioni-day-one) e [i moduli e le tattiche meta](/newsletter/fc-27-moduli-tattiche-meta).`,
    en: {
      title: "FC 27 Frattesi SBC: Is It Worth It? Cost, Requirements and Stats",
      description:
        "FC 27 Frattesi SBC: worth it? Cost ~40k, requirements, stats and the meta Pinged Pass for midfielders. Great for Serie A squads and the Gallery, with the coach's take.",
      category: "SBC",
      dateLabel: "September 29, 2026",
      heroAlt:
        "Davide Frattesi SBC on EA FC 27: cost, requirements, stats and whether it is worth it",
      excerpt:
        "The Frattesi SBC is out: 85 box-to-box, around 37-40k coins, the new points system. Worth it? I give you the stats, requirements and how to complete it without overpaying.",
      body: `The **Davide Frattesi SBC** is out on FC 27 today (Destined for Glory promo). I tell you the cost, requirements, stats and above all **whether it is worth doing**, from the coach.

> ⚠️ Prices and requirements change by the hour: check the cheapest current solution on Futbin or FUT.GG.

## The card

**Frattesi, 84, box-to-box midfielder.** Very balanced stats:

- **84 pace** (matters a lot on FC 27)
- 81 shooting, 81 passing, **84 dribbling**
- 77 defending, 78 physical

And crucially he has the **Pinged Pass** (the driven pass): one of the **most meta PlayStyles for midfielders** on FC 27, because it gets the ball to you fast and precise between the lines. A **fast** CM who passes like that, with these **Italian / Serie A** links, is gold for anyone running a Serie A squad.

## Cost and requirements

Indicative cost: **around 37-40k coins**. With the new **points-based** system, you no longer need an 85 average: you need to reach a **total of about 40,000 points** with the squad. You can complete it with **many low cards** or **a few high ones**, as you prefer.

## Is it worth it? The coach's take

**Yes, especially if you play Serie A.** Rounded stats, pace and dribbling at 84, decent physicality to help in defense, and the **Pinged Pass** that is meta for midfielders. With this year's **slower power curve**, targeted SBC cards like this are among the **best early-game deals**: it will not change your life, but it is very useful and lasts for weeks. Plus it is a great card for the **Gallery**: add it to your club and it contributes to the Italian sets, so it is worth double.

**Do not do it if:** you already have a better midfielder, or you want to keep coins for the first big promo coming up. Early in the cycle liquidity is gold.

## How to complete it without overpaying

With the points system, use the **fodder you already have** (bronzes, silvers, golds) to reach the required points, instead of buying everything on the market. An SBC solver (Futbin/FUT.GG) gives you the **cheapest solution** updated to when you do it.

## The coach's take

The card sets you up, but you win games with **skill**, not overall. If you want me to help you truly perform with your squad and climb divisions, 👉 [book your coaching here](/en/coaching).

More here: [how to make coins from day one](/en/newsletter/fc-27-come-fare-crediti-day-one-mercato-trading), [the best Evolutions](/en/newsletter/fc-27-migliori-evoluzioni-day-one) and [the meta formations and tactics](/en/newsletter/fc-27-moduli-tattiche-meta).`,
    },
  },
  {
    slug: "come-attaccare-segnare-fc-27-guida",
    title: "Come attaccare e segnare su FC 27: la guida offensiva (tasto per tasto)",
    description:
      "Con la difesa più manuale, su EA FC 27 attaccare è più facile ma serve metodo. La guida del coach a come attaccare e segnare: R1, corse, filtranti manuali, tiri e come sfruttare gli spazi.",
    category: "Guida",
    date: "2026-09-22",
    dateLabel: "22 Settembre 2026",
    readingTime: "6 min",
    badge: "COACHING",
    heroImage: "/img/articles/come-attaccare-segnare-fc-27-guida-hero.jpg",
    heroAlt:
      "Come attaccare e segnare su EA FC 27: la guida offensiva tasto per tasto del coach Fabio Denuzzo",
    excerpt:
      "Con la difesa manuale ci sono più spazi: attaccare è più facile, ma serve metodo. Ti spiego come attacco e segno io, tasto per tasto. È il gemello della guida sulla difesa.",
    body: `Con la difesa più manuale, su FC 27 attaccare è **più facile**, perché ci sono più spazi tra i reparti. Ma "più facile" non vuol dire a caso: serve metodo. Ti spiego come attacco e segno io, tasto per tasto. È il gemello della [guida sulla difesa](/newsletter/come-difendere-fc-27-guida-difesa-manuale): insieme ti danno il quadro completo.

> Comandi indicati come PlayStation / Xbox. Il concetto vale su entrambe.

## Il principio: sfrutta gli spazi

Con la difesa manuale, chi non controlli non copre da solo: si aprono spazi tra difesa e centrocampo avversari. Chi ha **velocità** e sa muovere i giocatori senza palla punisce. L'attacco parte da lì, non dal singolo tasto.

## 1. L'R1 (vieni incontro): fondamentale

Tieni **R1/RB** e il giocatore **ti viene incontro** invece di scappare in avanti (dove finisce in fuorigioco o si fa rubare palla allo switch). È da anni il tasto più importante per far girare palla e non perderla: usalo sempre in costruzione.

## 2. Le corse: dai-e-vai e trigger runs

- **Dai-e-vai (L1 + passaggio):** chi ti dà la palla parte forte. Perfetto per l'uno-due e per attaccare lo spazio velocemente.
- **Corse curve / trigger runs (L1+R1 guardando un giocatore):** parte una corsa curva intelligente che attacca lo spazio. Ottima scorciatoia per chi non padroneggia gli inserimenti manuali.
- **Inserimenti direzionali (L1 mirato):** mandi in profondità l'uomo che vuoi tu. Nota: quest'anno le corse con L1 **si fermano** (niente più maratone infinite), quindi conta il tempismo.

## 3. I filtranti (più manuali quest'anno)

- **Filtrante rasoterra (triangolo/Y):** serve precisione, se carichi troppo va fuori. Non è più "indirizza e parte da solo".
- **Filtrante full manual (R1+triangolo):** il più preciso a distanza, il vero manuale.
- **Filtrante alto / lob (doppio triangolo, il doppio X è stato tolto):** fortissimo quest'anno, apre il campo su un taglio dalla parte opposta. Usalo, ma non spammarlo.

## 4. I tiri

- **Driven / rasoterra:** il più affidabile, il tuo tiro di default.
- **Tiro a giro / finesse:** quest'anno **incostante**, non fidarti ciecamente.
- **Powershot (L1+R1 + tiro):** molto buono, anche senza il PlayStyle dedicato. Ma serve **tempo e spazio**, non da sotto pressione.
- **Dentro l'area, sangue freddo:** i portieri sono deboli e gran parte dei gol arriva da lì. Non strafare, scegli l'angolo.

## 5. Muovi la palla, non correre a testa bassa

Con più spazi premia chi ha **pazienza e vede la giocata**, non chi corre a caso. Gli attaccanti tengono meglio la posizione: aspetta il momento e gioca il filtrante giusto. E ricorda: la **velocità comanda**, gli explosive e i rapid puniscono lo spazio.

## 6. Cross e calci piazzati

- **Cross più manuali ma con potenziale:** i colpi di testa sono un po' più precisi. Dopo anni di "non si crossa", quest'anno si può, soprattutto a livelli medi.
- Sui **calci da fermo** puoi selezionare il ricevitore: piccola cosa, ma utile.

## Il consiglio del coach

Attaccare bene è **tempismo e lettura**, non spam di corse e tiri. Se difendi con metodo e attacchi con criterio, domini le partite invece di subirle. **Vuoi che guardi le tue azioni offensive e ti corregga partita per partita?** È quello che facciamo nel coaching 1 a 1: 👉 [prenota il tuo coaching qui](/coaching).

Continua qui: [come difendere su FC 27](/newsletter/come-difendere-fc-27-guida-difesa-manuale), [i moduli e le tattiche meta](/newsletter/fc-27-moduli-tattiche-meta) e [come cambia il gameplay dalla beta](/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    en: {
      title: "How to Attack and Score on FC 27: The Attacking Guide (Button by Button)",
      description:
        "With more manual defending, attacking on EA FC 27 is easier but needs a method. The coach's guide to attacking and scoring: R1, runs, manual through balls, shooting and using space.",
      category: "Guide",
      dateLabel: "September 22, 2026",
      heroAlt:
        "How to attack and score on EA FC 27: coach Fabio Denuzzo's button-by-button attacking guide",
      excerpt:
        "With manual defending there is more space: attacking is easier, but it needs a method. I show you how I attack and score, button by button. It is the twin of the defending guide.",
      body: `With more manual defending, attacking on FC 27 is **easier**, because there is more space between the lines. But "easier" does not mean random: it needs a method. I show you how I attack and score, button by button. It is the twin of the [defending guide](/en/newsletter/come-difendere-fc-27-guida-difesa-manuale): together they give you the full picture.

> Controls shown as PlayStation / Xbox. The concept holds on both.

## The principle: exploit the space

With manual defending, the players you do not control do not cover on their own: space opens between the opponent's defense and midfield. Whoever has **pace** and can move players off the ball punishes. Attacking starts there, not from a single button.

## 1. R1 (come to the ball): essential

Hold **R1/RB** and the player **comes toward you** instead of running away (where he ends up offside or loses the ball on a switch). For years it has been the most important button to move the ball and not lose it: always use it in build-up.

## 2. The runs: give-and-go and trigger runs

- **Give-and-go (L1 + pass):** the player who gives you the ball bursts forward. Perfect for a one-two and to attack space fast.
- **Curved runs / trigger runs (L1+R1 while looking at a player):** a smart curved run that attacks the space starts. A great shortcut for those who do not master manual runs.
- **Directional runs (targeted L1):** you send the man you want in behind. Note: this year L1 runs **stop** (no more endless marathons), so timing matters.

## 3. Through balls (more manual this year)

- **Ground through ball (triangle/Y):** it needs precision, overpower it and it goes out. It is no longer "point and it goes".
- **Full manual through ball (R1+triangle):** the most precise over distance, the real manual one.
- **Lofted / lob through ball (double triangle, double X was removed):** very strong this year, it opens the pitch to a run on the far side. Use it, but do not spam it.

## 4. Shooting

- **Driven / low shot:** the most reliable, your default shot.
- **Finesse shot:** **inconsistent** this year, do not trust it blindly.
- **Powershot (L1+R1 + shoot):** very good, even without the dedicated PlayStyle. But it needs **time and space**, not under pressure.
- **In the box, stay calm:** keepers are weak and most goals come from there. Do not overdo it, pick your corner.

## 5. Move the ball, do not run head down

With more space it rewards those with **patience and vision**, not those who run at random. Attackers hold position better: wait for the moment and play the right through ball. And remember: **pace rules**, explosive and rapid players punish space.

## 6. Crosses and set pieces

- **More manual crosses but with potential:** headers are a bit more precise. After years of "do not cross", this year you can, especially at mid levels.
- On **set pieces** you can select the receiver: a small thing, but useful.

## The coach's take

Attacking well is **timing and reading**, not spamming runs and shots. If you defend with a method and attack with judgment, you dominate games instead of suffering them. **Want me to watch your attacking plays and correct you game by game?** That is what we do in 1-to-1 coaching: 👉 [book your coaching here](/en/coaching).

More here: [how to defend on FC 27](/en/newsletter/come-difendere-fc-27-guida-difesa-manuale), [the meta formations and tactics](/en/newsletter/fc-27-moduli-tattiche-meta) and [how the gameplay changes from the beta](/en/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    },
  },
  {
    slug: "come-difendere-fc-27-guida-difesa-manuale",
    title: "Come difendere su FC 27: la guida alla difesa manuale (tasto per tasto)",
    description:
      "La difesa è la skill che decide EA FC 27: l'AI non ruba più palla per te. La guida del coach alla difesa manuale, tasto per tasto: switch, jockey, tackle, secondo uomo, coprire gli spazi e il fuorigioco.",
    category: "Guida",
    date: "2026-09-22",
    dateLabel: "22 Settembre 2026",
    readingTime: "7 min",
    badge: "COACHING",
    heroImage: "/img/articles/come-difendere-fc-27-guida-difesa-manuale-hero.jpg",
    heroAlt:
      "Come difendere su EA FC 27: la guida alla difesa manuale tasto per tasto del coach Fabio Denuzzo",
    excerpt:
      "Su FC 27 l'AI non difende più per te: si difende a mano, ed è la skill che decide le partite. Ti spiego esattamente come difendo io, tasto per tasto. Impara questo e salti divisioni.",
    body: `La difesa è **LA skill** che decide FC 27 quest'anno: EA ha tolto l'auto-tackle dell'AI, i tuoi compagni non ti rubano più palla, coprono e basta. Si difende **a mano**. Ti spiego esattamente come difendo io, tasto per tasto. Se impari questo, salti divisioni: è la cosa su cui c'è più margine di crescita in assoluto.

> Comandi indicati come PlayStation / Xbox. Il concetto vale su entrambe.

## Il loop della difesa manuale (la base)

Il ciclo è sempre questo, ripetilo a ogni azione:

**switcha presto → copri lo spazio pericoloso → jockey sull'attaccante → tackle solo quando la palla è scoperta.**

## 1. Switcha, switcha, switcha (la chiave dell'anno)

Il difensore che **non** controlli ha meno raggio d'azione: devi prendere tu l'uomo giusto.

- Combina **L1/LB** (passa al giocatore più vicino) con la **levetta destra** (switch mirato su un uomo preciso).
- Switcha **prima del contatto**, non dopo che ti ha già superato.
- Cambia spesso, non tenere lo stesso giocatore troppo a lungo.

## 2. Jockey e speed jockey (L2 / L2+R2)

- **Jockey (L2/LT):** stai quadrato davanti all'attaccante. Quest'anno il jockey è più veloce e ti dà alto controllo del difensore.
- **Speed jockey (L2+R2 / LT+RT):** jockey più rapido per recuperare o chiudere lo spazio. Su campo aperto: prima sprinti, poi jockey, poi speed jockey per chiudere.
- Aggiungi lo **sprint analogico** (premi la levetta sinistra) per controllo difensivo extra.

## 3. NON lanciarti (la pazienza vince)

Nell'1v1 la pazienza batte l'aggressività: stai **goal-side**, jockey, riduci lo spazio e aspetta l'errore.

- Usa il **cerchio/B** (contrasto in scivolata dal basso) **il meno possibile**.
- Se ti lanci e sbagli, sei fuori posizione: corri indietro e recupera.
- Spesso la palla la vinci solo **standoci addosso** col jockey, senza premere nulla.

## 4. Il tackle giusto

- **Stand tackle:** quest'anno ha più raggio. Se leggi bene ed entri nella linea di passaggio o dribbling, copri più campo e pulisci la palla.
- **Slide tackle (scivolata):** quest'anno è molto buono, ha "extra reach". Usalo quando devi allungarti per arrivare sulla palla.
- Attacca il portatore **solo** quando la palla è scoperta o dopo un suo brutto stop.

## 5. Il secondo uomo (R1) e il doppiaggio

- **R1/RB (secondo uomo in pressing):** non fa il tackle, ma **intimidisce** e stressa chi ha palla, mentre col tuo difensore copri lo spazio. Usalo per dare fastidio, non per rubare.
- **Doppia** sull'uomo pericoloso e alterna i due con lo switch veloce.

## 6. Copri spazi e linee di passaggio (a mano)

Non essere passivo, ma non lanciarti: **copri manualmente** lo spazio pericoloso e le **linee di passaggio**, soprattutto quelle centrali.

Scansiona il campo, individua la **corsa pericolosa** e switcha **prima** che parta il filtrante: reagire prima è molto più facile che recuperare dopo che la palla è già arrivata.

## 7. Il fuorigioco (freccia su, su)

**D-pad su due volte** = trappola del fuorigioco, poi copri lo spazio a mano. Con la difesa alta scatta anche da sola, ma imparare a chiamarlo al momento giusto ti fa punire i filtranti.

## 8. Il mastino / Bruiser (X) con giudizio

La spallata (**X/A**) funziona **spalla a spalla**, ma non spammarla come l'anno scorso: perdi l'equilibrio e regali spazio. Usala nel momento giusto, non a raffica.

## Difendi con TUTTA la squadra

- **Traccia indietro** con i centrocampisti e il trequartista, non solo con i difensori.
- **Non tirare mai fuori i centrali** a caso: restano in posizione.
- Compatto, stretto, aiutati con i terzini.

## Il consiglio del coach

FC 27 è un gioco da matti: non staccare mai la testa, un vantaggio di +4 può diventare 6-5 in un attimo. La difesa **non è un tasto**, è **lettura, posizione e switch**. Allena questo e sali di livello davvero.

**Vuoi imparare a difendere sul serio, con me che ti correggo partita per partita?** È esattamente quello che facciamo nel coaching 1 a 1: 👉 [prenota il tuo coaching qui](/coaching) e saltiamo insieme il muro della difesa manuale.

Continua qui: [i moduli e le tattiche meta](/newsletter/fc-27-moduli-tattiche-meta), [come cambia il gameplay dalla beta](/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi) e [cosa fare al day one](/newsletter/fc-27-day-one-cosa-fare-guida-partenza).`,
    en: {
      title: "How to Defend on FC 27: The Manual Defending Guide (Button by Button)",
      description:
        "Defending is the skill that decides EA FC 27: the AI no longer wins the ball for you. The coach's manual defending guide, button by button: switching, jockey, tackling, second man, covering space and the offside trap.",
      category: "Guide",
      dateLabel: "September 22, 2026",
      heroAlt:
        "How to defend on EA FC 27: coach Fabio Denuzzo's button-by-button manual defending guide",
      excerpt:
        "On FC 27 the AI no longer defends for you: it is manual, and it is the skill that decides games. I show you exactly how I defend, button by button. Learn this and you climb divisions.",
      body: `Defending is **THE skill** that decides FC 27 this year: EA removed the AI auto-tackle, your teammates no longer win the ball for you, they just cover. It is **manual**. I show you exactly how I defend, button by button. Learn this and you climb divisions: it is where there is the most room to grow, full stop.

> Controls shown as PlayStation / Xbox. The concept holds on both.

## The manual defending loop (the base)

The cycle is always this, repeat it every play:

**switch early → cover the dangerous space → jockey the attacker → tackle only when the ball is exposed.**

## 1. Switch, switch, switch (this year's key)

The defender you are **not** controlling has less reach: you have to grab the right man yourself.

- Combine **L1/LB** (switch to the closest player) with the **right stick** (targeted switch to a specific man).
- Switch **before contact**, not after he has already gone past you.
- Change often, do not hold the same player too long.

## 2. Jockey and speed jockey (L2 / L2+R2)

- **Jockey (L2/LT):** stay square in front of the attacker. This year jockey is faster and gives you high control of the defender.
- **Speed jockey (L2+R2 / LT+RT):** faster jockey to recover or close space. In open space: sprint first, then jockey, then speed jockey to close.
- Add **analog sprint** (press the left stick) for extra defensive control.

## 3. Do NOT lunge (patience wins)

In a 1v1 patience beats aggression: stay **goal-side**, jockey, reduce the space and wait for the mistake.

- Use **circle/B** (the sliding tackle from standing) **as little as possible**.
- If you lunge and miss, you are out of position: run back and recover.
- Often you win the ball just by **staying on him** with jockey, without pressing anything.

## 4. The right tackle

- **Stand tackle:** it has more range this year. Read well and step into the passing or dribbling lane, and you cover more ground and win it cleanly.
- **Slide tackle:** it is very good this year, with "extra reach". Use it when you need to stretch to reach the ball.
- Attack the ball carrier **only** when the ball is exposed or after a bad touch.

## 5. The second man (R1) and doubling up

- **R1/RB (second man press):** it does not tackle, but it **intimidates** and stresses the ball carrier, while you cover the space with your defender. Use it to pressure, not to steal.
- **Double up** on the dangerous man and alternate the two with fast switching.

## 6. Cover space and passing lanes (manually)

Do not be passive, but do not lunge: **manually cover** the dangerous space and the **passing lanes**, especially the central ones.

Scan the pitch, spot the **dangerous run** and switch **before** the through ball is played: reacting first is far easier than recovering after the ball has arrived.

## 7. The offside trap (D-pad up, up)

**D-pad up twice** = offside trap, then cover the space by hand. With a high line it also triggers on its own, but learning to call it at the right time lets you punish through balls.

## 8. The jockey shoulder / Bruiser (X) with judgment

The shoulder charge (**X/A**) works **shoulder to shoulder**, but do not spam it like last year: you lose your footing and give away space. Use it at the right moment, not on repeat.

## Defend with the WHOLE team

- **Track back** with the midfielders and the CAM, not just the defenders.
- **Never pull the centre-backs out** at random: keep them in position.
- Compact, narrow, help with the full-backs.

## The coach's take

FC 27 is a mad man's game: never switch off, a +4 lead can become 6-5 in a flash. Defending **is not a button**, it is **reading, positioning and switching**. Train this and you really level up.

**Want to learn to defend for real, with me correcting you game by game?** That is exactly what we do in 1-to-1 coaching: 👉 [book your coaching here](/en/coaching) and let's break through the manual defending wall together.

More here: [the meta formations and tactics](/en/newsletter/fc-27-moduli-tattiche-meta), [how the gameplay changes from the beta](/en/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi) and [what to do at day one](/en/newsletter/fc-27-day-one-cosa-fare-guida-partenza).`,
    },
  },
  {
    slug: "fc-27-moduli-tattiche-meta",
    title: "Moduli e tattiche meta di FC 27: le formazioni migliori (con impostazioni)",
    description:
      "I moduli meta di EA FC 27 con le impostazioni concrete: ruoli, stile di costruzione e linea difensiva. Il 4-2-1-3, il 4-4-1-1 e le alternative, spiegati dal coach, più i principi che valgono su ogni modulo.",
    category: "Guida",
    date: "2026-09-22",
    dateLabel: "22 Settembre 2026",
    readingTime: "6 min",
    badge: "TATTICHE",
    heroImage: "/img/articles/fc-27-moduli-tattiche-meta-hero.jpg",
    heroAlt:
      "I moduli e le tattiche meta di EA FC 27: le formazioni migliori con ruoli e impostazioni",
    excerpt:
      "Ora che si gioca, il modulo giusto fa la differenza. I moduli meta di FC 27 con impostazioni concrete (ruoli, costruzione, linea difensiva) e il parere del coach su quale scegliere.",
    body: `Ora che si gioca davvero, il **modulo giusto** fa la differenza. Ti do i moduli meta del lancio con **impostazioni concrete** (ruoli, stile di costruzione, linea difensiva) e ci metto il parere da coach su quale scegliere e come giocarlo. Ricorda una cosa sopra tutte: su FC 27 la **difesa è manuale**, quindi il modulo serve a darti equilibrio, non a difendere al posto tuo.

> ⚠️ Il meta si assesta nelle prime settimane e ognuno ha il suo stile. Queste sono le impostazioni più usate al lancio, da usare come base e poi adattare a te.

## Il modulo meta: 4-2-1-3

Il più equilibrato al lancio, il migliore per iniziare.

- **Costruzione:** Contropiede. **Linea difensiva:** 55.
- **Ruoli:** portiere Portiere/Difesa; terzini Terzino/Difesa; centrali Difensore/Difesa; un mediano **Box Crasher/Bilanciato**, l'altro **Holding/Difesa**; ali **Attaccante interno/Attacco**; trequartista **Seconda punta (Shadow Striker)/Attacco**; punta **Attaccante avanzato/Attacco**.

Perché funziona: avere le **ali** invece dei centrocampisti tiene gli attaccanti più vicini, quindi combinazioni migliori tra punta ed esterni. Il Box Crasher ti dà la spinta, l'Holding resta a coprire.

**Parere del coach:** è il modulo più completo per partire. L'Holding è la tua rete di sicurezza con la difesa manuale, non toglierlo.

## L'alternativa solida: 4-4-1-1

- **Costruzione:** Contropiede. **Linea:** 45.
- Due centrali di centrocampo, esterni come **Attaccanti interni** (Bilanciato), un **Holding** più un **Box-to-Box**.

**Parere del coach:** più equilibrato e coperto del 4-2-1-3, ottimo se prendi troppi gol. La linea più bassa (45) ti protegge dietro.

## Per chi ama il palleggio: 4-1-2-1-2 stretto

- **Costruzione:** Passaggi corti. **Linea:** 40.
- Un **Holding** più due **Box-to-Box**, due punte. Palleggio centrale, tutti che si smarcano.

**Parere del coach:** di controllo e divertente, ma è stretto: se non giri palla veloce ti chiudono gli spazi. Per chi ha pazienza e sa costruire.

## Aggressivo: 4-3-3 (4)

- **Costruzione:** Contropiede. **Linea:** 60.
- Cinque in attacco: ali Attaccanti interni, trequartista Seconda punta, più Box-to-Box e Holding per un minimo di equilibrio.

**Parere del coach:** tanta pressione ma ti scopri parecchio. Prendilo solo se sai difendere di posizione, altrimenti prendi imbarcate.

## I principi che valgono su OGNI modulo

- **La difesa è manuale:** nessun modulo difende al posto tuo. Tieni l'Holding come áncora, difendi di posizione e impara a **switchare**.
- **La linea difensiva:** più è alta, più spazio dai dietro (occhio agli attaccanti explosive). 55 è un buon compromesso.
- **Non cambiare modulo ogni partita:** imparane **uno** bene, conta più del modulo perfetto.
- **La velocità comanda:** ali e punta explosive o rapid rendono di più.

## Il consiglio del coach

Se parti ora, vai di **4-2-1-3**: equilibrio e combinazioni. Se prendi troppi gol, passa al **4-4-1-1** e abbassa la linea. Ma il punto vero è questo: nessun modulo ti salva se non difendi a mano e non leggi la partita. È esattamente lì che lavoro nel coaching.

Continua qui: [come cambia il gameplay dalla beta](/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi), [cosa fare al day one](/newsletter/fc-27-day-one-cosa-fare-guida-partenza) e [la miglior squadra Serie A](/newsletter/migliore-squadra-serie-a-fc-27).`,
    en: {
      title: "EA FC 27 Meta Formations and Tactics: The Best Setups (With Settings)",
      description:
        "EA FC 27's meta formations with concrete settings: roles, build-up style and defensive line. The 4-2-1-3, the 4-4-1-1 and the alternatives, explained by the coach, plus the principles that hold on any formation.",
      category: "Guide",
      dateLabel: "September 22, 2026",
      heroAlt:
        "EA FC 27 meta formations and tactics: the best setups with roles and settings",
      excerpt:
        "Now that we are playing, the right formation matters. FC 27's meta formations with concrete settings (roles, build-up, defensive line) and the coach's take on which to pick.",
      body: `Now that we are actually playing, the **right formation** makes a difference. Here are the launch meta formations with **concrete settings** (roles, build-up style, defensive line) plus the coach's take on which to pick and how to play it. Remember one thing above all: on FC 27 **defending is manual**, so the formation gives you balance, it does not defend for you.

> ⚠️ The meta settles over the first weeks and everyone has their own style. These are the most used launch settings, use them as a base and then adapt them to you.

## The meta formation: 4-2-1-3

The most balanced at launch, the best to start with.

- **Build-up:** Counter. **Defensive line:** 55.
- **Roles:** goalkeeper Goalkeeper/Defend; full-backs Fullback/Defend; centre-backs Defender/Defend; one midfielder **Box Crasher/Balanced**, the other **Holding/Defend**; wingers **Inside Forward/Attack**; the CAM **Shadow Striker/Attack**; striker **Advanced Forward/Attack**.

Why it works: having **wingers** instead of midfielders keeps your attackers closer together, so better link-up between striker and wide men. The Box Crasher gives you the push, the Holding stays to cover.

**The coach's take:** the most complete formation to start. The Holding is your safety net with manual defending, do not remove it.

## The solid alternative: 4-4-1-1

- **Build-up:** Counter. **Line:** 45.
- Two center mids, the wide men as **Inside Forwards** (Balanced), one **Holding** plus one **Box-to-Box**.

**The coach's take:** more balanced and covered than the 4-2-1-3, great if you concede too much. The lower line (45) protects you at the back.

## For possession lovers: 4-1-2-1-2 (narrow)

- **Build-up:** Short Passing. **Line:** 40.
- One **Holding** plus two **Box-to-Box**, two strikers. Central possession, everyone making themselves available.

**The coach's take:** controlled and fun, but it is narrow: if you do not move the ball fast they close the spaces. For those with patience who can build.

## Aggressive: 4-3-3 (4)

- **Build-up:** Counter. **Line:** 60.
- Five attackers: Inside Forward wingers, a Shadow Striker CAM, plus a Box-to-Box and a Holding for a bit of balance.

**The coach's take:** lots of pressure but you expose yourself a lot. Take it only if you can defend positionally, otherwise you ship goals.

## The principles that hold on EVERY formation

- **Defending is manual:** no formation defends for you. Keep the Holding as an anchor, defend positionally and learn to **switch**.
- **The defensive line:** the higher it is, the more space you give at the back (watch explosive attackers). 55 is a good compromise.
- **Do not change formation every match:** learn **one** well, it matters more than the perfect formation.
- **Pace rules:** explosive or rapid wingers and striker perform better.

## The coach's take

If you are starting now, go 4-2-1-3: balance and link-up. If you concede too much, switch to 4-4-1-1 and drop the line. But the real point is this: no formation saves you if you do not defend by hand and read the game. That is exactly what I work on in coaching.

More here: [how the gameplay changes from the beta](/en/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi), [what to do at day one](/en/newsletter/fc-27-day-one-cosa-fare-guida-partenza) and [the best Serie A squad](/en/newsletter/migliore-squadra-serie-a-fc-27).`,
    },
  },
  {
    slug: "fc-27-come-fare-crediti-day-one-mercato-trading",
    title: "FC 27, come fare crediti dal day one: mercato, SBC e trading",
    description:
      "I primi giorni di EA FC 27 sono i più caldi del mercato: cosa tenere, il rischio dei pacchetti dello store, le SBC iniziali che valgono e due metodi concreti per fare crediti (bidding e chemistry style).",
    category: "Mercato",
    date: "2026-09-18",
    dateLabel: "18 Settembre 2026",
    readingTime: "6 min",
    badge: "MERCATO",
    heroImage: "/img/articles/fc-27-come-fare-crediti-day-one-mercato-trading-hero.jpg",
    heroAlt:
      "Come fare crediti dal day one su EA FC 27: mercato, SBC iniziali e trading (bidding e chemistry style)",
    excerpt:
      "I primi giorni di FC 27 sono i più caldi del mercato dell'anno. Cosa tenere, cosa evitare, le SBC iniziali che valgono e due metodi concreti per fare crediti senza solo speculare.",
    body: `I primi giorni di FC 27 sono i più caldi del mercato di tutto l'anno: alcune carte hanno già raddoppiato di prezzo. Ti spiego cosa sta succedendo, cosa tenere, cosa evitare e due metodi concreti per fare crediti senza limitarti a sperare che salgano. Riprendo l'analisi di **Nate (The FUT Accountant)** e ci metto il mio parere da chi ci lavora.

> ⚠️ Prezzi, SBC e contenuti cambiano di ora in ora: quelli qui sotto sono esempi del momento, il valore è nel metodo, non nel singolo numero.

## Il mercato è esploso (e perché)

Due ondate di domanda: prima gli accessi anticipati (Nuova Zelanda, Xbox), poi soprattutto l'**Europa** che si collega. Migliaia di utenti col gioco in mano, crediti dagli FC Points, pacchetti aperti, e la domanda di carte usabili che cresce più in fretta dell'offerta. Risultato: prezzi su. Esempi visti: **Messi** da circa 30k a 63k fino a sfiorare i 100k; il **TOTW Raya** da circa 100k a quasi 300k.

Salirà ancora? Le impennate più violente forse sono già passate, ma il weekend (Rivals, premi, crediti) continua a sostenere la domanda.

## Cosa TENERE (hold)

Carte **forti, rare, ad alto rating** e soprattutto le **extinct** (comprate all'istante al prezzo massimo, tipo Barcola e Tchouaméni): possono salire ancora quando EA aggiorna i price range. Non svenderle al limite attuale.

## Il vero rischio: i pacchetti dello store

L'anno scorso i pacchetti da 100k fecero crollare il mercato. EA ha detto nelle Pitch Notes di volerne pubblicare **meno e più controllati**. Probabili pacchetti piccoli (15-25k), improbabile il ritorno immediato del 100k. Chi rischia di più? Le **carte economiche**, perché si trovano più spesso e sentono di più un aumento dell'offerta.

## Le SBC e gli obiettivi iniziali che valgono

- **Marquee Matchups** (ogni giovedì): a inizio ciclo valgono **molto più del solito**, perché i pacchetti sono scambiabili e quasi tutte le carte valgono ancora crediti. Occhio ai requisiti di nazionalità o lega: gli scozzesi, per dire, sono schizzati verso i 1.500 crediti. Controlla il club: vendi sull'aumento o tieni una carta per la SBC.
- **Obiettivi e Gallery:** le carte da obiettivo e SBC contano per la Gallery, quindi **aggiorna set e grade** per sbloccare i reward (a livello 5 un holographic, a livello 10 un Base Hero holo).
- **Daily login:** entra ogni giorno, sono ricompense gratis (pacchetti, SP per la progressione).
- **Cosa aspettarsi venerdì:** la prima **Player SBC** (una Ones to Watch, stimata sui 10-20k), forse la prima **Evoluzione**, i TOTW. Occhio se EA userà già il nuovo sistema SBC semplificato.

## Come fare crediti: 2 metodi concreti

**1. Bidding + flipping.** Compri all'asta sotto il Buy Now e rivendi subito. Esempio: De Gea si vende sui 1.200-1.300, lo vinci all'asta a 650-750 → 400-600 di margine. Il singolo profitto è piccolo, ma è un gioco di **volume**: 300 crediti ripetuti cento volte fanno tanto. A inizio anno moltissime aste passano inosservate perché tutti usano il Compra Subito. Funziona anche sulle carte costose (un Wirtz da 30k vinto sotto prezzo). Ricorda la **tassa del 5%** in vendita.

**2. Chemistry Style trading.** Compri carte popolari con lo **stile intesa già applicato** (Hunter, Shadow, Anchor) e le rivendi più care della versione base. Esempio: Tomori base circa 3k, con Shadow circa 5.500: trovarlo con Shadow a circa 4k è già un buon trade. Marmoush con Hunter uguale. La gente lo rimette in vendita dimenticando che lo stile aggiunge valore: lì fai il margine.

## Il consiglio del coach

Nei primi giorni la **liquidità vale più di qualsiasi carta**: chi ha crediti quando esce la prima SBC o promo compra bene, chi ha svuotato il club resta a guardare. Non innamorarti dei rialzi, non svenderti le carte forti, e fai crediti col **metodo** (bidding e chemistry style), non solo sperando che il mercato salga. È più noioso che vedere una carta raddoppiare di notte, ma è il modo più affidabile di costruire capitale.

Continua qui: [la starter squad senza bruciare crediti](/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti), [la watchlist day one](/newsletter/fc-27-watchlist-day-one-carte-da-tenere-docchio) e [tutte le novità di Ultimate Team](/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve).`,
    en: {
      title: "FC 27, How to Make Coins From Day One: Market, SBCs and Trading",
      description:
        "The first days of EA FC 27 are the hottest for the market: what to hold, the store-pack risk, the early SBCs worth doing and two concrete methods to make coins (bidding and chemistry style).",
      category: "Market",
      dateLabel: "September 18, 2026",
      heroAlt:
        "How to make coins from day one on EA FC 27: market, early SBCs and trading (bidding and chemistry style)",
      excerpt:
        "The first days of FC 27 are the hottest market of the year. What to hold, what to avoid, the early SBCs worth doing and two concrete methods to make coins without just speculating.",
      body: `The first days of FC 27 are the hottest market of the whole year: some cards have already doubled in price. Let me explain what is happening, what to hold, what to avoid and two concrete methods to make coins without just hoping they go up. I build on the analysis of **Nate (The FUT Accountant)** and add my take as someone who works with this.

> ⚠️ Prices, SBCs and content change by the hour: the ones below are examples of the moment, the value is in the method, not the single number.

## The market exploded (and why)

Two waves of demand: first the early access users (New Zealand, Xbox), then above all **Europe** logging in. Thousands of users with the game, coins from FC Points, packs opened, and demand for usable cards rising faster than supply. Result: prices up. Examples seen: **Messi** from around 30k to 63k up to nearly 100k; the **TOTW Raya** from around 100k to almost 300k.

Will it keep rising? The most violent spikes may already be behind us, but the weekend (Rivals, rewards, coins) keeps sustaining demand.

## What to HOLD

Cards that are **strong, rare, high-rated** and above all **extinct** (bought instantly at the max price, like Barcola and Tchouaméni): they can rise more when EA updates the price ranges. Do not sell them at the current cap.

## The real risk: the store packs

Last year the 100k packs crashed the market. EA said in the Pitch Notes it wants to release **fewer and more controlled** packs. Likely small packs (15-25k), unlikely an immediate return of the 100k. Who is most at risk? The **cheap cards**, because they are found more often and feel a supply increase more.

## The early SBCs and objectives worth it

- **Marquee Matchups** (every Thursday): early in the cycle they are worth **much more than usual**, because the packs are tradeable and almost every card still holds coin value. Watch the nationality or league requirements: Scottish players, for example, spiked toward 1,500 coins. Check your club: sell on the rise or keep one for the SBC.
- **Objectives and Gallery:** cards from objectives and SBCs count for the Gallery, so **update your sets and grades** to unlock the rewards (a holographic at level 5, a Base Hero holo at level 10).
- **Daily login:** log in every day, they are free rewards (packs, SP for progression).
- **What to expect Friday:** the first **Player SBC** (a Ones to Watch, estimated around 10-20k), maybe the first **Evolution**, the TOTW. Watch whether EA already uses the new streamlined SBC system.

## How to make coins: 2 concrete methods

**1. Bidding + flipping.** You buy at auction below Buy Now and resell right away. Example: De Gea sells around 1,200-1,300, you win the auction at 650-750 → 400-600 margin. The single profit is small, but it is a **volume** game: 300 coins repeated a hundred times adds up. Early in the year many auctions go unnoticed because everyone uses Buy Now. It works on expensive cards too (a 30k Wirtz won below price). Remember the **5% tax** on sales.

**2. Chemistry Style trading.** You buy popular cards with the **chemistry style already applied** (Hunter, Shadow, Anchor) and resell them higher than the base version. Example: Tomori base around 3k, with Shadow around 5,500: finding him with Shadow at around 4k is already a good trade. Marmoush with Hunter the same. People relist forgetting the style adds value: that is where you make the margin.

## The coach's take

In the first days **liquidity is worth more than any card**: whoever has coins when the first SBC or promo drops buys well, whoever emptied their club just watches. Do not fall in love with the rises, do not dump your strong cards, and make coins with a **method** (bidding and chemistry style), not just by hoping the market climbs. It is more boring than watching a card double overnight, but it is the most reliable way to build capital.

More here: [the starter squad without burning coins](/en/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti), [the day-one watchlist](/en/newsletter/fc-27-watchlist-day-one-carte-da-tenere-docchio) and [everything new in Ultimate Team](/en/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve).`,
    },
  },
  {
    slug: "fc-27-migliori-evoluzioni-day-one",
    title: "Le migliori Evoluzioni da fare al day one su FC 27 (senza sprecare gli slot)",
    description:
      "Le Evoluzioni sono il modo più intelligente per costruire la squadra a inizio EA FC 27 senza bruciare crediti. I migliori candidati day one (Rashford, Lookman, Tomori, Kika Nazareth, CR7) e il metodo per non sprecare gli slot.",
    category: "Guida",
    date: "2026-09-18",
    dateLabel: "18 Settembre 2026",
    readingTime: "5 min",
    badge: "EVO",
    heroImage: "/img/articles/fc-27-migliori-evoluzioni-day-one-hero.jpg",
    heroAlt:
      "Le migliori Evoluzioni da fare al day one su EA FC 27: i candidati e il metodo per non sprecare gli slot",
    excerpt:
      "Le Evoluzioni sono il modo più furbo per costruire senza bruciare crediti a inizio FC 27. I migliori candidati day one e il metodo del coach per non sprecare gli slot EVO.",
    body: `Le **Evoluzioni** sono il modo più intelligente per costruire la squadra a inizio FC 27 senza bruciare crediti: prendi una carta economica e la fai diventare da titolare. Con le nuove **EVO Pathways** (i percorsi a scelta di cui ti ho parlato) contano ancora di più. Ti dico i migliori candidati per il day one e, soprattutto, come non sprecare gli slot.

> ⚠️ Le EVO attive cambiano ogni settimana e ognuna ha i suoi requisiti (overall massimo, ruolo, tetto di velocità, numero di posizioni). Controlla su Futbin o FUT.GG quali sono attive quando giochi: qui ti do il metodo e i profili giusti, non una lista che scade in due giorni.

## Il metodo: come ragionare sulle EVO

- **Cerca overall basso ma buon potenziale:** carte con body type giusto, velocità alta e magari i PlayStyle giusti, ma overall contenuto. Più margine di crescita = più valore.
- **Sfrutta le Pathways:** puoi scegliere la direzione dell'Evoluzione. Costruisci la carta che serve alla **tua** squadra, non quella che decide EA.
- **Non strapagare la carta base:** l'errore più comune del day one è pagarla 5-10k di troppo. Aspetta che il prezzo si assesti.
- **Gli slot sono limitati:** non sprecarli su carte a caso, ragiona prima.

## I migliori candidati day one

- **Marcus Rashford** (82): il classico da starter EVO. Overall basso, tanta velocità e margine enorme per crescere.
- **Ademola Lookman** (83): profilo bilanciato, perfetto per un'Evoluzione da punta a requisiti bassi.
- **Fikayo Tomori** (85 di velocità): un difensore veloce, e con la difesa più manuale di FC 27 la velocità dietro pesa parecchio.
- **Kika Nazareth**: chimica Liga F e tanti PlayStyle, la rendono eleggibile a percorsi interessanti e ottima a centrocampo.
- **Cristiano Ronaldo** (84): l'overall abbassato è un vantaggio, lo fa rientrare in più percorsi. Potenziale EVO enorme per i tifosi.

## Le categorie furbe (poco battute)

- **Terzini:** la scelta budget perenne. Economici, poca concorrenza da parte degli altri, si incastrano nei percorsi difensivi, e con le novità difensive di FC 27 un terzino difensivo evoluto rende ancora di più.
- **Portieri:** spesso il miglior rapporto **crediti / statistiche** della prima settimana. Se esce un'EVO portiere, è quasi sempre la più conveniente.

## Il consiglio del coach

Le EVO gratis o economiche sono il modo migliore per partire forte senza svuotare il club. La regola è una: **prima guardi il percorso e cosa ti serve in squadra, POI scegli la carta da evolvere**, mai il contrario. E tieni i crediti da parte: a inizio ciclo valgono oro, e serviranno per la prima promo e le prime SBC che valgono davvero.

Continua qui: [la watchlist day one](/newsletter/fc-27-watchlist-day-one-carte-da-tenere-docchio), [i PlayStyle da prendere e da evitare](/newsletter/fc-27-playstyle-carte-starter-da-prendere-e-evitare) e [tutte le novità di Ultimate Team](/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve).`,
    en: {
      title: "The Best Evolutions to Do at Day One on FC 27 (Without Wasting Your Slots)",
      description:
        "Evolutions are the smartest way to build your squad early on EA FC 27 without burning coins. The best day-one candidates (Rashford, Lookman, Tomori, Kika Nazareth, CR7) and the method to not waste your slots.",
      category: "Guide",
      dateLabel: "September 18, 2026",
      heroAlt:
        "The best Evolutions to do at day one on EA FC 27: the candidates and the method to not waste your slots",
      excerpt:
        "Evolutions are the smartest way to build without burning coins early on FC 27. The best day-one candidates and the coach's method to not waste your EVO slots.",
      body: `**Evolutions** are the smartest way to build your squad early on FC 27 without burning coins: you take a cheap card and turn it into a starter. With the new **EVO Pathways** (the branching paths I told you about) they matter even more. Here are the best day-one candidates and, above all, how not to waste your slots.

> ⚠️ Active EVOs change every week and each has its own requirements (max overall, position, pace cap, number of positions). Check Futbin or FUT.GG for what is active when you play: here I give you the method and the right profiles, not a list that expires in two days.

## The method: how to think about EVOs

- **Look for low overall but high potential:** cards with the right body type, high pace and maybe the right PlayStyles, but a contained overall. More room to grow = more value.
- **Use the Pathways:** you can choose the direction of the Evolution. Build the card **your** squad needs, not the one EA decides.
- **Do not overpay for the base card:** the most common day-one mistake is paying 5-10k too much. Wait for the price to settle.
- **Slots are limited:** do not waste them on random cards, think first.

## The best day-one candidates

- **Marcus Rashford** (82): the classic starter EVO. Low overall, lots of pace and huge room to grow.
- **Ademola Lookman** (83): a balanced profile, perfect for a low-requirement striker Evolution.
- **Fikayo Tomori** (85 pace): a fast defender, and with FC 27's more manual defending, pace at the back matters a lot.
- **Kika Nazareth**: Liga F chemistry and many PlayStyles make her eligible for interesting paths and great in midfield.
- **Cristiano Ronaldo** (84): the lowered overall is an advantage, it lets him qualify for more paths. Huge EVO potential for the fans.

## The smart categories (less contested)

- **Full-backs:** the perennial budget pick. Cheap, little competition from other managers, they slot into defensive paths, and with FC 27's defensive changes an evolved defensive full-back is even more impactful.
- **Goalkeepers:** often the best **coins-per-stat** ratio of the first week. If a GK EVO drops, it is almost always the most efficient one.

## The coach's take

Free or cheap EVOs are the best way to start strong without emptying your club. The rule is one: **first look at the path and what your squad needs, THEN pick the card to evolve**, never the other way around. And keep coins aside: early in the cycle they are gold, and you will need them for the first promo and the first SBCs that are actually worth it.

More here: [the day-one watchlist](/en/newsletter/fc-27-watchlist-day-one-carte-da-tenere-docchio), [the PlayStyles to buy and avoid](/en/newsletter/fc-27-playstyle-carte-starter-da-prendere-e-evitare) and [everything new in Ultimate Team](/en/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve).`,
    },
  },
  {
    slug: "fc-27-watchlist-day-one-carte-da-tenere-docchio",
    title: "FC 27 Watchlist Day One: le carte da tenere d'occhio dal database ufficiale",
    description:
      "È uscito il database completo di EA FC 27 con i PlayStyle. Ho scremato la watchlist delle carte da tenere d'occhio al day one: usabili subito, gemme da EVO e le più forti, reparto per reparto.",
    category: "Guida",
    date: "2026-09-13",
    dateLabel: "13 Settembre 2026",
    readingTime: "5 min",
    badge: "DAY ONE",
    heroImage: "/img/articles/fc-27-watchlist-day-one-carte-da-tenere-docchio-hero.jpg",
    heroAlt:
      "FC 27 Watchlist Day One: le carte da tenere d'occhio dal database ufficiale per Ultimate Team",
    excerpt:
      "È uscito il database completo con i PlayStyle. Ho scremato per te la watchlist del day one: carte usabili subito, gemme da EVO e le più forti. Nomi su cui puntare l'occhio, non prezzi.",
    body: `È uscito il **database completo di FC 27** con i PlayStyle ufficiali, e ci si può perdere. Così ho scremato per te una **watchlist per il day one**: carte usabili subito, gemme da evolvere e le più forti in assoluto. Non ti do prezzi (sono ancora tutte ipotesi), ma i nomi su cui tenere l'occhio quando spacchetti o vai sul mercato. È il complemento pratico all'articolo su [i PlayStyle](/newsletter/fc-27-playstyle-carte-starter-da-prendere-e-evitare).

> ⚠️ I PlayStyle nel database sono in parte da leak e i prezzi sono solo previsioni. Salva la lista e controlla ogni carta su Footbin prima di comprarla.

## Attaccanti e ali da day one

- **Pedro Neto** — versatile (destra e sinistra), 4 stelle / 4 stelle, low driven, rapid e quick step. Usabilissimo la prima settimana, ma è una carta da transizione: puntala presto e cambiala presto.
- **Christian Pulisic** — ogni anno una spina nel fianco: CAM, punta, esterno, 4/5 stelle, low driven, incisive, technical, quick step.
- **Ferran Torres** — 4/4 stelle, in forma anche nella realtà, e ho la sensazione che non costerà tantissimo.
- **Anthony Gordon** — con il passaggio al Barça, velocità, tiro e finesse/rapid/quick step: mettilo a sinistra, rientra e tira.
- **Nico Williams** — meta e fortissimo a inizio anno, ma sarà caro: tienilo d'occhio più che comprarlo subito.

## Centrocampo

- **Warren Zaïre-Emery** — 83, sei PlayStyle (tiki taka, jockey, first touch, press proven, quick step, relentless) e versatile (box-to-box, CDM, mediano destro). Ottime stat per l'inizio: occhio solo al prezzo, PSG e Francia saranno meta.

## Difesa (dove serve dare fastidio)

- **Jed Spence** — terzino destro e sinistro, jockey e rapid, dovrebbe costare poco: ottima carta di partenza su entrambe le fasce.
- **Lacroix** — centrale di Premier con jockey, intercept, aerial e long ball: buoni PlayStyle difensivi.
- **Sano** — 81, con **Intercept+** (fortissimo su FC 26), più anticipate, relentless e aerial: la gemma nascosta del reparto.

## Il femminile (le più forti)

- **Claudia Pina** — finesse, tiki taka, inventive, technical, trickster: in coppia con Vicky López è un incubo da affrontare. Sarà tra le carte più care.
- **Lauren James** — 5/5 stelle, con rapid come PlayStyle+ e tanti base: potrebbe non costare quanto pensi, una da monitorare.

## Le gemme da EVOLUZIONE

- **Nabil Fekir** — 79, finesse, power shot, dead ball, technical, first touch: overall basso e PlayStyle top, perfetto da evolvere subito.
- **CR7** — power shot, acrobatic, low driven, game changer, trickster: potenziale EVO enorme e forse nemmeno costoso.
- **Benzema** — finesse, incisive, first touch: un altro EVO goloso per l'inizio.

## Come usare questa lista

La regola è semplice: cerca le carte con **tanti PlayStyle base buoni** e un **body type unico**, non l'overall più alto. Salva questa watchlist, aprila su Footbin quando spacchetti, e non pagare l'hype dei primi giorni. Il perché di tutto questo te l'ho spiegato qui: [i PlayStyle contano ancora](/newsletter/fc-27-playstyle-carte-starter-da-prendere-e-evitare).

## Il consiglio del coach

Una watchlist non è una lista della spesa: è una lista di **occhi aperti**. Non comprarle tutte al day one, tienile d'occhio e prendi quelle che ti servono davvero al momento giusto, quando i prezzi si assestano. Chi compra d'impulso il primo giorno è quello che due settimane dopo ha il club dimezzato.

Continua qui: [la starter squad senza bruciare crediti](/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti), [cosa fare al day one](/newsletter/fc-27-day-one-cosa-fare-guida-partenza) e [i rating ufficiali per ruolo](/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo).`,
    en: {
      title: "FC 27 Day-One Watchlist: The Cards to Keep an Eye On From the Official Database",
      description:
        "The full EA FC 27 database with PlayStyles is out. Here is my day-one watchlist: cards usable right away, EVO gems and the strongest ones, line by line.",
      category: "Guide",
      dateLabel: "September 13, 2026",
      heroAlt:
        "FC 27 day-one watchlist: the cards to keep an eye on from the official database for Ultimate Team",
      excerpt:
        "The full database with PlayStyles is out. I skimmed the day-one watchlist for you: cards usable right away, EVO gems and the strongest ones. Names to watch, not prices.",
      body: `The **full FC 27 database** with official PlayStyles is out, and it is easy to get lost. So I skimmed a **day-one watchlist** for you: cards usable right away, gems to evolve and the strongest ones overall. I am not giving you prices (they are all guesses for now), but the names to keep an eye on when you open packs or hit the market. It is the practical companion to the article on [PlayStyles](/en/newsletter/fc-27-playstyle-carte-starter-da-prendere-e-evitare).

> ⚠️ The PlayStyles in the database are partly from leaks and prices are only predictions. Save the list and check every card on Footbin before buying.

## Attackers and wingers for day one

- **Pedro Neto** — versatile (right and left), 4 stars / 4 stars, low driven, rapid and quick step. Very usable in the first week, but a transition card: target it early and swap it early.
- **Christian Pulisic** — a thorn in the side every year: CAM, striker, winger, 4/5 stars, low driven, incisive, technical, quick step.
- **Ferran Torres** — 4/4 stars, in form in real life too, and I have a feeling he will not cost much.
- **Anthony Gordon** — with the move to Barça, pace, shooting and finesse/rapid/quick step: put him on the left, cut in and shoot.
- **Nico Williams** — meta and very strong early, but he will be expensive: watch him rather than buying right away.

## Midfield

- **Warren Zaïre-Emery** — 83, six PlayStyles (tiki taka, jockey, first touch, press proven, quick step, relentless) and versatile (box-to-box, CDM, right mid). Great stats for the start: just watch the price, PSG and France will be meta.

## Defense (where you need to be a pain)

- **Jed Spence** — right-back and left-back, jockey and rapid, should be cheap: a great starter card on both sides.
- **Lacroix** — Premier League centre-back with jockey, intercept, aerial and long ball: good defensive PlayStyles.
- **Sano** — 81, with **Intercept+** (huge on FC 26), plus anticipate, relentless and aerial: the hidden gem of the line.

## The women's game (the strongest)

- **Claudia Pina** — finesse, tiki taka, inventive, technical, trickster: paired with Vicky López she is a nightmare to face. She will be among the most expensive cards.
- **Lauren James** — 5/5 stars, with rapid as a PlayStyle+ and many base ones: she might cost less than you think, one to monitor.

## The EVO gems

- **Nabil Fekir** — 79, finesse, power shot, dead ball, technical, first touch: low overall and top PlayStyles, perfect to evolve right away.
- **CR7** — power shot, acrobatic, low driven, game changer, trickster: huge EVO potential and maybe not even expensive.
- **Benzema** — finesse, incisive, first touch: another tasty EVO for the start.

## How to use this list

The rule is simple: look for cards with **many good base PlayStyles** and a **unique body type**, not the highest overall. Save this watchlist, open it on Footbin when you pack, and do not pay the first-days hype. The why of all this I explained here: [PlayStyles still matter](/en/newsletter/fc-27-playstyle-carte-starter-da-prendere-e-evitare).

## The coach's take

A watchlist is not a shopping list: it is a list of **eyes open**. Do not buy them all at day one, keep an eye on them and grab only the ones you truly need at the right moment, when prices settle. Whoever buys on impulse on day one is the one with a halved club two weeks later.

More here: [the starter squad without burning coins](/en/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti), [what to do at day one](/en/newsletter/fc-27-day-one-cosa-fare-guida-partenza) and [the official ratings by position](/en/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo).`,
    },
  },
  {
    slug: "fc-27-playstyle-carte-starter-da-prendere-e-evitare",
    title: "FC 27: i PlayStyle contano ancora. Le carte starter da prendere (e quelle da evitare)",
    description:
      "Su EA FC 27 i PlayStyle sono stati nerfati ma contano ancora. Con i rating ufficiali fuori, ti mostro le carte starter economiche OP per i loro PlayStyle e quelle da evitare, più i nerf a Bruiser e Lengthy.",
    category: "Guida",
    date: "2026-09-13",
    dateLabel: "13 Settembre 2026",
    readingTime: "6 min",
    badge: "FC 27",
    heroImage: "/img/articles/fc-27-playstyle-carte-starter-da-prendere-e-evitare-hero.jpg",
    heroAlt:
      "PlayStyle su EA FC 27: le carte starter da prendere e quelle da evitare in base ai PlayStyle",
    excerpt:
      "EA ha nerfato i PlayStyle, ma contano ancora. Con i rating ufficiali fuori, non guardare solo le statistiche: ecco le carte starter OP per i loro PlayStyle, quelle da evitare e i nerf a Bruiser e Lengthy.",
    body: `Manca una settimana a FC 27, e adesso che sono usciti i **rating ufficiali** in tanti stanno costruendo la starter guardando solo le statistiche. È un errore. EA ha nerfato i PlayStyle, sì, ma **contano ancora**: sono nel gioco, non li hanno tolti. Quindi la carta giusta la scegli guardando **statistiche E PlayStyle insieme**. Ti mostro quali carte economiche diventano OP per i loro PlayStyle, quali con buone stat sono da evitare, e due cambi che spostano tutto.

> ⚠️ I rating sono ufficiali, ma i PlayStyle nei database sono in parte da leak (soprattutto su Icone ed Eroi), non tutto è confermato al 100%. Per cercare i giocatori usa **Footbin** (partner ufficiale EA), è più veloce del sito EA.

## I PlayStyle contano ancora (nonostante il nerf)

Alcuni PlayStyle sono buoni sempre, ogni anno. Ecco alcune carte starter che i PlayStyle **promuovono a pieni voti**:

- **Kika Nazareth** (83, CAM): ha sei PlayStyle base (game changer, incisive, tiki taka, technical e altri). Tantissimi per una carta da 83. Perfetta a centrocampo.
- **Zaïre-Emery**: tiki taka, jockey, first touch, press proven, quick step, relentless. PlayStyle da box-to-box o CDM top, con anche un po' di difensivo (jockey).
- **Ibáñez** (Saudi League, CB): intercept, block, jockey. E con la **difesa manuale** di FC 27, jockey potrebbe essere uno dei PlayStyle più sottovalutati dell'anno.

E gemme nascoste che saltano fuori solo guardando i PlayStyle: **Sano** (CDM Bundesliga, intercept+), **Fekir** (79, evolvibile subito, finesse/power/dead ball/technical), **Di María** (record del gioco, sette PlayStyle base).

## Le carte da EVITARE (buone stat, PlayStyle scarsi)

Qui sta il punto che gli altri non ti dicono: ci sono carte con **ottime statistiche** che io lascerei stare, perché senza PlayStyle utili in campo rendono poco:

- **Di Lorenzo** (Serie A): zero o pochissimi PlayStyle base.
- **Zaccagni** (Serie A): solo inventive e technical, troppo poco per un'ala.
- **Akanji**: buon 84 in difesa e 81 fisico, ma ha solo long ball. Da evitare a inizio gioco.

Attenzione soprattutto alla **Serie A**: diverse carte economiche che sembrano ottime sulla carta hanno PlayStyle poveri, quindi controllale una per una (nella mia [squadra Serie A](/newsletter/migliore-squadra-serie-a-fc-27) ho scelto proprio chi i PlayStyle giusti ce li ha, tipo Thuram con triangolo e driven).

## Due cambi che spostano tutto: Bruiser e Lengthy nerfati

- **Bruiser (mastino) nerfato:** la spallata da dietro non funziona più, se la spammi ti ritrovi con l'animazione a vuoto. Resta buono **spalla a spalla**, ma non è più OP. È coerente con la difesa più manuale di cui ti ho già parlato.
- **Lengthy nerfato:** nei test il giocatore lengthy recupera molto meno sul lungo, mentre **explosive e controlled** ora reggono. Meno ossessione per i lengthy, che su FC 26 era diventata esagerata.
- **Altezza donne:** la soglia per essere lengthy si alza (circa 1,73 m), quindi tante giocatrici che erano lengthy su FC 26 non lo saranno più. Ricontrolla le tue.

## Impatto sui prezzi

I PlayStyle+ giusti alzano il valore delle carte: **Intercept+** e **Finesse+** costeranno di più perché erano meta su FC 26 e la gente compra quello che conosce. Carte come **Claudia Pina** (ora Finesse+) e **Dembélé** (Finesse+) saranno tra le più costose; **Graham Hansen**, che ora ha Technical+ invece di Trickster+, diventa più usabile e più richiesta. Sono previsioni, ma il concetto regge: i PlayStyle spostano i prezzi, non solo l'overall.

## Il consiglio del coach

Non innamorarti delle statistiche. Su FC 27 la carta giusta è quella che ha **le stat E i PlayStyle giusti per il ruolo**. Prima di comprare la tua starter, aprila su Footbin e controlla i PlayStyle uno per uno: eviti fregature, risparmi crediti e giochi meglio.

Continua qui: [i rating ufficiali per ruolo](/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo), [la miglior squadra Serie A](/newsletter/migliore-squadra-serie-a-fc-27) e [come cambia il gameplay dalla beta](/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    en: {
      title: "FC 27: PlayStyles Still Matter. The Starter Cards to Buy (and the Ones to Avoid)",
      description:
        "On EA FC 27 PlayStyles were nerfed but still matter. With the official ratings out, here are the cheap starter cards that are OP for their PlayStyles and the ones to avoid, plus the Bruiser and Lengthy nerfs.",
      category: "Guide",
      dateLabel: "September 13, 2026",
      heroAlt:
        "PlayStyles on EA FC 27: the starter cards to buy and the ones to avoid based on PlayStyles",
      excerpt:
        "EA nerfed PlayStyles, but they still matter. With the official ratings out, do not just look at stats: here are the starter cards that are OP for their PlayStyles, the ones to avoid, and the Bruiser and Lengthy nerfs.",
      body: `FC 27 is a week away, and now that the **official ratings** are out a lot of people are building their starter looking only at stats. That is a mistake. EA nerfed PlayStyles, yes, but they **still matter**: they are in the game, they did not remove them. So you pick the right card by looking at **stats AND PlayStyles together**. Let me show you which cheap cards become OP for their PlayStyles, which ones with good stats to avoid, and two changes that shift everything.

> ⚠️ Ratings are official, but the PlayStyles in the databases are partly from leaks (especially on Icons and Heroes), not everything is 100% confirmed. To search players use **Footbin** (official EA partner), it is faster than the EA site.

## PlayStyles still matter (despite the nerf)

Some PlayStyles are good every single year. Here are some starter cards the PlayStyles **promote with top marks**:

- **Kika Nazareth** (83, CAM): six base PlayStyles (game changer, incisive, tiki taka, technical and more). A ton for an 83. Perfect in midfield.
- **Zaïre-Emery**: tiki taka, jockey, first touch, press proven, quick step, relentless. Top box-to-box or CDM PlayStyles, with some defensive flavour (jockey).
- **Ibáñez** (Saudi League, CB): intercept, block, jockey. And with FC 27's **manual defending**, jockey could be one of the most underrated PlayStyles of the year.

Plus hidden gems that only show up when you check the PlayStyles: **Sano** (Bundesliga CDM, intercept+), **Fekir** (79, instantly evolvable, finesse/power/dead ball/technical), **Di María** (game record, seven base PlayStyles).

## The cards to AVOID (good stats, poor PlayStyles)

Here is the point others do not tell you: there are cards with **great stats** I would leave alone, because without useful PlayStyles they underperform on the pitch:

- **Di Lorenzo** (Serie A): zero or very few base PlayStyles.
- **Zaccagni** (Serie A): only inventive and technical, too little for a winger.
- **Akanji**: a good 84 defending and 81 physical, but only long ball. Avoid early on.

Watch **Serie A** especially: several cheap cards that look great on paper have poor PlayStyles, so check them one by one (in my [Serie A squad](/en/newsletter/migliore-squadra-serie-a-fc-27) I picked exactly the ones that do have the right PlayStyles, like Thuram with triangolo and driven).

## Two changes that shift everything: Bruiser and Lengthy nerfed

- **Bruiser (jockey shoulder) nerfed:** the shoulder charge from behind no longer works, if you spam it you get the whiff animation. It stays good **shoulder to shoulder**, but it is no longer OP. Consistent with the more manual defending I already told you about.
- **Lengthy nerfed:** in tests the lengthy player catches up much less over long runs, while **explosive and controlled** now hold up. Less obsession with lengthy, which on FC 26 had become excessive.
- **Women's height:** the threshold to be lengthy goes up (around 1.73 m), so many women who were lengthy on FC 26 no longer will be. Recheck yours.

## Price impact

The right PlayStyle+ raises a card's value: **Intercept+** and **Finesse+** will cost more because they were meta on FC 26 and people buy what they know. Cards like **Claudia Pina** (now Finesse+) and **Dembélé** (Finesse+) will be among the most expensive; **Graham Hansen**, who now has Technical+ instead of Trickster+, becomes more usable and more in demand. These are predictions, but the concept holds: PlayStyles move prices, not just the overall.

## The coach's take

Do not fall in love with stats. On FC 27 the right card is the one that has **the right stats AND the right PlayStyles for the role**. Before buying your starter, open it on Footbin and check the PlayStyles one by one: you avoid traps, save coins and play better.

More here: [the official ratings by position](/en/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo), [the best Serie A squad](/en/newsletter/migliore-squadra-serie-a-fc-27) and [how the gameplay changes from the beta](/en/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    },
  },
  {
    slug: "migliore-squadra-serie-a-fc-27",
    title: "La miglior squadra Serie A per FC 27: lo Squad Builder economico (starter)",
    description:
      "La mia miglior squadra Serie A per iniziare EA FC 27: modulo 4-4-2, quasi tutti giocatori economici, scelti per velocità e fisico ma con chi sa passare. Chi comprare reparto per reparto.",
    category: "Guida",
    date: "2026-09-13",
    dateLabel: "13 Settembre 2026",
    readingTime: "6 min",
    badge: "SERIE A",
    heroImage: "/img/articles/migliore-squadra-serie-a-fc-27-hero.jpg",
    heroAlt:
      "La miglior squadra Serie A per EA FC 27: lo Squad Builder economico in 4-4-2 con Bremer, Malen e Yildiz",
    excerpt:
      "La mia Serie A per iniziare FC 27: 4-4-2, quasi tutta economica, costruita sulla velocità e sul fisico ma con chi sa davvero passare. Reparto per reparto, chi comprare e perché.",
    body: `Adesso che abbiamo gli overall ufficiali possiamo costruire le squadre, e in base a quello che ho visto nella beta vi consiglio la **miglior Serie A per iniziare FC 27**. È una starter con qualche giocatore che può costare un po' di più, ma la maggior parte costa davvero poco. Il modulo migliore per me resta il **4-4-2** (o il 4-1-1-2 stretto, o il 4-4-1-1).

> ⚠️ I valori sono quelli previsti per FC 27, in parte dalla beta e dagli overall usciti. Qualcosa può cambiare al lancio.

## L'idea di fondo

Due cose contano più di tutto su FC 27, dalla beta: la **velocità** e, in difesa, il **fisico** (si difende a mano, è dura). Ma attenzione: i **filtranti alti sono fortissimi**, quindi vi servono anche giocatori che **sappiano passare** davvero, non solo motorini veloci. Ho costruito la squadra su questo equilibrio.

## Portiere

- **Maignan.** Se hai pochi crediti, prendi **Falcone del Lecce** (84): forse il miglior rapporto qualità-prezzo del reparto, dopo l'annata che ha fatto.

## Difesa

- **Terzino destro: Wesley** — il migliore, e non costa tanto. 90 di velocità, quello che serve.
- **Centrale: Bremer** (86) — il top: 87 di difesa, 85 di velocità, fisico. Ha il mastino, che quest'anno non serve, ma il resto è oro.
- **Centrale economico: Solet dell'Udinese** — il mio pupillo, già ottimo l'anno scorso. 84 di velocità, 77 difesa, 81 fisico: se sei a corto di crediti è lui.
- **Terzino sinistro: Dimarco** — a sinistra la Serie A è messa maluccio. Alternativa furba: sposta **Wesley a sinistra** e metti **Spence dell'Inter** (89 di velocità, ottimo body type) come terzino, gioca su entrambe le fasce.

## Centrocampo

- **Khéphren Thuram** — per me d'obbligo. 81 difesa, 85 fisico, 79 velocità, e ha **triangolo e driven** come PlayStyle. Con un gioco così fisico e difficile da difendere, uno così ti serve.
- **Il secondo: se hai crediti prendi Barella** (uno che sa davvero passare, e qui vale la pena spendere). Alternativa economica: **Koné della Roma**, che ha triangolo e driven, ma non aspettarti il fenomeno.

## Attacco e trequarti

- **Diao (ala destra)** — costerà pochissimo e vola (90 di velocità). Davanti alla porta si mangerà qualcosa e non fa un passaggio di due centimetri (67), ma body type e velocità pesano. Se hai più crediti, al suo posto **Pulisic**.
- **Nico Paz** — questo sa passare: 79 di passaggio, triangolo, technical, low driven, tiro a giro. In coppia con Malen è perfetto, lui rifinisce e manda in porta.
- **Donyell Malen (punta)** — sarà devastante e non costa tanto (83): 86 velocità, 85 dribbling. Attacca la profondità, il buggone che ci piacerà.
- In seconda punta, se hai il preorder puoi affiancare un'**Icona**, oppure **Dybala** (85, tecnico): l'attacco della Roma è sorprendentemente forte.

## In sintesi

Squadra da iniziare quasi tutta economica, con qualche upgrade dove conta (Bremer, Barella, eventualmente Pulisic o un'Icona). Velocità e fisico per reggere il nuovo gameplay, più due giocatori che sanno passare (Nico Paz e il centrocampista) per sfruttare i filtranti. È la stessa logica della [starter squad senza bruciare crediti](/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti): parti forte spendendo poco.

## Il consiglio del coach

La squadra vi mette in condizione, ma le partite le vince **come giocate**. Da **ottobre riaprono i coaching** e sto costruendo un'**Academy** con percorsi veri (come fare la squadra, come difendere, palle inattive, come segnare tanto). Se volete migliorare sul serio su FC 27, è lì che si lavora.

Continua qui: [cosa fare al day one](/newsletter/fc-27-day-one-cosa-fare-guida-partenza), [la starter squad economica](/newsletter/migliore-starter-squad-fc-27-prima-weekend-league) e [come cambia il gameplay dalla beta](/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    en: {
      title: "The Best Serie A Squad for FC 27: The Budget Squad Builder (Starter)",
      description:
        "My best Serie A squad to start EA FC 27: a 4-4-2, mostly cheap players, chosen for pace and physique but with players who can actually pass. Who to buy line by line.",
      category: "Guide",
      dateLabel: "September 13, 2026",
      heroAlt:
        "The best Serie A squad for EA FC 27: the budget 4-4-2 Squad Builder with Bremer, Malen and Yildiz",
      excerpt:
        "My Serie A to start FC 27: a 4-4-2, mostly cheap, built on pace and physique but with players who can really pass. Line by line, who to buy and why.",
      body: `Now that we have the official ratings we can build squads, and based on what I saw in the beta I recommend the **best Serie A to start FC 27**. It is a starter with a few players that can cost a bit more, but most of it is really cheap. The best formation for me is still the **4-4-2** (or the narrow 4-1-1-2, or the 4-4-1-1).

> ⚠️ Values are those expected for FC 27, partly from the beta and the released ratings. Some may change at launch.

## The core idea

Two things matter most on FC 27, from the beta: **pace** and, in defense, **physique** (you defend manually, it is hard). But careful: **lofted through balls are very strong**, so you also need players who can **actually pass**, not just fast motors. I built the squad on that balance.

## Goalkeeper

- **Maignan.** If you are short on coins, get **Falcone of Lecce** (84): maybe the best value in the position after the season he had.

## Defense

- **Right-back: Wesley** — the best, and not expensive. 90 pace, exactly what you need.
- **Centre-back: Bremer** (86) — the top pick: 87 defending, 85 pace, physical. He has the jockey style, useless this year, but the rest is gold.
- **Budget centre-back: Solet of Udinese** — my favourite, already great last year. 84 pace, 77 defending, 81 physical: if you are low on coins, he is the one.
- **Left-back: Dimarco** — on the left Serie A is a bit thin. Smart alternative: move **Wesley to the left** and put **Spence of Inter** (89 pace, great body type) at full-back, he plays both sides.

## Midfield

- **Khéphren Thuram** — a must for me. 81 defending, 85 physical, 79 pace, and he has **triangolo and driven** as PlayStyles. With a game this physical and hard to defend, you need one like him.
- **The second one: if you have coins get Barella** (someone who really can pass, worth spending here). Budget alternative: **Koné of Roma**, who has triangolo and driven, but do not expect a superstar.

## Attack and playmaker

- **Diao (right wing)** — will cost very little and he flies (90 pace). He will miss a few in front of goal and cannot pass two centimetres (67), but body type and pace matter. If you have more coins, **Pulisic** instead.
- **Nico Paz** — this one can pass: 79 passing, triangolo, technical, low driven, finesse shot. Paired with Malen he is perfect, he creates and sends him through.
- **Donyell Malen (striker)** — he will be devastating and does not cost much (83): 86 pace, 85 dribbling. He attacks the space, the broken card we will love.
- As a second striker, if you have the preorder you can pair an **Icon**, or **Dybala** (85, technical): Roma's attack is surprisingly strong.

## In short

A starter squad that is mostly cheap, with a few upgrades where it counts (Bremer, Barella, maybe Pulisic or an Icon). Pace and physique to handle the new gameplay, plus two players who can pass (Nico Paz and the midfielder) to exploit the through balls. It is the same logic as the [starter squad without burning coins](/en/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti): start strong spending little.

## The coach's take

The squad sets you up, but games are won by **how you play**. From **October coaching reopens** and I am building an **Academy** with real courses (how to build your squad, how to defend, set pieces, how to score a lot). If you want to genuinely improve on FC 27, that is where the work happens.

More here: [what to do at day one](/en/newsletter/fc-27-day-one-cosa-fare-guida-partenza), [the budget starter squad](/en/newsletter/migliore-starter-squad-fc-27-prima-weekend-league) and [how the gameplay changes from the beta](/en/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    },
  },
  {
    slug: "fc-27-day-one-cosa-fare-guida-partenza",
    title: "FC 27, cosa fare al day one: la guida per partire bene (e non sbagliare come sempre)",
    description:
      "La mia guida al day one di EA FC 27: intro, scelta del campionato, bonus, l'abitudine della Gallery, le nuove SBC lineari e perché NON devi buttarti subito in Rivals. Passo per passo dal coach.",
    category: "Guida",
    date: "2026-09-09",
    dateLabel: "9 Settembre 2026",
    readingTime: "6 min",
    badge: "DAY ONE",
    heroImage: "/img/articles/fc-27-day-one-cosa-fare-guida-partenza-hero.jpg",
    heroAlt:
      "La guida al day one di EA FC 27: la routine per partire bene su Ultimate Team",
    excerpt:
      "Se al day one di FC 27 fai quello che hai fatto negli ultimi 5 anni, sbagli. Quest'anno lo start è diverso: Gallery, SBC nuove, difesa manuale. Ecco cosa farei io dal secondo in cui apro il gioco.",
    body: `Nessuno te lo sta dicendo, ma se il **18 settembre**, appena parte FC 27, fai esattamente quello che hai fatto negli ultimi cinque anni per lo start, per me lo sbagli. Quest'anno la partenza è parecchio diversa: c'è un nuovo modo di creare il club, c'è la **Gallery** che cambia il valore che diamo alle carte, ci sono le **nuove SBC**, e lato gameplay hai una difesa molto più manuale. E c'è un errore classico, buttarsi subito in Rivals, che io non farò. Ecco cosa farei e farò io dal secondo in cui apro il gioco.

## 1. Non skippare l'intro

Appena apri FC 27, prima ancora di Ultimate Team, **non saltare l'intro**. Non è un tutorial ed è persino giocabile: dura 5-6 minuti e ti introduce ad alcune cose. L'ho provata, è una delle cose fatte bene quest'anno. Guardatela, è la prima e unica volta che puoi.

## 2. Scegli bene il campionato

La prima scelta dentro Ultimate Team non è più la **nazionalità** (cambia dopo 15 anni), ma il **campionato**. I miei quattro consigli: **Premier League, Liga, Serie A, Ligue 1**. Tra questi prendi quello che preferisci: contano perché il pacchetto iniziale ti dà giocatori dello stesso campionato, e perché pesano sui punti **Gallery** (con un po' di fortuna acchiappi combo che valgono di più).

## 3. Riscatta i bonus (e gestisci gli FC Points)

Se hai l'**Ultimate** o l'**Ultimate+**, riscatti i tuoi vantaggi:

- il **pacchetto Icon 85+** (con l'Ultimate) e in più il **Pick Hall of Fame** con l'Ultimate+;
- i primi **FC Points** (i primi 2.000), quindi non ti serve comprare il pass;
- gli Icon preorder allo start sono **tutti buoni** (si upgradano a fine novembre, guarda caso vicino all'uscita di GTA).

Sul **Pick Hall of Fame** io punterei su un **attaccante veloce**: la mia scelta sarebbe Remy, o in alternativa Elia. All'inizio la velocità conta, un CDC o una carta lenta lasciali stare.

Attenzione: i bonus arrivano teoricamente dalle **19:00 del 18 settembre**, ma spesso con un'ora o due di ritardo, i server saranno intasati. Niente panico.

## 4. L'abitudine della Gallery (la cosa più importante)

Questa imparala dal giorno 1, deve diventare **memoria muscolare**: **dopo ogni spacchettamento, vai in Gallery**. La Gallery registra le carte che passano dal tuo club, e restano anche se le **vendi, le scarti o le usi in SBC**. Il menu è banale: entri nel campionato, premi start, lui ti grada in automatico i giocatori (prima i più forti) e ti dà i punti. Fallo sempre:

> spacchetto → Gallery → SBC → Gallery → apro i premi → Gallery.

Perché conta: alzi il **livello Gallery** e dal negozio gettoni prendi le nuove **Hall of Fame** (Balotelli, Pato e compagnia). È un modo per portarti a casa un ottimo giocatore già allo start.

## 5. Le nuove SBC lineari

Sono la novità più grande di Ultimate Team quest'anno. **Fatti un paio di SBC iniziali** (c'è il tutorial che spiega il meccanismo). Ogni carta ha un **punteggio** in base a overall e rarità: una SBC non chiede più la media 85, ma **tot punti**. Un bronzo vale 10, un argento 50, un oro 100: quindi la stessa sfida la chiudi con dieci bronzi o con un solo oro.

Regola d'oro: **non buttare tutte le carte** che trovi. Nessuno sa ancora come EA gestirà punteggi e requisiti nelle prime settimane, e la roba nel club ti servirà per gli **obiettivi iniziali**, che quest'anno danno un bel vantaggio, perché fare crediti a inizio gioco sarà più difficile.

## 6. Crea la squadra (e non toccare nulla)

Dopo i primi pacchetti, vai nel menu squadra. **Modulo 4-4-2**, quello di default va benissimo: non cambiare tattiche, moduli o istruzioni. Metti i migliori 11 più qualcuno in panchina e allo start **fregatene dell'intesa**.

## 7. NON buttarti subito in Rivals

Questo è l'errore che fanno tutti. Prima di Rivals, fatti **3-5 partite (anche di più) in Squad Battles** a livello Esperto o Campione. Perché:

1. **Il tuo tempo è sacro:** nelle Battles puoi mettere in pausa quando vuoi e fare tutte le modifiche che ti servono.
2. **Capisci come vuoi giocare** questo nuovo gameplay manuale: terzino che si alza o no, seconda punta o COC, esterni larghi o stretti, squadra alta o pressing. Lo scopri lì, non prendendo mazzate online.
3. **Prendi i primi premi:** se giochi qualche Battle tra venerdì e sabato, la domenica mattina raccogli crediti e pacchetti iniziali. Se li dimenticano in tanti.

Fai anche **obiettivi, eventi ed evoluzioni** iniziali. E solo dopo un paio di giorni, **Rivals con calma**. Allo start le Rivals sono piene di pro che devono salire (hanno il primo torneo competitivo a ottobre): il gameplay non lo conosci ancora, le partite finiscono con tanti gol, ti tilti e smetti già al day one. Non ne vale la pena, e c'è tempo: i premi Rivals arrivano dal giovedì, hai una settimana.

## Il riassunto

Guarda l'intro, scegli bene il campionato, riscatta i bonus e gestisci gli FC Points. Dopo ogni pacchetto vai in Gallery. Fai le prime SBC con criterio per capire il nuovo metodo. Crea la squadra, gioca qualche Squad Battles, controlla obiettivi, evoluzioni ed eventi, e poi Rivals con calma.

## Il consiglio del coach

La cosa più importante di tutte è **gestire il tempo**: parti efficiente, non emotivo. Chi al day one costruisce con metodo, invece di fiondarsi in Rivals a farsi male, tra due settimane è molto più avanti. È esattamente la mentalità su cui lavoro nel coaching.

Continua qui: [la Web App e la checklist del primo giorno](/newsletter/webapp-fc-27-data-uscita-checklist), [la starter squad economica](/newsletter/migliore-starter-squad-fc-27-prima-weekend-league) e [come cambia il gameplay dalla beta](/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    en: {
      title: "FC 27, What to Do at Day One: The Guide to Start Right (and Not Mess It Up Again)",
      description:
        "My EA FC 27 day-one guide: the intro, choosing your league, the bonuses, the Gallery habit, the new streamlined SBCs and why you should NOT rush into Rivals. Step by step from the coach.",
      category: "Guide",
      dateLabel: "September 9, 2026",
      heroAlt:
        "The EA FC 27 day-one guide: the routine to start right on Ultimate Team",
      excerpt:
        "If at FC 27 day one you do what you have done for the last 5 years, you are getting it wrong. This year the start is different: Gallery, new SBCs, manual defending. Here is what I would do from the second I open the game.",
      body: `Nobody is telling you this, but on **September 18**, when FC 27 starts, if you do exactly what you have done for the last five years, you are getting the start wrong. This year the start is quite different: there is a new way to build your club, there is the **Gallery** that changes the value we give cards, there are the **new SBCs**, and on the gameplay side you have much more manual defending. And there is a classic mistake, rushing straight into Rivals, that I will not make. Here is what I would and will do from the second I open the game.

## 1. Do not skip the intro

As soon as you open FC 27, before Ultimate Team, **do not skip the intro**. It is not a tutorial and it is even playable: it lasts 5-6 minutes and introduces a few things. I played it, it is one of the things done well this year. Watch it, it is the first and only time you can.

## 2. Choose your league carefully

The first choice inside Ultimate Team is no longer **nationality** (changing after 15 years), but the **league**. My four picks: **Premier League, Liga, Serie A, Ligue 1**. Pick whichever you prefer among these: they matter because the starter pack gives you players from that league, and because they weigh on **Gallery** points (with some luck you grab combos worth more).

## 3. Redeem the bonuses (and manage FC Points)

If you have **Ultimate** or **Ultimate+**, redeem your perks:

- the **85+ Icon pack** (with Ultimate) and on top the **Hall of Fame Pick** with Ultimate+;
- your first **FC Points** (the first 2,000), so you do not need to buy the pass;
- the preorder Icons are **all good** at the start (they upgrade in late November, conveniently near GTA's release).

For the **Hall of Fame pick** I would go for a **fast striker**: my choice would be Remy, or Elia as an alternative. Early on, pace matters, leave a CDM or a slow card alone.

Careful: bonuses theoretically arrive from **7:00 PM on September 18**, but often with an hour or two delay, the servers will be jammed. No panic.

## 4. The Gallery habit (the most important thing)

Learn this from day 1, it has to become **muscle memory**: **after every pack, go to the Gallery**. The Gallery logs the cards that pass through your club, and they stay even if you **sell, discard or use them in an SBC**. The menu is trivial: enter the league, press start, it auto-grades your players (best first) and gives you points. Do it always:

> open pack → Gallery → SBC → Gallery → open rewards → Gallery.

Why it matters: you raise your **Gallery level** and from the token store you grab the new **Hall of Fame** cards (Balotelli, Pato and co.). It is a way to bring home a great player right at the start.

## 5. The new streamlined SBCs

They are the biggest Ultimate Team novelty this year. **Do a couple of starter SBCs** (there is a tutorial explaining the mechanism). Every card has a **score** based on overall and rarity: an SBC no longer asks for an 85 average, but a **points total**. A bronze is worth 10, a silver 50, a gold 100: so you complete the same challenge with ten bronzes or a single gold.

Golden rule: **do not dump all the cards** you find. No one yet knows how EA will handle scores and requirements in the first weeks, and the stuff in your club will be needed for the **starter objectives**, which this year give a real edge, because making coins early will be harder.

## 6. Build the squad (and touch nothing)

After the first packs, go to the squad menu. **4-4-2 formation**, the default one is fine: do not change tactics, formation or instructions. Put your best 11 plus a few subs and at the start **do not worry about chemistry**.

## 7. Do NOT rush into Rivals

This is the mistake everyone makes. Before Rivals, play **3-5 games (or more) in Squad Battles** on Legendary or World Class. Because:

1. **Your time is sacred:** in Battles you can pause whenever you want and make all the changes you need.
2. **You figure out how you want to play** this new manual gameplay: overlapping full-back or not, second striker or CAM, wide or narrow wingers, high line or pressing. You learn it there, not by taking beatings online.
3. **You grab the first rewards:** if you play a few Battles between Friday and Saturday, Sunday morning you collect coins and starter packs. Many people forget this.

Do the starter **objectives, events and evolutions** too. And only after a couple of days, **Rivals calmly**. At the start Rivals is full of pros who have to climb (they have their first competitive tournament in October): you do not know the gameplay yet, games end with lots of goals, you tilt and quit on day one. It is not worth it, and there is time: Rivals rewards come from Thursday, you have a week.

## The summary

Watch the intro, choose your league well, redeem the bonuses and manage FC Points. After every pack go to the Gallery. Do the first SBCs with care to learn the new method. Build the squad, play some Squad Battles, check objectives, evolutions and events, then Rivals calmly.

## The coach's take

The most important thing of all is **managing your time**: start efficient, not emotional. Whoever builds with method at day one, instead of rushing into Rivals to get hurt, is much further ahead two weeks later. It is exactly the mindset I work on in coaching.

More here: [the Web App and day-one checklist](/en/newsletter/webapp-fc-27-data-uscita-checklist), [the budget starter squad](/en/newsletter/migliore-starter-squad-fc-27-prima-weekend-league) and [how the gameplay changes from the beta](/en/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi).`,
    },
  },
  {
    slug: "migliore-starter-squad-fc-27-prima-weekend-league",
    title: "La miglior starter squad per FC 27: la squadra economica per la prima Weekend League",
    description:
      "La mia starter squad per EA FC 27: undici giocatori economici e usabili, modulo 4-4-2, tutti scelti per la velocità (la cosa più importante nella beta). Chi comprare e perché, con i rating.",
    category: "Guida",
    date: "2026-09-08",
    dateLabel: "8 Settembre 2026",
    readingTime: "6 min",
    badge: "FC 27",
    heroImage: "/img/articles/migliore-starter-squad-fc-27-prima-weekend-league-hero.jpg",
    heroAlt:
      "La miglior starter squad per EA FC 27: la formazione 4-4-2 economica per la prima Weekend League",
    youtubeId: "tVjIU15OQmk",
    excerpt:
      "La mia starter squad per FC 27: economica, usabile da tutti, in 4-4-2 e costruita sulla velocità. Chi comprare reparto per reparto e perché, con i rating e i timestamp del video.",
    body: `So benissimo che vi state chiedendo quale sarà la miglior squadra per iniziare su EA FC 27. In questo articolo, che accompagna il video qui sopra, vi tolgo ogni dubbio. È una **squadra usabile da tutti**, non piena di nomi costosissimi: perfetta per la **prima Weekend League**. Il modulo che consiglio è il **4-4-2** (o il 4-1-2-2 stretto).

> ⚠️ I rating sono quelli previsti per FC 27, in parte dalla beta e dai primi database. Qualcosa può cambiare al lancio. Alcuni giocatori hanno cambiato squadra rispetto a FC 26.

## Il concetto chiave: la velocità comanda

Dalla beta è emerso chiaro: su FC 27 la **velocità** è la cosa più importante. Explosive e controlled battono i lenti, e i giocatori veloci, agili, che sanno skillare, volano. Per questo la squadra è costruita su **giocatori rapidi con un buon body type**, non sui numeri più alti in assoluto. E occhio: alcune carte costeranno tantissimo i primi giorni (poi caleranno quando si spacchettano), altre saranno subito economiche.

## Il portiere

- **Courtois** *(min 1:56)* — il classico portiere forte a inizio anno, affidabile, con la sua stazza. Nella beta i portieri non erano clamorosi, ma lui resta il più sicuro su cui puntare.

## La difesa

- **Marco Palestra, terzino destro** *(2:19)* — 78 di overall ma **90 di velocità** e 1,86 m di body type. Su FC 27 è molto più veloce che su FC 26: una starter economica ottima.
- **Raúl Asensio, centrale** *(3:20)* — con un **+10 di velocità** (84) e un buon fisico. Usatelo da difensore centrale: su FC 27 la velocità dietro conta tantissimo.
- **Ibáñez, centrale** *(3:47)* — 83 di overall, 83 in difesa, 86 di fisico. Più forte e più caro, può essere la bella sorpresa del reparto.
- **Josep Chavarría, terzino sinistro** *(2:52)* — passato al Chelsea, 79 di overall e **86 di velocità**. Spagnolo, facile da linkare, ottimo come starter.

## Il centrocampo

- **Éderson** *(4:47)* — 82 di overall, uno di quelli che uso sempre a inizio anno. Equilibrio e presenza.
- **Khéphren Thuram** *(5:11)* — 1,92 m, forte in fase difensiva. Da starter serve uno così, fisico e presente: sarà chip e molto interessante.

## Gli esterni

- **Victor Muñoz** *(4:10)* — passato al Liverpool, **94 di velocità**, explosive. Un fulmine: la piccola sorpresa che darà tanto fastidio, con una carta molto forte.
- **Nico Williams** *(4:34)* — explosive, 1,81 m, cinque stelle di piede debole. Fortissimo a inizio anno, costerà parecchio ma è fenomenale.

## L'attacco

- **Donyell Malen** *(5:53)* — per me **il più forte di tutti** come starter: 83 di tiro, 86 di velocità, 85 di dribbling, quattro stelle piede debole e quattro skill. All'inizio un tiro così pesa tantissimo.
- **Openda** *(5:29)* — ex Lione, ha avuto un downgrade ma resta un motorino da **95 di velocità**, corre senza sosta. Un classico bulldozer da inizio anno.

## Perché questa squadra

Non ho scelto i nomi più grossi, ma i giocatori con il miglior rapporto **prestazioni in campo / prezzo** per la prima Weekend League. Tutti veloci, con body type adatto al ruolo, facili da linkare e in gran parte economici. È la stessa logica che vi ho spiegato nell'articolo su [come costruire una starter squad senza bruciare crediti](/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti): partire forte spendendo poco, e tenere i crediti per gli upgrade.

Piccola nota per i tifosi: tra questi ci sono anche **ex Juventini** (Openda e Thuram), se vi fa piacere o vi rode.

## Il consiglio del coach

La squadra vi mette in condizione, ma le partite le vincete voi: su FC 27, con la difesa più manuale, conterà **come giocate** più che l'overall delle carte. Da **ottobre riparto con il coaching**: se volete arrivare pronti alla prima Weekend League, è il momento giusto per lavorarci.

Continua qui: [come cambia il gameplay dalla beta](/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi), [i rating ufficiali](/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo) e [la Web App FC 27](/newsletter/webapp-fc-27-data-uscita-checklist).`,
    en: {
      title: "The Best Starter Squad for FC 27: The Budget Team for Your First Weekend League",
      description:
        "My starter squad for EA FC 27: eleven cheap, usable players, a 4-4-2, all chosen for pace (the most important thing in the beta). Who to buy and why, with ratings.",
      category: "Guide",
      dateLabel: "September 8, 2026",
      heroAlt:
        "The best starter squad for EA FC 27: the budget 4-4-2 for your first Weekend League",
      excerpt:
        "My starter squad for FC 27: cheap, usable by everyone, in a 4-4-2 and built on pace. Who to buy line by line and why, with the ratings and the video timestamps.",
      body: `I know you are all wondering what the best team to start on EA FC 27 will be. In this article, which goes with the video above, I clear up every doubt. It is a **squad anyone can use**, not full of expensive names: perfect for your **first Weekend League**. The formation I recommend is the **4-4-2** (or the narrow 4-1-2-2).

> ⚠️ Ratings are the ones expected for FC 27, partly from the beta and early databases. Some may change at launch. A few players changed clubs since FC 26.

## The key idea: pace rules

The beta made it clear: on FC 27 **pace** is the most important thing. Explosive and controlled beat the slow ones, and fast, agile players who can skill fly. That is why this squad is built on **fast players with a good body type**, not on the highest raw numbers. And note: some cards will cost a lot in the first days (then drop as they get packed), others will be cheap right away.

## Goalkeeper

- **Courtois** *(1:56)* — the classic strong early-year keeper, reliable, with his frame. In the beta keepers were not amazing, but he stays the safest bet.

## Defense

- **Marco Palestra, right-back** *(2:19)* — 78 overall but **90 pace** and a 1.86m body type. On FC 27 he is much faster than on FC 26: a great budget starter.
- **Raúl Asensio, centre-back** *(3:20)* — with a **+10 pace** (84) and a good physique. Use him at CB: on FC 27 pace at the back matters a lot.
- **Ibáñez, centre-back** *(3:47)* — 83 overall, 83 defending, 86 physical. Stronger and pricier, could be the surprise of the line.
- **Josep Chavarría, left-back** *(2:52)* — moved to Chelsea, 79 overall and **86 pace**. Spanish, easy to link, a great starter.

## Midfield

- **Éderson** *(4:47)* — 82 overall, one I always use early in the year. Balance and presence.
- **Khéphren Thuram** *(5:11)* — 1.92m, strong defensively. As a starter you need one like this, physical and present: he will be cheap and very interesting.

## Wingers

- **Victor Muñoz** *(4:10)* — moved to Liverpool, **94 pace**, explosive. A rocket: the little surprise that will cause a lot of trouble, with a very strong card.
- **Nico Williams** *(4:34)* — explosive, 1.81m, five-star weak foot. Very strong early on, he will cost a fair bit but he is phenomenal.

## Attack

- **Donyell Malen** *(5:53)* — for me **the strongest of all** as a starter: 83 shooting, 86 pace, 85 dribbling, four-star weak foot and four-star skills. Early on, shooting like that weighs a ton.
- **Openda** *(5:29)* — ex Lyon, he took a downgrade but stays a motor with **95 pace**, running non-stop. A classic early-year bulldozer.

## Why this squad

I did not pick the biggest names, but the players with the best **on-pitch performance to price** ratio for the first Weekend League. All fast, with a body type suited to the role, easy to link and mostly cheap. It is the same logic I explained in the article on [building a starter squad without burning coins](/en/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti): start strong spending little, and keep coins for upgrades.

A small note for the fans: there are some **ex-Juventus** players here too (Openda and Thuram), if that pleases or annoys you.

## The coach's take

The squad sets you up, but you win the games: on FC 27, with more manual defending, **how you play** will matter more than the cards' overall. From **October I am back with coaching**: if you want to arrive ready for the first Weekend League, now is the time to work on it.

More here: [how the gameplay changes from the beta](/en/newsletter/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi), [the official ratings](/en/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo) and [the FC 27 Web App](/en/newsletter/webapp-fc-27-data-uscita-checklist).`,
    },
  },
  {
    slug: "fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi",
    title: "FC 27, il gameplay dalla beta: difesa manuale e prime settimane durissime (cosa aspettarsi)",
    description:
      "Analisi hands-on del gameplay di EA FC 27 dalla beta: difesa più manuale, CPU passiva, mastino e raddoppio nerfati, nuove corse e filtranti manuali. Cosa aspettarsi al day one, spiegato dal coach.",
    category: "Guida",
    date: "2026-09-08",
    dateLabel: "8 Settembre 2026",
    readingTime: "7 min",
    badge: "GAMEPLAY",
    heroImage: "/img/articles/fc-27-gameplay-beta-difesa-manuale-cosa-aspettarsi-hero.jpg",
    heroAlt:
      "Analisi del gameplay di EA FC 27 dalla beta: difesa manuale e cosa aspettarsi al day one",
    youtubeId: "1vL-SRdlEYM",
    excerpt:
      "La beta è chiusa, ma ho analizzato a fondo il gameplay di FC 27. Difesa più manuale, CPU passiva, nuove corse: com'è davvero con il controller in mano e perché le prime settimane saranno dure.",
    body: `La beta è chiusa, ma ho analizzato a fondo il gameplay di FC 27, anche grazie al footage di un collega estero, visto che la mia beta non posso mostrarla. Ti dico com'è davvero con il controller in mano, non cosa c'è scritto nelle note. Serve a chi vuole fare un acquisto consapevole al day one.

> ⚠️ Tutto quello che leggi qui viene dalla beta, ormai chiusa. EA ha già rilasciato alcune patch notes con piccoli aggiustamenti (nerf al mastino, stili di corsa, player lock). Al lancio il gioco potrebbe uscire un po' diverso.

## Il messaggio chiave: "dovrete imparare"

EA lo ha detto chiaro, sui social e in diretta: FC 27 sarà più manuale e i giocatori dovranno **imparare**, soprattutto in difesa. Hanno anche detto che non faranno patch immediate ogni volta che la gente fatica, come l'anno scorso.

Ci credo poco, sinceramente: FC è un gioco da milioni di persone, deve restare accessibile a chi lavora, ha famiglia, non ha tempo. Ma se mantengono la parola, le prime settimane saranno dure per tutti. Anche per i pro. Anche per me.

## La difesa: più manuale, CPU passiva

È il cuore del cambiamento. Dalla beta:

- **La CPU non ti aiuta più.** Il giocatore non controllato spesso resta fermo, non intercetta, non mette la gamba, non rincorre da solo.
- **Raddoppio nerfato:** sta lontano, passivo, poco utile (forse qualcosa in area).
- **Mastino depotenziato:** niente più "teletrasporto" da dietro. Se sei affiancato bene funziona, se insegui da dietro no.
- **Intercetti buffati:** il raggio con cui il giocatore si allunga sulla palla è aumentato e si nota. Premiato posizionarsi bene sulla linea di passaggio.
- **Contrasti più puliti**, fatti al momento giusto.
- **Più spazi** tra i reparti.

Tradotto: vince chi difende a mano e sa **switchare**. La difesa torna a essere il vero skill gap. Chi sta col mediano 90 minuti e si affida alla CPU soffrirà.

## L'attacco: più facile, ma occhio ai dettagli

Conseguenza diretta: con più spazi, attaccare è più semplice.

- **Inserimenti senza palla migliorati**, i giocatori si muovono con più intelligenza e tengono meglio la posizione (meno fuorigioco automatici sciocchi).
- **L'R1** (il giocatore che ti viene incontro) resta fondamentale: senza, allo switch rischi che l'avversario ti scivoli avanti e rubi palla.
- Attenzione a un **bug della beta**: l'IA offensiva a volte resta "calamitata" alla linea difensiva sbagliata e ti rovina il gol a porta vuota. Segnalato, spero risolto.

## Le nuove opzioni di passaggio

- **Corse curve (trigger runs, L1+R1):** ottima scorciatoia per chi non padroneggia gli inserimenti manuali, ma nella beta spesso venivano male (il giocatore tornava indietro, si allargava). Le sistemeranno, spero senza renderle esagerate.
- **Dai e vai (L1 e poi passaggio):** questo mi è piaciuto tanto, scambi veloci molto efficaci.
- **Le corse con L1 ora si fermano:** niente più maratone infinite di giocatori che attraversano il campo. Cambia parecchio il gioco ad alti livelli.
- **Filtranti più manuali:** serve precisione col triangolo, altrimenti sbagli potenza e direzione. Gli R1 più triangolo restano i più manuali. Nota: per i filtranti alti ora serve il **doppio triangolo** (il doppio X è stato tolto).
- **Nota dolente:** nella beta i filtranti e i lanci **alti** erano troppo forti. Spero li tocchino, altrimenti rischiamo l'ennesimo gioco a palle alte spammate.

## Dribbling e velocità

- La levetta è simile, ma con più spazi e CPU passiva è più facile girarsi e **skillare**.
- Doppio passo più fluido, un filo più veloce in uscita.
- **Nuovo dribbling:** i giocatori con dribbling alto fanno l'animazione di cadere ma restano in piedi (un po' mi preoccupa).
- **Velocità più realistica:** niente speed boost assurdo, ma la corsa non rallenta più come su FC 26, resta fluida. Chi ha spazio e velocità (Mbappé, Yamal e simili) può punire.

## Portieri: la nota dolente

Da tre anni lo dico: sono figurine. Tolto il movimento su FC 26, tanti gol arrivano da lì. Tra tiri forti e portieri deboli, aspettati ancora partite con parecchi gol.

## Cross, colpi di testa e tiri

- **Cross più manuali ma con potenziale:** i colpi di testa sono un po' più precisi. Dopo anni di "non si crossa", quest'anno non lo escludo, soprattutto a livelli medi e in Carriera.
- **Powershot** buoni, forse un filo forti.
- **Tiro a giro incostante**, il driven (rasoterra) sempre ottimo.
- **Piccola comodità:** sui calci da fermo puoi selezionare il ricevitore.

## Il consiglio del coach

Datevi tempo. Lo paragono al salto da FIFA 20 a FIFA 21: cambiò tutto e per settimane fu il panico, poi ci si abituò. Le prime settimane di FC 27 saranno un dramma per la maggioranza, e va bene così, fa parte del processo. Chi sa difendere e switchare partirà avvantaggiato, ma anche i più forti faticheranno all'inizio.

Se compri al day one, compra consapevole: non è un "26.0", la manualità in più si sente. E se vuoi arrivare pronto proprio su quello che conta (la difesa), è esattamente lì che lavoro nel coaching.

Continua qui: [come cambia il gameplay dal reveal](/newsletter/ea-fc-27-gameplay-come-cambia-difesa), [i rating ufficiali](/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo) e [la starter squad senza bruciare crediti](/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti).`,
    en: {
      title: "FC 27 Gameplay From the Beta: Manual Defending and Brutal First Weeks (What to Expect)",
      description:
        "Hands-on analysis of EA FC 27 gameplay from the beta: more manual defending, passive AI, nerfed jockey and second man, new runs and manual through balls. What to expect at day one, from the coach.",
      category: "Guide",
      dateLabel: "September 8, 2026",
      heroAlt:
        "EA FC 27 gameplay analysis from the beta: manual defending and what to expect at day one",
      excerpt:
        "The beta is closed, but I analysed FC 27's gameplay in depth. More manual defending, passive AI, new runs: what it is really like with a controller in hand and why the first weeks will be tough.",
      body: `The beta is closed, but I analysed FC 27's gameplay in depth, also thanks to a foreign colleague's footage, since I cannot show my own beta. I will tell you what it is really like with a controller in hand, not what the notes say. This is for anyone who wants to make an informed day-one purchase.

> ⚠️ Everything here comes from the beta, now closed. EA has already released some patch notes with small tweaks (jockey nerf, run styles, player lock). At launch the game could come out a bit different.

## The key message: "you will have to learn"

EA said it clearly, on social and live: FC 27 will be more manual and players will have to **learn**, especially in defense. They also said they will not patch immediately every time people struggle, like last year.

I honestly doubt it: FC is a game for millions, it has to stay accessible to people who work, have families, lack time. But if they keep their word, the first weeks will be tough for everyone. Even the pros. Even me.

## Defending: more manual, passive AI

This is the heart of the change. From the beta:

- **The AI no longer helps you.** The uncontrolled player often stands still, does not intercept, does not put a leg in, does not chase on its own.
- **Nerfed second man:** it stays far, passive, not very useful (maybe something in the box).
- **Weakened jockey:** no more "teleport" from behind. Alongside your man it works, chasing from behind it does not.
- **Buffed interceptions:** the reach with which a player stretches for the ball is increased and you notice it. Positioning well on the passing lane is rewarded.
- **Cleaner tackles**, made at the right time.
- **More space** between the lines.

Translation: whoever defends manually and can **switch** wins. Defending becomes the real skill gap again. Whoever sits with a holding mid for 90 minutes and relies on the AI will suffer.

## Attacking: easier, but mind the details

Direct consequence: with more space, attacking is easier.

- **Improved off-the-ball runs**, players move more intelligently and hold position better (fewer silly automatic offsides).
- **R1** (the player coming to the ball) stays essential: without it, on a switch the opponent can slip in front and steal the ball.
- Watch a **beta bug**: the attacking AI sometimes stays "magnetised" to the wrong defensive line and ruins your open-goal chance. Reported, hopefully fixed.

## The new passing options

- **Curved runs (trigger runs, L1+R1):** a great shortcut for those who do not master manual runs, but in the beta they often came out badly (the player went back, drifted wide). They will fix them, hopefully without making them overpowered.
- **Give-and-go (L1 then pass):** I liked this a lot, very effective quick exchanges.
- **L1 runs now stop:** no more endless marathons of players crossing the whole pitch. It changes high-level play quite a bit.
- **More manual through balls:** you need precision with triangle, otherwise you miss power and direction. R1 plus triangle stay the most manual. Note: for lofted through balls you now need **double triangle** (double X was removed).
- **Sore point:** in the beta the **lofted** through balls and passes were too strong. I hope they touch them, or we risk another spam-the-high-ball game.

## Dribbling and pace

- The stick feels similar, but with more space and passive AI it is easier to turn and **skill**.
- The double touch is smoother, a touch faster on the exit.
- **New dribbling:** high-dribbling players do the falling animation but stay up (that worries me a little).
- **More realistic pace:** no absurd speed boost, but the run no longer slows down like on FC 26, it stays fluid. Whoever has space and pace (Mbappé, Yamal and co.) can punish.

## Goalkeepers: the sore point

I have said it for three years: they are cardboard. With the movement removed on FC 26, many goals come from there. Between strong shots and weak keepers, expect plenty of goals still.

## Crosses, headers and shots

- **More manual crosses but with potential:** headers are a bit more precise. After years of "do not cross", this year I would not rule it out, especially at mid levels and in Career.
- **Powershots** good, maybe a touch strong.
- **Finesse shot inconsistent**, the driven (low) shot always great.
- **Small convenience:** on set pieces you can select the receiver.

## The coach's take

Give yourself time. I compare it to the jump from FIFA 20 to FIFA 21: everything changed and for weeks it was panic, then people adjusted. The first weeks of FC 27 will be a drama for most, and that is fine, it is part of the process. Whoever can defend and switch starts ahead, but even the strongest will struggle early.

If you buy at day one, buy informed: it is not a "26.0", the extra manual feel is real. And if you want to arrive ready on what matters most (defending), that is exactly what I work on in coaching.

More here: [how the gameplay changes from the reveal](/en/newsletter/ea-fc-27-gameplay-come-cambia-difesa), [the official ratings](/en/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo) and [the starter squad without burning coins](/en/newsletter/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti).`,
    },
  },
  {
    slug: "starter-squad-fc-27-come-costruirla-senza-bruciare-crediti",
    title: "Starter squad FC 27: come costruirla senza bruciare crediti (la strategia)",
    description:
      "Come costruire una starter squad intelligente su EA FC 27: evita l'hype e la Premier League, cerca valore in Saudi League, Serie A e Liga F, gioca untradeable e proteggi i crediti nelle prime settimane.",
    category: "Guida",
    date: "2026-09-07",
    dateLabel: "7 Settembre 2026",
    readingTime: "6 min",
    badge: "FC 27",
    heroImage: "/img/articles/starter-squad-fc-27-come-costruirla-senza-bruciare-crediti-hero.jpg",
    heroAlt:
      "Come costruire una starter squad economica su EA FC 27 senza bruciare crediti nelle prime settimane",
    excerpt:
      "All'uscita di FC 27 l'errore numero uno è buttarsi sulle carte hype. Ti spiego come costruire una starter squad intelligente che ti diverte e protegge i crediti. Da gestore di capitale, non da collezionista.",
    body: `L'errore numero uno all'uscita di FC 27 è buttarsi sulle carte più hype e ritrovarsi con metà crediti in una settimana. Ti spiego come costruire una starter squad intelligente, che ti fa divertire e ti protegge il portafoglio nelle prime settimane. È un ragionamento più da gestore di capitale che da collezionista, e riprende un'ottima analisi di **Nate (The FUT Accountant)**, con il mio parere da coach.

## L'idea di fondo

Una buona starter squad non deve avere i giocatori più forti o più meta. Deve avere: carte **usabili e competitive**, stat adatte al gameplay, **costo basso** e soprattutto **poco rischio di svalutazione**. Il mercato dei primi giorni è volatile: l'obiettivo numero uno è proteggere i crediti.

## 1. Non comprare subito le carte più "meta"

Le carte più desiderate nei primi giorni sono **sovrapprezzate dall'hype**. Esempio storico: in FC 26 Marmoush partì a circa 80k e in due settimane e mezzo crollò verso i 22k, perché da carta 84 usciva spesso dai pacchetti e arrivavano alternative migliori. Stesso copione per Rashford ed Ekitiké.

Non sono carte cattive: sono care per l'hype. Ma se la paghi 80k e dopo una settimana vale 30k, hai bruciato una fetta enorme del tuo capitale iniziale. Su FC 27 lo stesso rischio riguarderà i nomi più chiacchierati (Barcola, per esempio, è dato in odore di prezzi altissimi al lancio).

## 2. Evita la Premier League all'inizio

Esiste una vera **"Premier League tax"**: la stessa qualità costa molto di più solo perché è il campionato più popolare. La mossa furba è cercare stat simili in campionati meno gettonati. Tre miniere d'oro:

- **Saudi League:** tante carte forti a meno (Theo Hernández, Simakan, Reijnders, Diaby). Per un'ala conta velocità e dribbling, non il resto: la prendi a una frazione della Premier.
- **Serie A:** storicamente ottima per squadre economiche (Malen, Dybala, Pulisic). Pulisic con 5 stelle di piede debole e più ruoli è il tipo di colpo perfetto.
- **Liga F** (il femminile spagnolo): il campionato più sottovalutato, gemme velocissime anche a 2-5k (Vicky López, Kika Nazareth, Rosa Márquez). Ottime su fascia, centrocampo e attacco, meno su centrali difensive e portieri.

## 3. Non comprare la squadra durante la Web App

Sulla Web App il mercato è distorto: pochi pacchetti aperti, poca offerta, prezzi gonfiati. Quando esce il gioco vero, migliaia di persone aprono pacchetti e il prezzo delle carte medio-basse **crolla**. Resisti alla tentazione di comprare solo perché "non c'è altro da fare": aspetta l'accesso al gioco e paghi gli stessi giocatori molto meno. (Sulle date della Web App ti ho spiegato tutto qui: [Web App FC 27](/newsletter/webapp-fc-27-data-uscita-checklist).)

## 4. Vai il più possibile di "untradeable" (first owner)

Nei primi momenti: gioca con la rosa base (anche bronzi e argenti), fai qualche Squad Battles facile e le modalità che danno premi, apri i primi pacchetti e guarda quali **non scambiabili** trovi. Poi decidi la squadra.

Un giocatore trovato non scambiabile **non ti può far perdere crediti**, perché non l'hai comprato. Se metà squadra è untradeable, il rischio economico crolla. E capita spesso che una carta trovata a caso sia molto più forte in game di quanto sembri: è anche la parte più divertente, scoprire le "hidden gem".

## 5. Se ti girano bene i crediti, punta su carte rare e di rating alto

Se nei primi giorni accumuli parecchi crediti, meglio investirli in carte **davvero rare e forti** (Icone, Heroes, gold top) che in tante starter sovrapprezzate. FC 27 potrebbe avere un mercato iniziale più sano: EA ha annunciato più ricompense scambiabili, più pacchetti e più crediti giocando.

La logica: all'inizio pochi possono permettersi le top, poi la gente accumula crediti, la domanda per le carte elite sale e, se l'offerta resta limitata, il prezzo sale (esempio storico: Son in FIFA 22, da circa 255k a 315k). Attenzione però: il **market crash** arriva sempre, di solito tra ottobre e novembre, e stavolta c'è pure GTA 6 di mezzo. Quindi non "per sempre", ma le prime settimane possono premiare le elite.

## Pianifica, ma non vincolarti

Progettare la squadra va benissimo: guarda i database, studia i link tra campionati, immagina le alternative economiche. Così, appena trovi un untradeable, sai subito con chi linkarlo e come tenere la chemistry. La pianificazione è positiva, legarsi troppo presto a una squadra costosa no.

## La filosofia in una frase

Meglio una squadra da **30-40k** che perde pochi crediti e ti fa accumulare capitale, che una starter da **150-300k** piena di carte "meta" che dopo due settimane vale una frazione. All'inizio di FC 27 comportati da gestore di capitale, non da collezionista.

## Il consiglio del coach

Aggiungo la mia: la squadra non ti fa vincere le partite, te le fa vincere il **come giochi**. Nelle prime settimane investi sui fondamentali (te ne ho parlato nel pezzo sul [gameplay](/newsletter/ea-fc-27-gameplay-come-cambia-difesa)) e tieni i crediti. Chi arriva a novembre con capitale E manico, domina.

Continua qui: [i rating ufficiali](/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo), [Web App FC 27](/newsletter/webapp-fc-27-data-uscita-checklist) e [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "FC 27 Starter Squad: How to Build It Without Burning Coins (the Strategy)",
      description:
        "How to build a smart starter squad on EA FC 27: avoid the hype and the Premier League, find value in the Saudi League, Serie A and Liga F, go untradeable and protect your coins in the first weeks.",
      category: "Guide",
      dateLabel: "September 7, 2026",
      heroAlt:
        "How to build a budget starter squad on EA FC 27 without burning coins in the first weeks",
      excerpt:
        "At FC 27 launch the number one mistake is jumping on hype cards. Here is how to build a smart starter squad that is fun and protects your coins. Like a capital manager, not a collector.",
      body: `The number one mistake at FC 27 launch is jumping on the most hyped cards and ending up with half your coins gone in a week. Here is how to build a smart starter squad, one that is fun and protects your wallet in the first weeks. It is more the mindset of a capital manager than a collector, and it builds on a great analysis by **Nate (The FUT Accountant)**, with my coach's take.

## The core idea

A good starter squad does not need the strongest or most meta players. It needs: **usable, competitive** cards, stats suited to the gameplay, a **low cost** and above all **little devaluation risk**. The early market is volatile: goal number one is protecting your coins.

## 1. Do not buy the most "meta" cards right away

The most wanted cards in the first days are **overpriced by hype**. Historic example: in FC 26 Marmoush started around 80k and within two and a half weeks crashed toward 22k, because as an 84 he was pulled often from packs and better alternatives arrived. Same script for Rashford and Ekitiké.

They are not bad cards: they are expensive because of hype. But if you pay 80k and a week later it is worth 30k, you have burned a huge chunk of your starting capital. On FC 27 the same risk hits the most talked-about names (Barcola, for one, is tipped for very high launch prices).

## 2. Avoid the Premier League early

There is a real **"Premier League tax"**: the same quality costs far more just because it is the most popular league. The smart move is finding similar stats in less popular leagues. Three goldmines:

- **Saudi League:** many strong cards for less (Theo Hernández, Simakan, Reijnders, Diaby). For a winger, pace and dribbling matter, not the rest: you get it for a fraction of the Premier price.
- **Serie A:** historically great for budget squads (Malen, Dybala, Pulisic). Pulisic with a 5-star weak foot and multiple positions is the perfect kind of buy.
- **Liga F** (Spain's women's league): the most underrated league, blazing-fast gems even at 2-5k (Vicky López, Kika Nazareth, Rosa Márquez). Great on the wing, in midfield and attack, less so for centre-backs and keepers.

## 3. Do not buy your squad during the Web App

On the Web App the market is distorted: few packs opened, low supply, inflated prices. When the full game drops, thousands open packs and the price of mid-to-low cards **crashes**. Resist the urge to buy just because "there is nothing else to do": wait for game access and pay much less for the same players. (I explained the Web App dates here: [FC 27 Web App](/en/newsletter/webapp-fc-27-data-uscita-checklist).)

## 4. Go untradeable as much as possible (first owner)

In the first moments: play with your base squad (bronzes and silvers too), do a few easy Squad Battles and the modes that give rewards, open your first packs and see which **untradeable** players you find. Then decide the squad.

An untradeable player **cannot lose you coins**, because you did not buy him. If half your squad is untradeable, the economic risk collapses. And often a card you find by chance is far stronger in game than it looks: it is also the most fun part, discovering the hidden gems.

## 5. If you have plenty of coins, look at rare, high-rated cards

If you stack up a lot of coins early, better to invest them in **truly rare, strong** cards (Icons, Heroes, top golds) than in many overpriced starters. FC 27 could have a healthier early market: EA announced more tradeable rewards, more packs and more coins from playing.

The logic: early on few can afford the top cards, then people stack coins, demand for elite cards rises, and if supply stays limited the price rises (historic example: Son in FIFA 22, from about 255k to 315k). Careful though: the **market crash** always comes, usually between October and November, and this time GTA 6 is in the mix too. So not "forever", but the first weeks can reward the elites.

## Plan, but do not lock yourself in

Designing your squad is great: browse the databases, study the links between leagues, imagine the budget alternatives. That way, the moment you find an untradeable, you know who to link him with and how to keep chemistry. Planning is good, committing too early to an expensive squad is not.

## The philosophy in one sentence

Better a 30-40k squad that loses few coins and lets you stack capital, than a 150-300k starter full of "meta" cards that is worth a fraction two weeks later. Early in FC 27, act like a capital manager, not a collector.

## The coach's take

Let me add mine: the squad does not win you games, **how you play** does. In the first weeks invest in the fundamentals (I covered them in the [gameplay piece](/en/newsletter/ea-fc-27-gameplay-come-cambia-difesa)) and keep your coins. Whoever reaches November with capital AND skill dominates.

More here: [the official ratings](/en/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo), [FC 27 Web App](/en/newsletter/webapp-fc-27-data-uscita-checklist) and [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "webapp-fc-27-data-uscita-checklist",
    title: "Web App FC 27: quando esce, chi può entrare e la checklist del primo giorno",
    description:
      "La Web App di EA FC 27 esce il 16 settembre: date, il requisito che taglia fuori molti e la checklist del coach per costruire crediti dal primo giorno, prima di tutti gli altri.",
    category: "Guida",
    date: "2026-09-02",
    dateLabel: "2 Settembre 2026",
    readingTime: "4 min",
    badge: "WEB APP",
    heroImage: "/img/articles/webapp-fc-27-data-uscita-checklist-hero.jpg",
    heroAlt:
      "Web App EA FC 27: data d'uscita, requisiti d'accesso e checklist del primo giorno per Ultimate Team",
    excerpt:
      "La Web App di FC 27 esce il 16 settembre. Le date, il requisito che spiazza molti e la checklist del coach per partire col vantaggio del primo giorno su Ultimate Team.",
    body: `Il primo momento vero di FC 27 non è il 25, è il **16 settembre** con la Web App. È lì che si costruisce il vantaggio del primo giorno, mentre gli altri devono ancora accendere la console. Ti do le date, chi può entrare (occhio a un requisito che taglia fuori tanta gente) e la checklist per partire col piede giusto.

## Le date che contano

- **Web App:** 16 settembre, ore 20:00 (CET).
- **Companion App** (da telefono): 17 settembre, ore 20:00.
- **Early access** (Ultimate e Ultimate+): 18 settembre.
- **Uscita mondiale:** 25 settembre.

## Chi può entrare il primo giorno (il requisito che spiazza)

Per usare la Web App dal giorno uno servono due cose:

- Aver **creato un club Ultimate Team su FC 26 prima del 1° agosto 2026**.
- Un **account EA pulito**: niente ban, blocchi al mercato o richiami dalla stagione precedente.

Se non hai un club FC 26 idoneo, dovrai aspettare l'accesso al gioco vero e proprio. Controlla adesso la tua situazione, non il 16.

## Web App o Companion: che differenza c'è

La **Web App** si apre dal browser del PC, la **Companion** dal telefono (esce un giorno dopo). Da entrambe gestisci club, mercato e SBC **senza avere il gioco aperto**. Sembra un dettaglio, è oro: mentre gli altri dormono, tu stai già facendo crediti.

## La checklist del primo giorno (da coach)

1. **Riscatta** i bonus preorder e i pacchetti di benvenuto.
2. **Fai le SBC starter**: crediti e giocatori quasi gratis, sono le più convenienti dell'anno.
3. **Apri i pacchetti con il mercato ancora "vergine"**: i prezzi iniziali ballano, si compra e si rivende bene.
4. **Non buttare via nulla**: con la nuova Gallery anche le carte scarse servono a completare i set.
5. **Inizia il trading leggero**: nei primi giorni si fanno i crediti più facili di tutta la stagione.

## Il consiglio del coach

La Web App vale più di mezza giornata di gioco. Chi la sfrutta dal **16** arriva all'early access del **18** con un tesoretto e una rosa già avviata, mentre gli altri partono da zero. È il primo vantaggio concreto del ciclo: non sprecarlo.

Continua qui: [i rating ufficiali](/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo), [tutte le novità di Ultimate Team](/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve) e [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "FC 27 Web App: Release Date, Who Can Log In and the Day-One Checklist",
      description:
        "The EA FC 27 Web App drops September 16: dates, the requirement that locks many out, and the coach's checklist to build coins from day one, before everyone else.",
      category: "Guide",
      dateLabel: "September 2, 2026",
      heroAlt:
        "EA FC 27 Web App: release date, access requirements and the day-one Ultimate Team checklist",
      excerpt:
        "The FC 27 Web App drops September 16. The dates, the requirement that catches many out, and the coach's checklist to start with a day-one edge on Ultimate Team.",
      body: `The first real moment of FC 27 is not the 25th, it is **September 16** with the Web App. That is where the day-one edge is built, while others still have to turn their console on. Here are the dates, who can log in (watch a requirement that locks a lot of people out) and the checklist to start on the right foot.

## The dates that matter

- **Web App:** September 16, 8:00 PM (CET).
- **Companion App** (mobile): September 17, 8:00 PM.
- **Early access** (Ultimate and Ultimate+): September 18.
- **Worldwide release:** September 25.

## Who can log in day one (the requirement that catches people out)

To use the Web App from day one you need two things:

- Having **created an Ultimate Team club on FC 26 before August 1, 2026**.
- A **clean EA account**: no bans, transfer market locks or warnings from last season.

If you do not have an eligible FC 26 club, you will have to wait for full game access. Check your situation now, not on the 16th.

## Web App or Companion: what is the difference

The **Web App** opens in your PC browser, the **Companion** on your phone (one day later). From both you manage your club, market and SBCs **without the game running**. It sounds minor, it is gold: while others sleep, you are already making coins.

## The day-one checklist (coach's version)

1. **Redeem** your pre-order bonuses and welcome packs.
2. **Do the starter SBCs**: near-free coins and players, the best value of the year.
3. **Open packs with the market still "fresh"**: early prices swing, you buy and resell well.
4. **Do not dump anything**: with the new Gallery even weak cards help complete sets.
5. **Start light trading**: the first days bring the easiest coins of the whole season.

## The coach's take

The Web App is worth more than half a day of playing. Whoever uses it from the **16th** reaches early access on the **18th** with a war chest and a squad already going, while others start from zero. It is the first concrete edge of the cycle: do not waste it.

More here: [the official ratings](/en/newsletter/ea-fc-27-rating-migliori-giocatori-per-ruolo), [everything new in Ultimate Team](/en/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve) and [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "ea-fc-27-rating-migliori-giocatori-per-ruolo",
    title: "Rating EA FC 27: i migliori giocatori per ruolo (e chi comprare davvero)",
    description:
      "I rating ufficiali di EA FC 27: Mbappé e Haaland 91, il gruppone dei 90 e i migliori per ruolo. La lista completa e il parere del coach su chi conta davvero in campo.",
    category: "News",
    date: "2026-09-01",
    dateLabel: "1 Settembre 2026",
    readingTime: "5 min",
    badge: "RATINGS",
    heroImage: "/img/articles/ea-fc-27-rating-migliori-giocatori-per-ruolo-hero-v2.jpg",
    heroAlt:
      "I rating ufficiali di EA FC 27: Mbappé e Haaland 91 e i migliori giocatori per ruolo",
    excerpt:
      "Rating ufficiali di FC 27: Mbappé e Haaland 91, il gruppo dei 90 con le sorprese Yamal, Olise e Vitinha. I migliori per ruolo e il parere del coach su chi vale davvero in campo.",
    body: `EA ha svelato i rating ufficiali di FC 27: oltre 21.000 giocatori nel database, che puoi consultare per intero sul [sito ufficiale EA](https://www.ea.com/it/games/ea-sports-fc/ratings). Ti riassumo i migliori per ruolo e, come sempre, ci metto il parere da coach, perché l'overall è solo un numero: quello che conta in campo è un'altra cosa.

## I due numeri uno: 91

In cima al gioco ci sono due nomi, entrambi **91 di overall**:

- **Kylian Mbappé** (la cover star)
- **Erling Haaland**

## Il gruppone dei 90

Subito sotto, un blocco fittissimo di fenomeni a **90**:

- **Rodri, Vitinha, Pedri, Jude Bellingham** (centrocampo)
- **Harry Kane** (punta)
- **Ousmane Dembélé, Michael Olise, Lamine Yamal** (esterni)
- **Thibaut Courtois** (portiere)

La cosa che salta all'occhio: **Yamal, Olise e Vitinha a 90**, cioè nello stesso gruppo di Rodri, Kane, Pedri e Bellingham. Segnale di dove EA vede il futuro del gioco.

## I 89 e gli 88 (dove trovi i colpi)

- **89:** Gabriel, Donnarumma, Bruno Fernandes, Kvaratskhelia, Willian Pacho, Vinícius Júnior, e ancora **Lionel Messi**.
- **88:** Oblak, Declan Rice, Saliba, Van Dijk, Hakimi, Kimmich, Luis Díaz.

Questa è la fascia più interessante per chi gioca Ultimate Team: giocatori fortissimi che costeranno molto meno dei 90-91.

## I migliori per ruolo (uomini)

- **Attaccanti:** Haaland (91) davanti a tutti, poi Kane (90). Dietro, occhio a Isak e Gyökeres.
- **Ali e trequarti:** Mbappé (91), poi Dembélé, Olise, Yamal, Vinícius, Kvaratskhelia.
- **Centrocampo:** Rodri, Vitinha, Pedri, Bellingham (90), poi Bruno Fernandes (89) e Rice (88).
- **Difesa:** Gabriel (89) guida i centrali, con Saliba e Van Dijk (88). Terzini: Hakimi (88).
- **Portieri:** Courtois (90), poi Donnarumma (89) e Oblak (88).

## Il femminile

- **Alexia Putellas** resta la numero uno a **91**.
- Subito dietro **Aitana Bonmatí** e **Khadija Shaw** a **90**, poi **Mariona** a **89**.

## Il parere del coach

Attenzione, qui sta il punto che gli altri non ti dicono: **l'overall non ti fa vincere le partite.** Su FC 27, con la power curve più lenta di cui abbiamo parlato, all'inizio contano ancora di più due cose:

1. **I PlayStyle+ giusti per il ruolo**, non l'overall. Un attaccante 84 con i PlayStyle giusti ti rende più di un 88 senza.
2. **Le stat che servono a quel ruolo:** un difensore lo scegli per intercetto e fisico, non per il numerone; un'ala per accelerazione e dribbling.

Quindi non buttarti sui 90-91 solo perché sono in cima alla lista. A inizio ciclo il valore vero è nella fascia **86-89**: giocatori fortissimi, con i PlayStyle giusti, a un prezzo umano. Quelli ti fanno partire avanti senza svuotare il club.

Continua qui: [tutte le novità di Ultimate Team](/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve), [come cambia il gameplay](/newsletter/ea-fc-27-gameplay-come-cambia-difesa) e [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "EA FC 27 Ratings: The Best Players by Position (and Who to Actually Buy)",
      description:
        "The official EA FC 27 ratings: Mbappé and Haaland at 91, the group of 90s and the best by position. Full list and the coach's take on who really matters on the pitch.",
      category: "News",
      dateLabel: "September 1, 2026",
      heroAlt:
        "The official EA FC 27 ratings: Mbappé and Haaland at 91 and the best players by position",
      excerpt:
        "FC 27 official ratings: Mbappé and Haaland at 91, the 90 group with surprises Yamal, Olise and Vitinha. The best by position and the coach's take on who truly matters.",
      body: `EA has revealed the official FC 27 ratings: over 21,000 players in the database, which you can browse in full on the [official EA site](https://www.ea.com/games/ea-sports-fc/ratings). Here is a summary of the best by position and, as always, the coach's take, because overall is just a number: what matters on the pitch is something else.

## The two number ones: 91

At the top of the game are two names, both **91 overall**:

- **Kylian Mbappé** (the cover star)
- **Erling Haaland**

## The pack of 90s

Right below, a dense block of stars at **90**:

- **Rodri, Vitinha, Pedri, Jude Bellingham** (midfield)
- **Harry Kane** (striker)
- **Ousmane Dembélé, Michael Olise, Lamine Yamal** (wingers)
- **Thibaut Courtois** (goalkeeper)

What stands out: **Yamal, Olise and Vitinha at 90**, in the same group as Rodri, Kane, Pedri and Bellingham. A sign of where EA sees the game heading.

## The 89s and 88s (where the deals are)

- **89:** Gabriel, Donnarumma, Bruno Fernandes, Kvaratskhelia, Willian Pacho, Vinícius Júnior, and still **Lionel Messi**.
- **88:** Oblak, Declan Rice, Saliba, Van Dijk, Hakimi, Kimmich, Luis Díaz.

This is the most interesting tier for Ultimate Team: elite players who will cost far less than the 90-91s.

## The best by position (men)

- **Strikers:** Haaland (91) ahead of everyone, then Kane (90). Behind them, watch Isak and Gyökeres.
- **Wingers and playmakers:** Mbappé (91), then Dembélé, Olise, Yamal, Vinícius, Kvaratskhelia.
- **Midfield:** Rodri, Vitinha, Pedri, Bellingham (90), then Bruno Fernandes (89) and Rice (88).
- **Defense:** Gabriel (89) leads the centre-backs, with Saliba and Van Dijk (88). Full-backs: Hakimi (88).
- **Goalkeepers:** Courtois (90), then Donnarumma (89) and Oblak (88).

## The women's game

- **Alexia Putellas** stays number one at **91**.
- Right behind, **Aitana Bonmatí** and **Khadija Shaw** at **90**, then **Mariona** at **89**.

## The coach's take

Careful, here is the point others do not tell you: **overall does not win you games.** On FC 27, with the slower power curve we talked about, two things matter even more early on:

1. **The right PlayStyle+ for the role**, not the overall. An 84 striker with the right PlayStyles beats an 88 without them.
2. **The stats that role needs:** you pick a defender for interceptions and physicality, not the big number; a winger for acceleration and dribbling.

So do not jump on the 90-91s just because they top the list. Early in the cycle the real value is in the **86-89** tier: elite players, with the right PlayStyles, at a human price. Those get you ahead without emptying your club.

More here: [everything new in Ultimate Team](/en/newsletter/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve), [how the gameplay changes](/en/newsletter/ea-fc-27-gameplay-come-cambia-difesa) and [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve",
    title: "EA FC 27 Ultimate Team: tutte le novità (Gallery, SBC a punti, EVO Pathways e power curve)",
    description:
      "Come cambia Ultimate Team su EA FC 27: la Gallery, le SBC a punteggio, le EVO Pathways, la power curve più lenta, i token e la trasparenza in Rivals e Champions. Guida completa e parere del coach.",
    category: "Guida",
    date: "2026-08-03",
    dateLabel: "3 Agosto 2026",
    readingTime: "7 min",
    badge: "FC 27",
    heroImage: "/img/articles/ea-fc-27-ultimate-team-novita-gallery-sbc-power-curve-hero.jpg",
    heroAlt:
      "Le novità di Ultimate Team su EA FC 27: Gallery, SBC a punteggio, EVO Pathways e power curve",
    excerpt:
      "Gallery, SBC a punteggio, EVO Pathways, power curve più lenta, token e trasparenza online: tutto quello che sappiamo su come cambia Ultimate Team in FC 27, con il parere del coach.",
    body: `Dopo il reveal stanno uscendo i dettagli veri su come cambia Ultimate Team in FC 27. Ho messo insieme tutto quello che sappiamo finora, tra pitch notes, trailer e i chiarimenti della community, e ci aggiungo il mio parere da coach: cosa ti conviene sapere prima di partire.

> ⚠️ Alcune cose sono confermate da EA, altre arrivano da analisi e vanno prese con il condizionale finché non escono le note ufficiali di lancio.

## 1. La Gallery: il collezionismo torna a contare

La **Gallery** registra le carte passate almeno una volta dal tuo club. La cosa importante: anche se poi **vendi la carta o la usi in una SBC**, il progresso resta. Completi set durante l'anno per ricompense sempre migliori.

- Le carte **primo proprietario** (prese dai pacchetti) valgono più di quelle comprate sul mercato, ma entrambe contano.
- È collegata alle nuove carte **olografiche** (normali e "pristine", più rare, con una firma stilizzata).

**Il parere del coach:** bella idea, ridà senso a tenere e aprire pacchetti. Anche una carta apparentemente inutile può servirti a completare un set. Da adesso, pensaci due volte prima di scartare tutto.

## 2. SBC a punteggio: cambia come si buildano

Ogni carta avrà un **punteggio** (basato su valutazione e rarità). Per molte SBC non servirà più la media precisa o le combinazioni obbligate 87/88/89: basterà **raggiungere il punteggio richiesto**. Una stessa sfida si potrà chiudere in due modi opposti: **tante carte basse** (anche bronzi) oppure **poche carte alte**.

Conseguenza sul mercato: i prezzi delle soluzioni diventano meno prevedibili. Anche bronzi, argenti e special "secondarie" potrebbero acquistare valore all'improvviso.

**Il parere del coach:** è il cambiamento più interessante per chi ama l'economia del gioco. L'inizio di FC 27 sarà una manna per i trader: chi capisce prima il rapporto **costo/punti** risparmia (e guadagna) tanto.

## 3. EVO Pathways: Evoluzioni con percorsi a scelta

Le Evoluzioni potranno avere **più percorsi**. La stessa EVO trasforma un giocatore in direzioni diverse: un percorso più offensivo (dribbling, velocità, ruolo da ala), un altro più difensivo (consapevolezza difensiva, accelerazione, stile da terzino).

**Il parere del coach:** ottimo. Finalmente costruisci la carta che serve alla **tua** squadra e al tuo stile, non quella decisa da EA.

## 4. PlayStyles Lab più limitato (e perché è un bene)

La personalizzazione degli stili sarà **più limitata** rispetto a FC 26. Le carte manterranno di più la loro **identità originale**. Oggi tutti mettono gli stessi PlayStyle+ e gli attaccanti finiscono per assomigliarsi; su FC 27 dovrebbero restare più unici.

**Il parere del coach:** sembra un passo indietro, ma è positivo. Meno giocatori "fotocopia", più varietà in campo. Torna a contare la scelta del giocatore giusto, ed è proprio il tipo di cosa su cui lavoro nel coaching.

## 5. Token: limite giornaliero e rischio FOMO

I token restano, ma nel trailer si vede un possibile limite di **250 al giorno** invece di circa 1.000 a settimana. EA lo spiega come un punto naturale in cui staccare. Il rischio però è l'opposto: un tetto **giornaliero** ti fa sentire in colpa ogni giorno che salti.

**Il parere del coach:** dipende tutto dai **prezzi nel token store**. Se le ricompense costano tanto, il limite quotidiano crea più FOMO, non meno. Da tenere d'occhio.

## 6. Più ricompense a fine partita

Una parte delle ricompense si sposta alla **fine di ogni singola partita**: più monete, SP, ricompense flessibili e pacchetti scambiabili. Premia il tempo che giochi e mette più crediti in circolo, con un mercato più attivo.

Attenzione: potrebbe essere una **redistribuzione**, con ricompense settimanali di Rivals e Champions più magre. Non per forza un guadagno netto.

## 7. Power curve più lenta (la modifica più importante)

EA vuole ridurre il divario tra carte iniziali ed endgame: circa il **20% più piccolo** rispetto a FC 26. Cosa comporta:

- massimo **3 PlayStyle+** per carta;
- meno PlayStyle nelle prime fasi;
- aumenti di statistiche più contenuti e **coerenti con il ruolo** (attaccanti sull'offensiva, difensori sulla difensiva);
- niente carte complete "Gullit Gang" già nei primi mesi.

L'idea è darti più tempo per goderti una carta prima che diventi obsoleta. Aspettati **EVO da +1/+2**, SBC con miglioramenti minimi e **promo meno aggressive**.

**Il parere del coach:** è la cosa che mi piace di più. Una progressione più lenta rende il gioco più sano e premia chi **sa giocare**, non solo chi ha la carta più gonfiata. All'inizio qualcuno si lamenterà, ma sul lungo periodo è meglio per tutti.

## 8. Meno promo, carte speciali di nuovo preziose

Meno campagne e promozioni. Oggi vedi una carta colorata e pensi subito "roba da SBC". Con meno promo, trovare una special nei pacchetti torna a essere un **evento**, e le carte migliori tengono il valore più a lungo.

## 9. Rivals e Champions: più trasparenza

Struttura simile, ma parte delle ricompense arriva **dopo le partite**. La novità più apprezzata: a fine match vedi **info sull'avversario**, la divisione in Rivals e il record in Champions. Capisci meglio contro chi hai perso, e diventano visibili eventuali problemi di matchmaking.

**Il parere del coach:** piccola cosa, ma di qualità. Aiuta a leggere le sconfitte con più lucidità, invece di prendersela col gioco.

## Il verdetto (mio, e non solo)

Tante modifiche buone, ma **nessuna "wow"** che ribalta Ultimate Team: sono miglioramenti di sistemi che esistono già, non modalità nuove. E mancano ancora dettagli importanti (la roadmap del live service, le note di lancio).

La direzione però mi piace: **progressione più lenta, collezionismo che conta, economia più flessibile**. Se EA mantiene davvero la power curve controllata, e la comunicazione più costante che ha promesso, FC 27 può essere un ciclo più sano. Lo seguiremo aggiornamento per aggiornamento.

Continua qui: [tutte le novità del reveal](/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali), [come cambia il gameplay](/newsletter/ea-fc-27-gameplay-come-cambia-difesa) e [la comunicazione EA verso FC 27](/newsletter/ea-comunicazione-fc26-trasparenza-fc27).`,
    en: {
      title: "EA FC 27 Ultimate Team: Everything New (Gallery, Points SBCs, EVO Pathways and Power Curve)",
      description:
        "How Ultimate Team changes on EA FC 27: the Gallery, points-based SBCs, EVO Pathways, a slower power curve, tokens and transparency in Rivals and Champions. Full guide and the coach's take.",
      category: "Guide",
      dateLabel: "August 3, 2026",
      heroAlt:
        "EA FC 27 Ultimate Team changes: Gallery, points-based SBCs, EVO Pathways and power curve",
      excerpt:
        "Gallery, points-based SBCs, EVO Pathways, a slower power curve, tokens and online transparency: everything we know about how Ultimate Team changes on FC 27, with the coach's take.",
      body: `After the reveal, the real details on how Ultimate Team changes in FC 27 are coming out. I put together everything we know so far, across pitch notes, the trailer and community clarifications, and I add my take as a coach: what is worth knowing before you start.

> ⚠️ Some things are confirmed by EA, others come from analysis and should be taken with a grain of salt until the official launch notes drop.

## 1. The Gallery: collecting matters again

The **Gallery** logs the cards that have passed through your club at least once. The key part: even if you later **sell the card or use it in an SBC**, the progress stays. You complete sets across the year for better and better rewards.

- **First-owner** cards (pulled from packs) are worth more than ones bought on the market, but both count.
- It ties into the new **holographic** cards (normal and "pristine", rarer, with a stylized signature).

**The coach's take:** nice idea, it gives meaning to keeping and opening packs again. Even a seemingly useless card can help complete a set. From now on, think twice before dumping everything.

## 2. Points-based SBCs: how you build changes

Every card will have a **score** (based on rating and rarity). For many SBCs you will no longer need a precise average or forced 87/88/89 combinations: you just need to **hit the required score**. The same challenge could be completed two opposite ways: **many low cards** (even bronzes) or **a few high cards**.

Market consequence: solution prices become less predictable. Even bronzes, silvers and "secondary" specials could suddenly gain value.

**The coach's take:** it is the most interesting change for anyone who loves the game's economy. The start of FC 27 will be a goldmine for traders: whoever understands the **cost/points** ratio first saves (and earns) a lot.

## 3. EVO Pathways: Evolutions with paths to choose

Evolutions will be able to have **multiple paths**. The same EVO transforms a player in different directions: one more offensive (dribbling, pace, winger role), another more defensive (defensive awareness, acceleration, full-back style).

**The coach's take:** great. You finally build the card **your** squad and your style need, not the one EA decides.

## 4. A more limited PlayStyles Lab (and why it is good)

Style customization will be **more limited** than FC 26. Cards will keep more of their **original identity**. Today everyone slaps on the same PlayStyle+ and attackers end up alike; on FC 27 they should stay more unique.

**The coach's take:** it looks like a step back, but it is a good thing. Fewer "copy-paste" players, more variety on the pitch. Picking the right player matters again, which is exactly what I work on in coaching.

## 5. Tokens: daily cap and FOMO risk

Tokens stay, but the trailer shows a possible **250-per-day** cap instead of about 1,000 a week. EA frames it as a natural point to stop. The risk, though, is the opposite: a **daily** cap makes you feel guilty every day you skip.

**The coach's take:** it all depends on the **token store prices**. If rewards are expensive, the daily cap creates more FOMO, not less. One to watch.

## 6. More rewards at the end of each match

Part of the rewards shifts to the **end of every single match**: more coins, SP, flexible rewards and tradeable packs. It rewards time played and puts more coins in circulation, with a more active market.

Careful: it could be a **redistribution**, with leaner weekly Rivals and Champions rewards. Not necessarily a net gain.

## 7. A much slower power curve (the most important change)

EA wants to cut the gap between starting and endgame cards: about **20% smaller** than FC 26. What it means:

- a maximum of **3 PlayStyle+** per card;
- fewer PlayStyles in the early phases;
- smaller stat boosts, more **role-consistent** (attackers on offense, defenders on defense);
- no complete "Gullit Gang" cards in the first months.

The idea is to give you more time to enjoy a card before it is outdated. Expect **+1/+2 EVOs**, SBCs with minimal upgrades and **less aggressive promos**.

**The coach's take:** it is what I like most. A slower progression makes the game healthier and rewards those who **can play**, not just whoever has the most inflated card. Some will complain early on, but long term it is better for everyone.

## 8. Fewer promos, special cards valuable again

Fewer campaigns and promotions. Today you see a colorful card and immediately think "SBC fodder". With fewer promos, pulling a special from a pack becomes an **event** again, and the best cards hold their value longer.

## 9. Rivals and Champions: more transparency

Similar structure, but part of the rewards arrive **after matches**. The most appreciated new thing: at the end of a match you see **opponent info**, the division in Rivals and the record in Champions. You understand better who you lost to, and matchmaking issues become visible.

**The coach's take:** a small thing, but a quality one. It helps you read losses with a clearer head instead of blaming the game.

## The verdict (mine, and not only)

Lots of good changes, but **no "wow"** that flips Ultimate Team on its head: they are improvements to systems that already exist, not new modes. And important details are still missing (the live-service roadmap, the launch notes).

But I like the direction: **slower progression, collecting that matters, a more flexible economy**. If EA really keeps the power curve controlled, and the more consistent communication it promised, FC 27 can be a healthier cycle. We will follow it update by update.

More here: [everything new from the reveal](/en/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali), [how the gameplay changes](/en/newsletter/ea-fc-27-gameplay-come-cambia-difesa) and [EA's communication toward FC 27](/en/newsletter/ea-comunicazione-fc26-trasparenza-fc27).`,
    },
  },
  {
    slug: "ea-comunicazione-fc26-trasparenza-fc27",
    title: "EA ammette: la comunicazione su FC 26 è stata un flop. Cosa promette per FC 27",
    description:
      "EA ammette che la comunicazione con la community su FC 26 è fallita e promette più trasparenza per FC 27 con il principio 'show, don't tell'. Cosa cambia davvero, e il parere del coach.",
    category: "News",
    date: "2026-07-25",
    dateLabel: "25 Luglio 2026",
    readingTime: "4 min",
    badge: "FC 27",
    heroImage: "/img/articles/ea-comunicazione-fc26-trasparenza-fc27-hero.jpg",
    heroAlt:
      "EA ammette il flop di comunicazione su FC 26 e promette più trasparenza per FC 27",
    excerpt:
      "EA ammette apertamente che la comunicazione su FC 26 è fallita e per FC 27 punta sul 'show, don't tell'. Cosa hanno detto gli sviluppatori e cosa mi aspetto io, da coach.",
    body: `È raro vedere EA ammettere un errore così apertamente. In una recente intervista gli sviluppatori hanno riconosciuto che la comunicazione con la community durante FC 26 è stata un fallimento rispetto agli standard che loro stessi si erano dati. Ti riassumo cosa hanno detto e ci metto il mio parere, da chi il gioco lo vive ogni giorno.

## Il flop della comunicazione su FC 26

A inizio anno il team aveva promesso comunicazioni più frequenti, più trasparenza sulle scelte di sviluppo e un dialogo continuo con i giocatori. Non è andata così.

- La comunicazione si è concentrata **solo all'inizio e verso la fine** del ciclo annuale.
- In mezzo, **lunghi periodi di silenzio quasi totale**, senza spiegazioni sui problemi del gioco, sulle modifiche in arrivo o sulle ragioni di certe scelte.
- Il team parla di **difficoltà interne** che hanno rallentato sia la velocità sia il livello di trasparenza (senza però entrare nei dettagli).

La cosa che conta è che si sono presi la **responsabilità**: non hanno detto "è stata meno efficace del previsto", hanno ammesso di non aver raggiunto gli standard che loro stessi avevano fissato. E questo, inevitabilmente, ha eroso la fiducia dei giocatori.

## Cosa promettono per FC 27: "show, don't tell"

Per FC 27 vogliono ricostruire il rapporto, ma sanno che nuove promesse non bastano. La loro parola d'ordine è **"show, don't tell"**: dimostrare con i fatti, non a parole.

- Non si aspettano fiducia immediata: va **riguadagnata** con comunicazioni regolari e aggiornamenti concreti.
- Oltre alle **Pitch Notes** (gli articoli ufficiali su modifiche e aggiornamenti), promettono **interventi più diretti** degli sviluppatori.
- L'obiettivo sono **punti di contatto costanti** durante tutto l'anno, non solo al lancio o sui grandi aggiornamenti.
- Vogliono spiegare non solo cosa arriva, ma anche il **perché delle modifiche** e quanto pesano davvero i feedback della community.

Sono loro stessi a dirlo: giudicateci sui fatti dell'anno, non sulle intenzioni dichiarate prima dell'uscita.

## Il parere del coach

Da uno che il gioco lo vive: è un buon segnale, e già l'ammissione onesta è più di quanto si veda di solito. Ma su una cosa EA ha ragione: la fiducia si guadagna con i fatti, non con l'intervista.

Ecco cosa guarderò durante l'anno per capire se mantengono davvero:

- Comunicano anche quando le notizie sono **scomode** (nerf, bug, ritardi), o solo quando c'è qualcosa da vendere?
- Spiegano il **perché** delle patch, o si limitano all'elenco delle modifiche?
- I feedback della community **cambiano qualcosa** davvero, o restano decorazione?

Se rispettano questo, FC 27 può essere un ciclo diverso e più sano. Se no, sarà l'ennesima buona intenzione da lancio. Io lo seguirò tutto l'anno e te lo dirò senza filtri, come sempre.

Intanto guarda cosa è già confermato: [tutte le novità del reveal](/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali), [come cambia il gameplay](/newsletter/ea-fc-27-gameplay-come-cambia-difesa) e [quale edizione comprare](/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi).`,
    en: {
      title: "EA Admits FC 26 Communication Was a Failure. What It Promises for FC 27",
      description:
        "EA admits its FC 26 community communication failed and promises more transparency for FC 27 with a 'show, don't tell' approach. What really changes, and the coach's take.",
      category: "News",
      dateLabel: "July 25, 2026",
      heroAlt:
        "EA admits the FC 26 communication failure and promises more transparency for FC 27",
      excerpt:
        "EA openly admits its FC 26 communication failed and for FC 27 bets on 'show, don't tell'. What the developers said and what I expect, as a coach.",
      body: `It is rare to see EA admit a mistake this openly. In a recent interview the developers acknowledged that community communication during FC 26 was a failure compared to the standards they had set for themselves. Here is a summary of what they said, plus my take as someone who lives the game every day.

## The FC 26 communication failure

At the start of the year the team promised more frequent communication, more transparency on development choices and continuous dialogue with players. It did not go that way.

- Communication was concentrated **only at the beginning and toward the end** of the annual cycle.
- In between, **long stretches of near-total silence**, without explanations about the game's issues, upcoming changes or the reasons behind certain choices.
- The team cites **internal difficulties** that slowed both the speed and the level of transparency (without going into detail).

What matters is that they took **responsibility**: they did not say "it was less effective than planned", they admitted they did not meet the standards they had set themselves. And that, inevitably, eroded player trust.

## What they promise for FC 27: "show, don't tell"

For FC 27 they want to rebuild the relationship, but they know new promises are not enough. Their motto is **"show, don't tell"**: prove it with facts, not words.

- They do not expect instant trust: it must be **earned back** with regular communication and concrete updates.
- Beyond the **Pitch Notes** (the official articles on changes and updates), they promise **more direct developer input**.
- The goal is **constant touchpoints** throughout the year, not just at launch or around major updates.
- They want to explain not only what is coming, but also the **why behind changes** and how much community feedback actually weighs.

They say it themselves: judge us on the year's facts, not on the intentions stated before release.

## The coach's take

From someone who lives the game: it is a good sign, and the honest admission alone is more than we usually get. But EA is right about one thing: trust is earned with facts, not with an interview.

Here is what I will watch during the year to see if they truly deliver:

- Do they communicate even when the news is **uncomfortable** (nerfs, bugs, delays), or only when there is something to sell?
- Do they explain the **why** behind patches, or just list the changes?
- Does community feedback **actually change anything**, or is it just decoration?

If they respect this, FC 27 can be a different, healthier cycle. If not, it will be another launch-day good intention. I will follow it all year and tell you straight, as always.

Meanwhile, see what is already confirmed: [everything new from the reveal](/en/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali), [how the gameplay changes](/en/newsletter/ea-fc-27-gameplay-come-cambia-difesa) and [which edition to buy](/en/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi).`,
    },
  },
  {
    slug: "ea-fc-27-costa-troppo-prezzo-verita",
    title: "EA FC 27 costa troppo? La verità sul prezzo e cosa NON comprare",
    description:
      "EA FC 27 costa troppo? Standard, Ultimate e Ultimate+ a confronto, i FC Points spiegati senza giri di parole e il consiglio onesto del coach su cosa comprare davvero.",
    category: "Opinione",
    date: "2026-07-25",
    dateLabel: "25 Luglio 2026",
    readingTime: "4 min",
    badge: "OPINIONE",
    heroImage: "/img/articles/ea-fc-27-costa-troppo-prezzo-verita-hero-v2.jpg",
    heroAlt:
      "EA FC 27 costa troppo? L'opinione del coach Fabio Denuzzo su edizioni, prezzo e FC Points",
    excerpt:
      "Standard, Ultimate o Ultimate+? Ti dico cosa paghi davvero su EA FC 27, perché i FC Points sono la parte discutibile e cosa NON comprare. Da coach, non da venditore.",
    body: `Parliamoci chiaro. Ogni anno esce il gioco nuovo, ogni anno si parla di prezzo, e ogni anno c'è chi ti spinge a comprare l'edizione più cara. Io faccio il coach, non il venditore: ti dico cosa paghi davvero su EA FC 27 e cosa, secondo me, non vale i tuoi soldi.

## Quanto costa (le cifre)

- **Standard:** intorno ai 70-80€.
- **Ultimate:** intorno ai 100€.
- **Ultimate+** (la nuova, con Mbappé e Bellingham): la più cara, in vendita solo fino al 31 agosto.

I prezzi esatti possono cambiare per piattaforma e regione, ma l'ordine di grandezza è questo.

## Il gioco base è caro, ma di mercato

70-80€ è ormai il prezzo dei giochi AAA. Caro, sì, ma è lo standard del settore. Se giochi tutto l'anno, il costo per ora di divertimento è bassissimo. Fin qui niente di scandaloso: paghi un gioco, giochi un gioco.

## Il problema vero: cosa paghi nell'Ultimate

Quando sali di edizione, l'extra è fatto soprattutto di **FC Points**, cioè crediti per aprire pacchetti. E qui devo essere onesto con te:

- **I pacchetti sono fortuna.** Non stai comprando giocatori, stai comprando la possibilità di trovarli.
- L'unico valore concreto e **garantito** del sovrapprezzo è l'**early access** di 7-8 giorni. Punto.
- Il resto (Premium Pass, icon pack) è contorno che ripaghi solo se giochi tantissimo.

Detto senza giri: nell'Ultimate paghi soprattutto per **giocarti la fortuna dei pacchetti**. Questa è la parte del prezzo che trovo davvero discutibile.

## Il costo che nessuno nomina: l'azzeramento annuale

C'è un costo nascosto in tutto questo: è un gioco **annuale**. Paghi pieno ogni settembre e a settembre riparti da zero. La squadra che costruisci quest'anno non te la porti dietro. Su questo, chi dice "troppo" ha ragione.

## Cosa consiglio io (senza fronzoli)

- **Standard: per quasi tutti.** Se non spendi in pacchetti tutto l'anno, è la scelta giusta.
- **Ultimate: solo se l'early access ti serve davvero** (competitivo serio, trading iniziale). In quel caso vale l'extra, ma per la settimana di anticipo, non per i pacchetti.
- **Ultimate+: solo se sei uno che spende comunque parecchio** durante l'anno. Per tutti gli altri sono soldi buttati.
- E soprattutto: **non farti trascinare dall'hype pre-lancio.** Copertine e trailer emozionano, ma non ti fanno vincere le partite.

## In sintesi

EA FC 27 non è una truffa, ma il modo in cui sono costruite le edizioni costose ti spinge a spendere sui pacchetti, e quello sì lo trovo esagerato. Il mio consiglio da coach: **paga il gioco, non la fortuna.** Tieni i crediti, allena i fondamentali, e a settembre parti avanti a chi ha svuotato il portafoglio.

Per i dettagli edizione per edizione: [quale edizione di FC 27 comprare](/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi). E per arrivare pronto: [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "Is EA FC 27 Too Expensive? The Truth About the Price and What NOT to Buy",
      description:
        "Is EA FC 27 too expensive? Standard, Ultimate and Ultimate+ compared, FC Points explained without spin, and the coach's honest advice on what to actually buy.",
      category: "Opinion",
      dateLabel: "July 25, 2026",
      heroAlt:
        "Is EA FC 27 too expensive? Coach Fabio Denuzzo's take on editions, price and FC Points",
      excerpt:
        "Standard, Ultimate or Ultimate+? I tell you what you actually pay for on EA FC 27, why FC Points are the questionable part, and what NOT to buy. As a coach, not a seller.",
      body: `Let us be clear. Every year the new game drops, every year people argue about the price, and every year someone pushes you to buy the most expensive edition. I am a coach, not a seller: I will tell you what you actually pay for on EA FC 27 and what, in my view, is not worth your money.

## How much it costs (the numbers)

- **Standard:** around 70-80€.
- **Ultimate:** around 100€.
- **Ultimate+** (the new one, with Mbappé and Bellingham): the priciest, on sale only until August 31.

Exact prices can change by platform and region, but this is the ballpark.

## The base game is pricey, but market rate

70-80€ is now the standard AAA game price. Expensive, yes, but it is the industry norm. If you play all year, the cost per hour of fun is tiny. Nothing scandalous here: you pay for a game, you play a game.

## The real issue: what you pay for in Ultimate

When you move up an edition, the extra is mostly **FC Points**, meaning currency to open packs. And here I have to be honest with you:

- **Packs are luck.** You are not buying players, you are buying the chance to find them.
- The only concrete, **guaranteed** value of the premium is the **early access** of 7-8 days. That is it.
- The rest (Premium Pass, icon pack) is a side dish you only recoup if you play a huge amount.

Bluntly: in Ultimate you mostly pay to **gamble on pack luck**. That is the part of the price I find genuinely questionable.

## The cost nobody mentions: the yearly reset

There is a hidden cost in all this: it is an **annual** game. You pay full price every September and every September you start from zero. The squad you build this year does not carry over. On this, those who say "too much" have a point.

## What I recommend (no fluff)

- **Standard: for almost everyone.** If you do not spend on packs all year, it is the right pick.
- **Ultimate: only if you genuinely need the early access** (serious competitive, early trading). Then it is worth the extra, but for the week head start, not for the packs.
- **Ultimate+: only if you spend a lot anyway** during the year. For everyone else it is money wasted.
- Above all: **do not get swept up by the pre-launch hype.** Covers and trailers are exciting, but they do not win you games.

## In short

EA FC 27 is not a scam, but the way the expensive editions are built pushes you to spend on packs, and that part I do find excessive. My coach's advice: **pay for the game, not for the luck.** Keep your coins, train the fundamentals, and in September you start ahead of those who emptied their wallet.

For the edition-by-edition details: [which FC 27 edition to buy](/en/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi). And to get ready: [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "ea-fc-27-gameplay-come-cambia-difesa",
    title: "EA FC 27, come cambia il gameplay: la difesa ribilanciata e cosa dovrai reimparare",
    description:
      "Analisi da coach del gameplay di EA FC 27: difesa AI ribilanciata, controlli difensivi, attaccanti più intelligenti e calci d'angolo dinamici. Cosa cambia in campo e cosa allenare da ora.",
    category: "Guida",
    date: "2026-07-25",
    dateLabel: "25 Luglio 2026",
    readingTime: "5 min",
    badge: "FC 27",
    heroImage: "/img/articles/ea-fc-27-gameplay-come-cambia-difesa-hero.jpg",
    heroAlt:
      "Analisi del gameplay di EA FC 27: la difesa ribilanciata spiegata dal coach Fabio Denuzzo",
    excerpt:
      "Le modalità fanno rumore, ma è il gameplay che vince le partite. La difesa ribilanciata di EA FC 27 letta da coach: cosa cambia davvero in campo e cosa allenare già da adesso.",
    body: `Le modalità fanno rumore, ma è il gameplay che ti fa vincere o perdere le partite. Nel reveal EA ha confermato un pugno di cambiamenti al modo in cui si gioca, e io te li leggo da coach: cosa significano davvero in campo e cosa dovrai reimparare per restare competitivo. Niente leak qui, solo quello che EA ha confermato, più la mia analisi.

## 1. La difesa ribilanciata (il cambiamento che decide il meta)

EA ha confermato una **difesa AI ribilanciata** e **controlli difensivi più orientati al giocatore**. È la voce che pesa di più, e ti spiego perché.

Ogni anno l'equilibrio tra attacco e difesa decide il meta. Se cambia la difesa, cambia tutto il resto. "Controlli orientati al giocatore" significa **più responsabilità su di te** e meno sull'AI che copre da sola: torneranno a pesare la **difesa di posizione** (stare, non inseguire) e la **difesa semi-manuale**.

Cosa allenare fin da subito:

- Smetti di premere il tackle a caso: impara a **contenere** e a togliere lo spazio.
- Copri le **linee di passaggio**, non correre dietro al portatore.
- Usa il **secondo difensore** con criterio, non a raffica.

**Il parere del coach:** chi si affida al "tanto difende l'AI" farà fatica. Chi difende di testa parte avvantaggiato. Questa è la singola cosa che deciderà chi sale e chi resta bloccato.

## 2. Attaccanti che leggono meglio lo spazio

Confermata una migliore **attacking awareness**: gli attaccanti si muovono e attaccano lo spazio in modo più intelligente.

In fase offensiva vuol dire **più movimenti senza palla**, tagli in profondità e opzioni che prima non si creavano. Per sfruttarlo devi alzare l'attenzione ai movimenti dei tuoi attaccanti e giocare il **filtrante al momento giusto**, senza tenere la palla troppo.

**Il parere del coach:** premia chi ha pazienza e vede la giocata, non chi corre a testa bassa. Se impari a leggere i tempi degli inserimenti, segni di più con meno fatica.

## 3. Calci d'angolo dinamici

EA ha rifatto i **corner**, con schemi nuovi. Sembra un dettaglio, non lo è: i **piazzati sono spesso sottovalutati**, e chi impara i nuovi schemi si prende gol "gratis" che gli altri non sanno fare.

Cosa fare: appena esce il gioco, dedica **venti minuti in allenamento** solo ai nuovi calci d'angolo. È un vantaggio che pochissimi si prenderanno.

## 4. Animazioni e reattività

Animazioni rifatte e grafica migliorata. Non è solo estetica: **animazioni nuove significano timing diverso** su contrasti, tiri e controlli. Il feeling cambia e va riassorbito nelle prime ore di gioco.

**Il parere del coach:** le prime 10-20 partite servono a ritarare i tempi. Non giudicare il gioco, e non giudicare te stesso, dalle primissime partite.

## Cosa allenare da ORA (e che varrà anche su FC 27)

La buona notizia è che i fondamentali non si azzerano con il gioco nuovo. Da qui a settembre, su FC 26, lavora su tre cose:

- **Difesa di posizione e pazienza**: non inseguire la palla, gestisci lo spazio.
- **Lettura dei movimenti in attacco** e tempi del filtrante.
- **Gestione del possesso** senza fretta.

Chi allena questo adesso arriva a FC 27 già avanti, perché la difesa ribilanciata premierà esattamente queste qualità.

## Cosa NON sappiamo ancora

Onestà da coach: il feeling vero (velocità di gioco, quanto sarà forte la difesa, quali moduli domineranno) lo capiremo solo con il controller in mano al lancio. Le prime settimane di FC 27 le analizzeremo insieme, come sempre.

Se vuoi anticipare il meta invece di rincorrerlo, è adesso che si costruisce il vantaggio: [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27). E qui trovi [tutte le novità del reveal](/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali) e [quale edizione comprare](/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi).`,
    en: {
      title: "EA FC 27 Gameplay: How the Rebalanced Defending Changes What You Must Relearn",
      description:
        "A coach's analysis of EA FC 27 gameplay: rebalanced AI defending, defensive controls, smarter attackers and dynamic corners. What changes on the pitch and what to train now.",
      category: "Guide",
      dateLabel: "July 25, 2026",
      heroAlt:
        "EA FC 27 gameplay analysis: the rebalanced defending explained by coach Fabio Denuzzo",
      excerpt:
        "Modes make noise, but gameplay wins games. EA FC 27's rebalanced defending read by a coach: what really changes on the pitch and what to train right now.",
      body: `Modes make noise, but it is the gameplay that wins or loses you games. At the reveal EA confirmed a handful of changes to how the game plays, and I read them for you as a coach: what they really mean on the pitch and what you will have to relearn to stay competitive. No leaks here, just what EA confirmed, plus my analysis.

## 1. Rebalanced defending (the change that decides the meta)

EA confirmed **rebalanced AI defending** and **more player-oriented defensive controls**. It is the item that weighs most, and here is why.

Every year the balance between attack and defense decides the meta. If defending changes, everything else changes. "Player-oriented controls" means **more responsibility on you** and less on the AI covering by itself: **positional defending** (hold, do not chase) and **semi-manual defending** will matter again.

What to train right away:

- Stop spamming the tackle: learn to **contain** and cut off space.
- Cover **passing lanes**, do not chase the ball carrier.
- Use the **second defender** with judgment, not on repeat.

**The coach's take:** whoever relies on "the AI defends for me" will struggle. Whoever defends with their head starts ahead. This single thing will decide who climbs and who stays stuck.

## 2. Attackers that read space better

A better **attacking awareness** is confirmed: attackers move and attack space more intelligently.

Going forward it means **more off-the-ball movement**, runs in behind and options that did not exist before. To exploit it you need to watch your attackers' movement and play the **through ball at the right time**, without holding the ball too long.

**The coach's take:** it rewards patience and vision, not running head down. Learn to read the timing of runs and you score more with less effort.

## 3. Dynamic corners

EA rebuilt **corners**, with new routines. It sounds minor, it is not: **set pieces are often underrated**, and whoever learns the new routines grabs "free" goals others cannot.

What to do: as soon as the game is out, spend **twenty minutes in practice** on the new corners alone. It is an edge very few will take.

## 4. Animations and responsiveness

Revamped animations and improved graphics. It is not just looks: **new animations mean different timing** on tackles, shots and touches. The feel changes and needs to be reabsorbed in the first hours.

**The coach's take:** the first 10-20 games are for recalibrating your timing. Do not judge the game, or yourself, from the very first matches.

## What to train NOW (and that will hold on FC 27)

The good news is fundamentals do not reset with the new game. From now to September, on FC 26, work on three things:

- **Positional defending and patience**: do not chase the ball, manage space.
- **Reading attacking movement** and through-ball timing.
- **Possession management** without rushing.

Whoever trains this now arrives at FC 27 ahead, because rebalanced defending will reward exactly these qualities.

## What we do NOT know yet

Coach's honesty: the real feel (game speed, how strong defending is, which formations dominate) we will only know with a controller in hand at launch. The first weeks of FC 27 we will break down together, as always.

If you want to get ahead of the meta instead of chasing it, now is when the edge is built: [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27). And here you will find [everything new from the reveal](/en/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali) and [which edition to buy](/en/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi).`,
    },
  },
  {
    slug: "futties-fc-26-migliori-carte-cosa-fare",
    title: "FUTTIES FC 26: le migliori carte e cosa fare (e NON fare) a fine ciclo",
    description:
      "FUTTIES è arrivato su FC 26: carte rosa 99, Best of Batch, Token garantiti e SBC. Le carte che valgono e il consiglio del coach per non buttare crediti con FC 27 vicino.",
    category: "News",
    date: "2026-07-24",
    dateLabel: "24 Luglio 2026",
    readingTime: "4 min",
    badge: "FUTTIES",
    heroImage: "/img/articles/futties-fc-26-migliori-carte-cosa-fare-hero.jpg",
    heroAlt:
      "FUTTIES FC 26: le carte rosa 99 e i migliori giocatori del Team 1 in Ultimate Team",
    excerpt:
      "FUTTIES è live su FC 26: le carte di punta del Team 1, i Token garantiti e il consiglio del coach per chiudere il ciclo senza sprecare crediti con FC 27 a due mesi.",
    body: `FUTTIES è arrivato: è l'ultima promo del ciclo di FC 26, e il Team 1 è uscito oggi con alcune delle carte più forti di tutto l'anno. Ti dico quali valgono davvero e, soprattutto, cosa NON fare adesso che FC 27 è a due mesi.

## Cos'è FUTTIES

L'ultima festa dell'anno di Ultimate Team. Porta **carte rosa iper-potenziate** (fino a 99 in tante statistiche), il ritorno dei **Best of Batch** (i migliori special dell'anno che tornano disponibili), **SBC premium**, **Evolutions**, **Obiettivi** e **Player Pick**. Escono nuovi nomi ogni settimana, quindi il contenuto si rinnova fino a fine ciclo.

## Le carte di punta del Team 1

Tra i nomi più forti di questa prima ondata: **Valverde, Van Dijk, Luis Díaz e Xavi Simons**. E arrivano le **99 rosa** per le stelle del momento, da **Mbappé, Bonmatí e Bellingham a Yamal**, più leggende come **R9 e Maradona**.

FUTTIES si aggiorna ogni venerdì, quindi altri nomi e Best of Batch arriveranno nei prossimi drop.

## I Token: le carte "garantite"

La parte più intelligente di FUTTIES sono i **Token**. Con i gettoni che accumuli (fino a **1.000 a settimana**, con refresh ogni venerdì) scegli carte **garantite** nel Token Store, senza affidarti alla fortuna dei pacchetti. Tra i disponibili: **Müller, Griezmann e Victor Muñoz**.

Il consiglio: i Token sono il modo migliore di "spendere" a FUTTIES, perché sai esattamente cosa prendi.

## Il consiglio del coach (a fine ciclo, occhio ai crediti)

Qui la parte importante, quella che gli altri non ti dicono:

1. **FC 27 esce il 25 settembre.** Tutto quello che costruisci ora dura poche settimane, poi si azzera.
2. **Niente SBC costose o pacchetti a raffica** per "l'ultima carta": è denaro e crediti buttati.
3. **Punta sul garantito** (Token e Best of Batch mirati): prendi solo le carte che ti servono per divertirti e finire gli obiettivi da qui a settembre.
4. **Se ti restano crediti, tienili.** A inizio FC 27 valgono molto di più: mercato vergine e trading iniziale ti fanno ripartire avanti a tutti.

In pratica: goditi FUTTIES per chiudere il ciclo in bellezza, ma da qui in poi gioca in difesa col portafoglio.

## Quando escono le prossime carte

FUTTIES continua a **ondate settimanali** (nuovi Team e Best of Batch ogni venerdì) fino al lancio di FC 27.

Intanto guarda avanti: [quale edizione di FC 27 comprare](/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi), [tutte le novità del reveal](/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali) e [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "FC 26 FUTTIES: The Best Cards and What to Do (and NOT Do) at End of Cycle",
      description:
        "FUTTIES is here on FC 26: pink 99 cards, Best of Batch, guaranteed Tokens and SBCs. The cards worth it and the coach's advice to not waste coins with FC 27 close.",
      category: "News",
      dateLabel: "July 24, 2026",
      heroAlt:
        "FC 26 FUTTIES: the pink 99 cards and best Team 1 players in Ultimate Team",
      excerpt:
        "FUTTIES is live on FC 26: the standout Team 1 cards, the guaranteed Tokens and the coach's advice to close the cycle without wasting coins with FC 27 two months away.",
      body: `FUTTIES is here: it is the final promo of the FC 26 cycle, and Team 1 dropped today with some of the strongest cards of the whole year. I will tell you which ones are actually worth it and, above all, what NOT to do now that FC 27 is two months away.

## What FUTTIES is

Ultimate Team's last party of the year. It brings **hyper-boosted pink cards** (up to 99 across many stats), the return of **Best of Batch** (the year's best specials coming back), **premium SBCs**, **Evolutions**, **Objectives** and **Player Picks**. New names drop every week, so the content refreshes until the end of the cycle.

## Team 1 standout cards

Among the strongest names in this first wave: **Valverde, Van Dijk, Luis Díaz and Xavi Simons**. And the **pink 99s** arrive for the stars of the moment, from **Mbappé, Bonmatí and Bellingham to Yamal**, plus legends like **R9 and Maradona**.

FUTTIES refreshes every Friday, so more names and Best of Batch will arrive in the next drops.

## Tokens: the "guaranteed" cards

The smartest part of FUTTIES is the **Tokens**. With the tokens you stack up (up to **1,000 a week**, refreshing every Friday) you pick **guaranteed** cards in the Token Store, without relying on pack luck. Available names include **Müller, Griezmann and Victor Muñoz**.

The tip: Tokens are the best way to "spend" during FUTTIES, because you know exactly what you get.

## The coach's advice (end of cycle, mind your coins)

Here is the important part, the one others do not tell you:

1. **FC 27 launches September 25.** Everything you build now lasts a few weeks, then resets.
2. **No expensive SBCs or endless packs** for "one last card": that is money and coins wasted.
3. **Go for guaranteed** (Tokens and targeted Best of Batch): only grab the cards you need to have fun and finish objectives from now to September.
4. **If you have coins left, keep them.** At the start of FC 27 they are worth much more: a fresh market and early trading put you ahead of everyone.

In short: enjoy FUTTIES to close the cycle in style, but from here on play defense with your wallet.

## When the next cards drop

FUTTIES continues in **weekly waves** (new Teams and Best of Batch every Friday) until the FC 27 launch.

Meanwhile, look ahead: [which FC 27 edition to buy](/en/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi), [everything new from the reveal](/en/newsletter/ea-fc-27-reveal-tutte-le-novita-ufficiali) and [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "ea-fc-27-reveal-tutte-le-novita-ufficiali",
    title: "EA FC 27: tutte le novità del reveal ufficiale",
    description:
      "Trailer ufficiale di EA FC 27: The Grounds, la FUT Gallery, il nuovo mercato in Carriera e il gameplay. Tutte le novità del reveal spiegate dal coach.",
    category: "News",
    date: "2026-07-23",
    dateLabel: "23 Luglio 2026",
    readingTime: "6 min",
    badge: "FC 27",
    heroImage: "/img/articles/ea-fc-27-reveal-tutte-le-novita-ufficiali-hero.jpg",
    heroAlt:
      "Kylian Mbappé nella key art ufficiale di EA FC 27, dal trailer di reveal del 23 luglio",
    youtubeId: "MOclJJ7IpSY",
    excerpt:
      "Il trailer ufficiale è uscito. The Grounds, la FUT Gallery, il mercato della Carriera rifatto, il gameplay e la data: tutto quello che ha mostrato EA, spiegato dal coach.",
    body: `Ci siamo, il trailer ufficiale di EA FC 27 è uscito e finalmente parliamo di cose vere, non di leak. Ti ho raccolto tutto quello che ha mostrato EA e, come sempre, ci metto il parere da coach: cosa conta davvero e cosa è solo scena. Qui sopra trovi il trailer completo.

## Quando esce e le edizioni

- **Uscita mondiale: 25 settembre 2026.**
- **Early access dal 18 settembre** per chi prende Ultimate o Ultimate+ (per gli abbonati EA Play, prova di 10 ore dal 18).
- **Cover:** Mbappé su Standard e Ultimate. La nuova **Ultimate+** mette insieme **Mbappé e Bellingham**, ma è in vendita **solo fino al 31 agosto**: se la vuoi, non aspettare troppo.

Il confronto completo tra le tre edizioni te l'ho già spiegato qui: [conviene comprare EA FC 27?](/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi).

## The Grounds: il nuovo social playground (confermato)

Era la voce più chiacchierata, ora è ufficiale. **The Grounds** è uno spazio sociale dove giri, incontri gente e giochi partite casual, dai kickabout ai Clubs.

- **Tre distretti** ispirati alla cultura del calcio.
- **Personalizzazione** del tuo personaggio.
- **Mentori** che ti guidano: Mbappé, Chloe Kelly, Dybala e il ritorno di **Alex Hunter**, il protagonista di The Journey.
- Solo su **PS5, Xbox Series, PC e Switch 2**. Chi resta su old-gen non ce l'ha.

**Il parere del coach:** è la parte divertimento del gioco, non tocca il competitivo. Bella per staccare tra una partita seria e l'altra, ma vivrà o morirà sui server e su quanta gente ci resta nel tempo.

## Ultimate Team: arriva la FUT Gallery

La novità grossa per chi vive di Ultimate Team. La **FUT Gallery** è un modo per collezionare e immortalare il tuo club: valuti i tuoi player item per club, leghe e nazioni, sali di **Gallery Level** e sblocchi ricompense. In pratica un nuovo motivo per completare collezioni, con premi legati al livello raggiunto.

**Il parere del coach:** sulla carta è roba per i collezionisti e per chi macina contenuti tutto l'anno. Aspetto di vedere quanto pesano davvero i reward prima di dire se sposta gli equilibri competitivi.

## Carriera: mercato ricostruito da zero

Per chi ama la Carriera Allenatore, la notizia migliore: il **mercato trasferimenti è rifatto da zero**.

- **Valutazioni dinamiche** dei giocatori, che tengono conto del potere d'acquisto del club, del potenziale, del rating e della forma.
- **Club gestiti dall'AI** che fanno offerte vere sui giocatori.
- Nuovi strumenti di trattativa, come le **clausole di riacquisto**, e un processo di trasferimento più snello.

**Il parere del coach:** è l'aggiornamento che i giocatori Carriera chiedevano da anni. Se funziona come promesso, dà finalmente un mercato che ha senso.

## Il gameplay: cosa cambia in campo

Qui guardo con più attenzione, perché è quello che ti fa vincere o perdere le partite:

- **Calci d'angolo dinamici**, con schemi nuovi.
- Migliore **attacking awareness**: gli attaccanti leggono meglio lo spazio.
- **Difesa AI ribilanciata** e controlli difensivi più orientati al giocatore.
- Animazioni rifatte e grafica migliorata.

**Il parere del coach:** la voce che pesa di più è la **difesa ribilanciata**. Ogni anno l'equilibrio tra attacco e difesa decide il meta. Se hanno davvero sistemato la difesa dell'AI, cambia il modo di difendere che tutti dovremo reimparare. Lo capiremo solo con il controller in mano.

## Numeri e piattaforme

**21.000+ giocatori**, 800+ club, 130+ stadi, 35+ leghe. Disponibile su **PS5, PS4, Xbox Series, Xbox One, PC, Switch e Switch 2**.

## Cosa fare adesso

Il gioco è a due mesi. Le mosse intelligenti:

- Su **FC 26 non svuotare il club** per l'ultima carta: quello che costruisci ora dura poche settimane.
- Se punti all'**Ultimate+** (Mbappé e Bellingham), ricorda che sparisce dopo il **31 agosto**.
- Continua a lavorare sui **fondamentali** (moduli, PlayStyle, difesa): restano validi anche con il gioco nuovo, e una difesa ribilanciata premierà chi sa difendere di testa, non a caso.

Continua qui: [Mbappé in copertina e il reveal](/newsletter/ea-fc-27-reveal-mbappe-cover-23-luglio), [quale edizione comprare](/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi) e [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "EA FC 27: Everything New From the Official Reveal",
      description:
        "EA FC 27 official trailer: The Grounds, the FUT Gallery, the rebuilt Career transfer market and gameplay. Everything new from the reveal, explained by the coach.",
      category: "News",
      dateLabel: "July 23, 2026",
      heroAlt:
        "Kylian Mbappé in the official EA FC 27 key art, from the July 23 reveal trailer",
      excerpt:
        "The official trailer is out. The Grounds, the FUT Gallery, the rebuilt Career transfer market, gameplay and the release date: everything EA showed, explained by the coach.",
      body: `Here we go, the official EA FC 27 trailer is out and we can finally talk about real things, not leaks. I gathered everything EA showed and, as always, I add the coach's take: what actually matters and what is just show. The full trailer is above.

## Release date and editions

- **Worldwide launch: September 25, 2026.**
- **Early access from September 18** for Ultimate or Ultimate+ buyers (EA Play subscribers get a 10-hour trial from the 18th).
- **Cover:** Mbappé on Standard and Ultimate. The new **Ultimate+** pairs **Mbappé and Bellingham**, but it is on sale **only until August 31**: if you want it, do not wait too long.

I already broke down the three editions here: [is EA FC 27 worth buying?](/en/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi).

## The Grounds: the new social playground (confirmed)

It was the most talked-about rumor, now it is official. **The Grounds** is a social space where you roam, meet people and play casual matches, from kickabouts to Clubs.

- **Three districts** inspired by football culture.
- **Character customization.**
- **Mentors** guiding you: Mbappé, Chloe Kelly, Dybala and the return of **Alex Hunter**, the star of The Journey.
- Only on **PS5, Xbox Series, PC and Switch 2**. Old-gen players do not get it.

**The coach's take:** it is the fun part of the game, it does not touch the competitive side. Nice to unwind between serious matches, but it will live or die on the servers and on how many people stick around.

## Ultimate Team: the FUT Gallery arrives

The big one for those who live in Ultimate Team. The **FUT Gallery** is a way to collect and immortalize your club: you grade your player items across clubs, leagues and nations, raise your **Gallery Level** and unlock rewards. Basically a new reason to complete collections, with prizes tied to the level you reach.

**The coach's take:** on paper it is for collectors and for those grinding all year. I want to see how much the rewards actually weigh before saying whether it shifts the competitive balance.

## Career: the transfer market rebuilt from scratch

For Manager Career fans, the best news: the **transfer market is rebuilt from the ground up**.

- **Dynamic player valuations** that factor in the club's buying power, potential, rating and form.
- **AI-run clubs** making real bids on players.
- New negotiating tools, like **buy-back clauses**, and a smoother transfer process.

**The coach's take:** it is the update Career players have asked for over years. If it works as promised, it finally gives a market that makes sense.

## Gameplay: what changes on the pitch

This is where I look hardest, because it is what wins or loses you games:

- **Dynamic corners**, with new routines.
- Better **attacking awareness**: forwards read space better.
- **Rebalanced AI defending** and more player-oriented defensive controls.
- Revamped animations and improved graphics.

**The coach's take:** the item that weighs most is the **rebalanced defending**. Every year the balance between attack and defense decides the meta. If they truly fixed AI defending, it changes how we all have to defend. We will only know with a controller in hand.

## Numbers and platforms

**21,000+ players**, 800+ clubs, 130+ stadiums, 35+ leagues. Available on **PS5, PS4, Xbox Series, Xbox One, PC, Switch and Switch 2**.

## What to do now

The game is two months away. The smart moves:

- On **FC 26 do not empty your club** for one last card: what you build now lasts a few weeks.
- If you want the **Ultimate+** (Mbappé and Bellingham), remember it disappears after **August 31**.
- Keep working on the **fundamentals** (formations, PlayStyles, defending): they stay valid with the new game, and rebalanced defending will reward those who defend with their head, not at random.

More here: [Mbappé on the cover and the reveal](/en/newsletter/ea-fc-27-reveal-mbappe-cover-23-luglio), [which edition to buy](/en/newsletter/conviene-comprare-ea-fc-27-edizioni-prezzi) and [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "conviene-comprare-ea-fc-27-edizioni-prezzi",
    title: "Conviene comprare EA FC 27? Standard, Ultimate e Ultimate+ a confronto",
    description:
      "EA FC 27 in Standard, Ultimate e Ultimate+: prezzi, early access e cosa cambia. Il consiglio del coach su quale edizione conviene davvero, senza buttare soldi.",
    category: "Guida",
    date: "2026-07-22",
    dateLabel: "22 Luglio 2026",
    readingTime: "4 min",
    badge: "FC 27",
    heroImage: "/img/articles/conviene-comprare-ea-fc-27-edizioni-prezzi-hero.jpg",
    heroAlt:
      "Guida all'acquisto di EA FC 27: le edizioni Standard, Ultimate e Ultimate+ a confronto",
    excerpt:
      "Standard, Ultimate o Ultimate+? Prezzi, early access e cosa cambia davvero tra le edizioni di EA FC 27. Il metodo del coach per scegliere senza sprecare soldi.",
    body: `A settembre arriva EA FC 27 e la domanda che mi fate già è una: quale edizione prendo, o conviene aspettare? Ti do i numeri che girano e, soprattutto, il metodo per decidere senza buttare soldi. Come sempre, separo l'ufficiale dalle voci.

> ⚠️ Attenzione: edizioni, prezzi e date qui sotto arrivano da leak affidabili ma NON sono confermati da EA. Di ufficiale, per ora, c'è solo Mbappé in copertina e il reveal del 23 luglio. I prezzi veri escono con l'apertura dei preordini.

## Le date (da leak)

- **Uscita (Standard):** intorno al **25 settembre 2026**.
- **Early access:** dal **18 settembre** (7 giorni prima) per chi prende Ultimate o Ultimate+, oppure per chi ha l'abbonamento EA Play.

## Le tre edizioni (da leak)

### Standard
Il gioco base, disponibile dal 25 settembre, senza early access. In genere include i bonus preorder base (un giocatore in prestito e qualche pacchetto). Prezzo intorno ai **70-80€** a seconda della piattaforma.

### Ultimate
Il gradino dei giocatori assidui, intorno ai **100€**. Includerebbe:

- **7 giorni di early access** (dal 18 settembre)
- il **Premium Pass** della Season 1
- **3 x 2.000 FC Points**
- uno **slot Evolution** in più
- un **pacchetto International Icon 85+**

### Ultimate+ (la novità)
Quest'anno spunterebbe una terza edizione, la più cara. Avrebbe tutto l'Ultimate, più:

- il **Premium Pass esteso** dalla Season 1 alla Season 5
- **5 x 2.000 FC Points**
- un **Player Pick Hall of Fame** (1 tra 5 giocatori)

## Il consiglio del coach (la parte che conta)

Qui ti dico come la vedo io, da chi ci lavora tutti i giorni:

1. **La cosa che vale davvero nell'Ultimate non sono i pacchetti, è l'early access.** Sette giorni di vantaggio su Ultimate Team sono enormi: mercato vergine, fai crediti con il trading iniziale e costruisci la rosa mentre gli altri devono ancora partire. Per chi gioca serio, quello vale il sovrapprezzo.
2. **I FC Points sono pacchetti, e i pacchetti sono fortuna.** Non contarli come valore garantito. Se li avresti comprati comunque, l'edizione di fatto te li sconta. Se non spendi in FUT, gran parte di quello che paghi in più non ti serve.
3. **Ultimate+ ha senso solo se spendi parecchio tutto l'anno.** Il Premium Pass fino alla Season 5 e i FC Points extra si ripagano solo in quel caso. Per tutti gli altri è denaro buttato.

## In sintesi, chi compra cosa

- **Giochi ogni tanto e non apri pacchetti:** Standard.
- **Giochi tanto Ultimate Team e vuoi partire prima:** Ultimate, per l'early access.
- **Spendi comunque parecchio durante l'anno:** Ultimate+.

## Un'ultima cosa

Non correre a preordinare oggi. Aspetta il reveal e l'annuncio ufficiale dei prezzi: i numeri qui sopra restano indiscrezioni. E ricorda che i preordini digitali si possono quasi sempre modificare o annullare prima dell'uscita, quindi non c'è nessun motivo di avere fretta.

Per il resto su FC 27: [Mbappé in copertina e reveal del 23 luglio](/newsletter/ea-fc-27-reveal-mbappe-cover-23-luglio), [data d'uscita e novità](/newsletter/ea-fc-27-data-uscita-novita) e [come prepararti a FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "Is EA FC 27 Worth Buying? Standard, Ultimate and Ultimate+ Compared",
      description:
        "EA FC 27 in Standard, Ultimate and Ultimate+: prices, early access and what changes. The coach's advice on which edition is actually worth it, without wasting money.",
      category: "Guide",
      dateLabel: "July 22, 2026",
      heroAlt:
        "EA FC 27 buying guide: Standard, Ultimate and Ultimate+ editions compared",
      excerpt:
        "Standard, Ultimate or Ultimate+? Prices, early access and what really changes between EA FC 27 editions. The coach's method to choose without wasting money.",
      body: `EA FC 27 lands in September and the question I already get is one: which edition do I buy, or is it better to wait? I will give you the numbers going around and, above all, the method to decide without wasting money. As always, I separate what is official from what is rumor.

> ⚠️ Heads up: editions, prices and dates below come from reliable leaks but are NOT confirmed by EA. Officially, for now, we only have Mbappé on the cover and the July 23 reveal. Real prices arrive when pre-orders open.

## The dates (from leaks)

- **Release (Standard):** around **September 25, 2026**.
- **Early access:** from **September 18** (7 days earlier) for Ultimate or Ultimate+ buyers, or for EA Play subscribers.

## The three editions (from leaks)

### Standard
The base game, available from September 25, no early access. Usually includes the base pre-order bonuses (a loan player and a few packs). Price around **70-80€** depending on platform.

### Ultimate
The tier for regular players, around **100€**. It would include:

- **7 days of early access** (from September 18)
- the Season 1 **Premium Pass**
- **3 x 2,000 FC Points**
- an extra **Evolution slot**
- an **International Icon 85+ pack**

### Ultimate+ (the new one)
This year a third, pricier edition would appear. It would have everything in Ultimate, plus:

- the **Premium Pass extended** from Season 1 to Season 5
- **5 x 2,000 FC Points**
- a **Hall of Fame Player Pick** (1 of 5 players)

## The coach's advice (the part that matters)

Here is how I see it, from someone who works with this every day:

1. **The real value in Ultimate is not the packs, it is the early access.** Seven days head start on Ultimate Team is huge: fresh market, you make coins with early trading and build your squad while others have not even started. For serious players, that alone is worth the extra cost.
2. **FC Points are packs, and packs are luck.** Do not count them as guaranteed value. If you would have bought them anyway, the edition basically discounts them. If you do not spend in FUT, most of what you pay extra is useless to you.
3. **Ultimate+ only makes sense if you spend a lot all year.** The Premium Pass through Season 5 and the extra FC Points pay off only in that case. For everyone else it is money wasted.

## In short, who buys what

- **You play occasionally and do not open packs:** Standard.
- **You play a lot of Ultimate Team and want to start early:** Ultimate, for the early access.
- **You spend a lot throughout the year anyway:** Ultimate+.

## One last thing

Do not rush to pre-order today. Wait for the reveal and the official price announcement: the numbers above are still rumors. And remember that digital pre-orders can almost always be changed or cancelled before launch, so there is no reason to hurry.

More on FC 27: [Mbappé on the cover and the July 23 reveal](/en/newsletter/ea-fc-27-reveal-mbappe-cover-23-luglio), [release date and news](/en/newsletter/ea-fc-27-data-uscita-novita) and [how to prepare for FC 27](/en/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "ea-fc-27-reveal-mbappe-cover-23-luglio",
    title: "EA FC 27: Mbappé in copertina e reveal ufficiale il 23 luglio",
    description:
      "EA FC 27: Mbappé è la cover star ufficiale e il gameplay reveal è il 23 luglio. Cosa ha confermato davvero EA e cosa è ancora solo leak (uscita, open-world).",
    category: "News",
    date: "2026-07-22",
    dateLabel: "22 Luglio 2026",
    readingTime: "3 min",
    badge: "FC 27",
    heroImage: "/img/articles/ea-fc-27-reveal-mbappe-hero.jpg",
    heroAlt:
      "Grafica celebrativa di EA FC 27 Ultimate Edition con la data del trailer ufficiale: 23 luglio",
    excerpt:
      "EA conferma Mbappé cover star di EA FC 27 e fissa il reveal del gameplay al 23 luglio. Il resto (uscita a settembre, l'open-world, i prezzi) è ancora leak. Ti metto ordine tra vero e voci.",
    body: `Ci siamo, il nuovo capitolo sta arrivando. EA ha ufficializzato le prime due cose che contano davvero: chi c'è in copertina e quando vedremo il gioco. Il resto, per ora, sono voci. E qui provo a metterti ordine, cosi sai cosa è vero e cosa è ancora da confermare.

## Cosa è ufficiale (lo dice EA)

Due cose, confermate direttamente dai canali ufficiali di EA Sports:

- **Kylian Mbappé è la cover star** dell'Ultimate Edition di EA FC 27.
- **Il reveal del gameplay è il 23 luglio.** È il primo sguardo vero al gioco: come si muove, come gira, cosa cambia rispetto a quest'anno.

Fine. Su queste due puoi contarci al 100 per cento.

## Cosa è ancora un leak (occhio)

Intorno al reveal gira tanta roba che sembra ufficiale ma non lo è. Te la elenco al condizionale, perché finché non parla EA restano voci, per quanto insistenti:

- **Uscita prevista intorno al 25 settembre**, con qualche giorno di early access per chi prende l'Ultimate Edition e per gli abbonati EA Play. Da leak affidabili, ma non confermata.
- **Una nuova modalità open-world** (se ne parla come "FC The Grounds"), con avatar personalizzabili e spazi social. Se ne discute parecchio, EA non l'ha confermata.
- **Aggiornamenti a Carriera e Ultimate Team.** Logico aspettarseli, ma i dettagli veri li vedremo solo al reveal.

> ⚠️ Regola della casa: le indiscrezioni le do come indiscrezioni. Il quadro vero arriva dal reveal del 23 luglio.

## Cosa significa per chi gioca a Ultimate Team

Il nuovo gioco è vicino, e questo cambia le tue mosse già da adesso su FC 26:

- **Non svuotare il club a fine ciclo.** Con FC 27 dietro l'angolo, buttare crediti per l'ultimo top player rischia di essere denaro perso: quello che costruisci ora dura poche settimane.
- **Investi sul sapere, non solo sulle carte.** Moduli, PlayStyle, lettura delle tattiche: questa roba non si azzera con il cambio gioco. Chi capisce il perché di una giocata riparte avanti a settembre, chiunque abbia in squadra.
- **Guarda il reveal con occhio tecnico.** Non "che bello", ma: come sono i tempi della difesa, come reagiscono i portieri, quanto pesa la fisicità. Sono i dettagli che decidono se il meta cambierà davvero.

## Il consiglio del coach

Ogni anno il gioco nuovo riparte da zero per la maggior parte delle persone. Per chi ha basi solide, no. Il momento migliore per prepararsi a FC 27 non è settembre, è adesso: rifinisci i principi che restano validi sempre e arrivi al nuovo ciclo già un passo avanti.

Domani si vede il gioco. Io lo commento a caldo, tu preparati a giocarlo meglio degli altri.

Per approfondire: [EA FC 27: data d'uscita e novità](/newsletter/ea-fc-27-data-uscita-novita), [FC The Grounds, l'open-world spiegato](/newsletter/fc-the-grounds-open-world-ea-fc-27) e [Come prepararti a EA FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "EA FC 27: Mbappé on the Cover and Official Reveal on July 23",
      description:
        "EA FC 27: Mbappé is the official cover star and the gameplay reveal is July 23. What EA actually confirmed, and what is still just a leak (release, open-world).",
      category: "News",
      dateLabel: "July 22, 2026",
      heroAlt:
        "EA FC 27 Ultimate Edition celebratory graphic with the official trailer date: July 23",
      excerpt:
        "EA confirms Mbappé as EA FC 27 cover star and sets the gameplay reveal for July 23. Everything else (September launch, the open-world, pricing) is still a leak. Here is what is real and what is rumor.",
      body: `Here we go, the new chapter is coming. EA has made the first two things that really matter official: who is on the cover and when we will see the game. Everything else, for now, is just talk. Let me sort out what is true and what still has to be confirmed.

## What is official (straight from EA)

Two things, confirmed directly by EA Sports' official channels:

- **Kylian Mbappé is the cover star** of EA FC 27 Ultimate Edition.
- **The gameplay reveal is on July 23.** It is the first real look at the game: how it moves, how it plays, what changes from this year.

That is it. You can count on those two at 100 per cent.

## What is still a leak (careful)

Around the reveal there is a lot going around that looks official but is not. I will list it in the conditional, because until EA speaks it stays rumor, however insistent:

- **Release reportedly around September 25**, with a few days of early access for Ultimate Edition owners and EA Play subscribers. From reliable leaks, but not confirmed.
- **A new open-world mode** (talked about as "FC The Grounds"), with customizable avatars and social spaces. Heavily discussed, not confirmed by EA.
- **Career Mode and Ultimate Team updates.** Reasonable to expect, but the real details will only come at the reveal.

> ⚠️ House rule: rumors are given as rumors. The real picture comes from the July 23 reveal.

## What it means for Ultimate Team players

The new game is close, and that changes your moves on FC 26 already:

- **Do not empty your club at the end of the cycle.** With FC 27 around the corner, burning coins on one last top player risks being money wasted: what you build now lasts a few weeks.
- **Invest in knowledge, not just cards.** Formations, PlayStyles, reading tactics: this does not reset when the game changes. Whoever understands the why of a play starts ahead in September, no matter their squad.
- **Watch the reveal with a technical eye.** Not "how nice", but: how is defensive timing, how do keepers react, how much does physicality weigh. Those details decide whether the meta really changes.

## The coach's advice

Every year the new game starts from zero for most people. Not for those with solid foundations. The best time to prepare for FC 27 is not September, it is now: sharpen the principles that always hold and you arrive at the new cycle already a step ahead.

Tomorrow we see the game. I will break it down live, you get ready to play it better than the rest.`,
    },
  },
  {
    slug: "fc-the-grounds-open-world-ea-fc-27",
    title: "FC The Grounds: la modalità open-world di EA FC 27 (cosa sappiamo)",
    description:
      "FC The Grounds, la modalità open-world di EA FC 27 spiegata dai leak: cos'è, lo street football 5v5, i distretti a tema, la personalizzazione dell'avatar e il ritorno di Alex Hunter. Cosa sappiamo, e cosa è ancora rumor.",
    category: "News",
    date: "2026-06-30",
    dateLabel: "30 Giugno 2026",
    readingTime: "5 min",
    badge: "FC 27",
    heroImage: "/img/articles/fc-the-grounds-open-world-ea-fc-27-hero.jpg",
    heroAlt:
      "FC The Grounds, la modalità open-world di EA FC 27: quartiere notturno con campo da street football",
    excerpt:
      "EA FC 27 avrebbe un mondo aperto, FC The Grounds: avatar, street football 5v5, distretti a tema e il ritorno di Alex Hunter. La 'The City' del calcio, spiegata. Tutto ancora da leak.",
    body: `La novità più chiacchierata di EA FC 27 ha un nome: **FC The Grounds**, una **modalità open-world**. Sarebbe il primo mondo aperto di un gioco EA Sports, e farebbe al calcio quello che "The City" ha fatto a NBA 2K. Attenzione: tutto arriva da **leak e da un marchio registrato**, non da annunci ufficiali. Ecco cosa sappiamo, con i piedi per terra.

> ⚠️ Niente di confermato da EA: sono indiscrezioni e le do come tali. Il quadro vero arriverà al reveal di metà luglio.

## Cos'è FC The Grounds

Secondo i leak, The Grounds comparirebbe nel **menu principale** accanto a Ultimate Team, Kick-Off e Career Mode. Invece di scorrere menu statici, **giri con il tuo avatar** in un mondo online dove incontri altri giocatori, esplori e ti muovi liberamente. In pratica un **hub sociale** vivo, non una schermata.

## Cosa ci fai

- **Partite casual e street football 5v5**: sfide veloci sui campetti del mondo aperto.
- **Sfide della community** sparse per la mappa.
- **Personalizzazione dell'equipaggiamento** e dello stile da mostrare agli altri.

È pensata come la parte "social e divertimento" di FC, dove ritrovarsi tra una partita seria e l'altra.

## I distretti

Il mondo sarebbe diviso in **distretti a tema**, ognuno ispirato a una cultura calcistica: per esempio una zona da **street sudamericano**, un'altra con l'**atmosfera degli stadi europei**. Funzionerebbero da punti di ritrovo: chiacchierare, mostrare i cosmetici, formare squadre e party in modo naturale.

## Il tuo avatar

La personalizzazione riprenderebbe elementi dei **Pro Clubs**: creazione del personaggio, sistema di upgrade e tanti vestiti per distinguerti. Il tuo stile diventa la tua identità nel mondo.

## Il ritorno di Alex Hunter

Bella sorpresa per i nostalgici: **Alex Hunter**, il protagonista di "The Journey", tornerebbe in The Grounds. Forse come **NPC** (gestisce una base di allenamento) e, cosa più ghiotta, come **personaggio sbloccabile** da usare altrove nel gioco.

## "La The City del calcio"

L'idea è chiara: portare nel calcio quello che NBA 2K ha fatto con il suo mondo aperto sociale. Se funziona, cambia il modo di vivere il gioco fuori dalle partite competitive: non più solo menu, ma un posto dove stare.

## Il parere del coach

Sulla carta è la novità più eccitante degli ultimi anni. Ma resto **curioso e prudente**: un open-world vive o muore sui **server** e sulla **longevità**, deve restare pieno di gente e dare motivi per tornarci. Per chi gioca competitivo non cambierà l'Ultimate Team, ma può rendere il gioco molto più divertente nel mezzo. Aspettiamo il reveal per i dettagli veri.

## Quando arriva

The Grounds dovrebbe uscire **al lancio di FC27** (atteso a settembre 2026), magari con contenuti che si aggiungono a tappe. La conferma e il primo trailer sono attesi a **metà luglio**. Trovi tutto il resto su FC27 qui: [EA FC 27: tutto quello che sappiamo](/newsletter/ea-fc-27-data-uscita-novita), e i consigli per arrivare pronto qui: [Come prepararti a EA FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    en: {
      title: "FC The Grounds: EA FC 27's Open-World Mode (Everything We Know)",
      description:
        "FC The Grounds, EA FC 27's open-world mode explained from the leaks: what it is, 5v5 street football, themed districts, avatar customization and the return of Alex Hunter. What we know, and what is still rumor.",
      excerpt:
        "EA FC 27 would have an open world, FC The Grounds: an avatar, 5v5 street football, themed districts and the return of Alex Hunter. Football's 'The City', explained. All still from leaks.",
      category: "News",
      dateLabel: "June 30, 2026",
      heroAlt:
        "FC The Grounds, EA FC 27's open-world mode: a night neighborhood with a street football court",
      body: `The most talked-about feature of EA FC 27 has a name: **FC The Grounds**, an **open-world mode**. It would be the first open world in an EA Sports game, doing for football what "The City" did for NBA 2K. A heads-up: everything comes from **leaks and a registered trademark**, not official announcements. Here is what we know, with both feet on the ground.

> ⚠️ Nothing is confirmed by EA: these are rumors and I treat them as such. The real picture will come at the mid-July reveal.

## What FC The Grounds is

According to the leaks, The Grounds would appear in the **main menu** next to Ultimate Team, Kick-Off and Career Mode. Instead of scrolling through static menus, you **walk around with your avatar** in an online world where you meet other players, explore and move freely. Basically a living **social hub**, not a screen.

## What you do there

- **Casual matches and 5v5 street football**: quick challenges on the courts of the open world.
- **Community challenges** scattered across the map.
- **Equipment customization** and a style to show off to others.

It is designed as the "social and fun" side of FC, a place to hang out between serious games.

## The districts

The world would be split into **themed districts**, each inspired by a football culture: for example a **South American street** area, another with the **atmosphere of European stadiums**. They would work as meeting points: chatting, showing off cosmetics, forming teams and parties naturally.

## Your avatar

Customization would borrow from **Pro Clubs**: character creation, an upgrade system and plenty of clothing to stand out. Your style becomes your identity in the world.

## The return of Alex Hunter

A nice surprise for the nostalgic: **Alex Hunter**, the protagonist of "The Journey", would return in The Grounds. Perhaps as an **NPC** (running a training base) and, most excitingly, as an **unlockable character** to use elsewhere in the game.

## "Football's The City"

The idea is clear: bring to football what NBA 2K did with its open-world social space. If it works, it changes how you experience the game outside competitive matches: no longer just menus, but a place to be.

## The coach's take

On paper it is the most exciting feature in years. But I stay **curious and cautious**: an open world lives or dies on its **servers** and its **longevity**, it has to stay full of people and give you reasons to come back. For competitive players it will not change Ultimate Team, but it can make the game a lot more fun in between. Let us wait for the reveal for the real details.

## When it arrives

The Grounds should launch **with FC27** (expected September 2026), possibly with content added in stages. Confirmation and the first trailer are expected in **mid-July**. You will find everything else on FC27 here: [EA FC 27: everything we know](/newsletter/ea-fc-27-data-uscita-novita), and the tips to arrive ready here: [How to get ready for EA FC 27](/newsletter/come-prepararti-a-ea-fc-27).`,
    },
  },
  {
    slug: "festival-of-football-path-to-glory-investire",
    title: "Festival of Football e Path to Glory: come investire durante il Mondiale",
    description:
      "Il Festival of Football e le carte Path to Glory di EA FC 26 spiegate: come funzionano gli upgrade dinamici legati al Mondiale 2026, come investire comprando prima dell'upgrade, gestione del rischio ed errori da evitare.",
    category: "Mercato",
    date: "2026-06-27",
    dateLabel: "27 Giugno 2026",
    readingTime: "6 min",
    badge: "MERCATO",
    heroImage: "/img/articles/festival-of-football-path-to-glory-investire-hero.jpg",
    heroAlt:
      "Festival of Football e Path to Glory: come investire durante il Mondiale su EA FC 26, trofeo e carte in salita",
    excerpt:
      "Le Path to Glory salgono se la nazionale avanza nel Mondiale: ecco come investire con metodo. Compra prima dell'upgrade, diversifica, gestisci il rischio ed evita gli errori che ti svuotano i crediti.",
    body: `Il **Mondiale 2026** è nel vivo e in EA FC 26 è esploso il **Festival of Football**, il mega-evento estivo a tema Coppa del Mondo. Il pezzo forte sono le carte **Path to Glory**, e per chi sa muoversi sul mercato è uno dei momenti migliori dell'anno per fare crediti. Ma serve metodo, non istinto. Ti spiego come funzionano e come investire senza farti male.

## Come funzionano le Path to Glory

Le Path to Glory sono carte **dinamiche**: partono con un upgrade base e **si potenziano man mano che la loro nazionale avanza nel Mondiale reale**. Più la squadra va avanti (passa il girone, vince agli ottavi e così via), più la carta sale di overall, e quasi sempre sale anche di prezzo.

Due cose importanti:
- Le carte restano nei pacchetti solo per un periodo limitato (di solito una settimana), poi escono. Da quel momento **l'offerta non cresce più**: diventano sempre più rare.
- L'upgrade è legato ai risultati veri. Quindi investire su una Path to Glory è, in pratica, **scommettere su quanto andrà avanti quella nazionale**.

## La strategia: comprare prima dell'upgrade

Il principio è semplice: **il valore si crea prima della partita, non dopo.** Se compri la carta di un giocatore la cui nazionale è favorita per il prossimo match, e quella vince, la carta riceve il boost e il prezzo sale. Hai comprato "scontato" e ora vale di più.

Come muoversi:
- Guarda il **calendario reale**: cerca nazionali con un match abbordabile in arrivo e una carta non ancora potenziata.
- **Compra prima** dell'incontro, quando il prezzo è ancora basso.
- Dopo l'upgrade, **vendi sul rialzo** oppure tieni se pensi che la nazionale possa andare ancora avanti (e la carta salire ancora).

## Gestione del rischio (la parte che salva i crediti)

Qui si separano quelli che fanno crediti da quelli che si scottano:
- **Diversifica**: non mettere tutto su una sola nazionale. Se quella esce dal Mondiale, la carta smette di crescere e il prezzo crolla.
- **Occhio alle eliminazioni**: una carta di una nazionale a forte rischio di uscire è una scommessa pericolosa, anche se costa poco.
- **Sfrutta la rarità**: le carte uscite dai pacchetti, con l'offerta ferma, tendono a reggere meglio il prezzo. Spesso vale più una carta "vecchia" e rara di una nuova ancora in circolazione.
- Non immobilizzare tutti i crediti: tieni sempre un margine per gli affari improvvisi (bids e snipes quando il mercato si muove).

## Gli errori da evitare

- **Comprare dopo l'upgrade**: paghi la carta al massimo, con poco margine di crescita. Il momento giusto è prima.
- **Inseguire l'hype**: se tutti comprano un giocatore, il prezzo è già gonfiato.
- **Panic selling**: se una nazionale perde una partita ma non è eliminata, non svendere nel panico. A volte conviene aspettare il match dopo.
- **Investire i soldi veri** pensando di "portarti avanti": ricordati che a settembre arriva FC27 e l'Ultimate Team riparte da zero (ne parlo qui: [Come prepararti a EA FC 27](/newsletter/come-prepararti-a-ea-fc-27)).

## Il principio del coach

Il Festival of Football è un'occasione vera per chi ama il mercato, e con il Mondiale che muove i prezzi ogni giorno c'è da divertirsi. Ma tieni la testa: **fai crediti per goderti questa fine di FC26**, non per accumulare in vista del futuro. Compra con metodo, diversifica, e quando una carta ti ha dato il suo rialzo, incassa.

## Riepilogo

> **✓ DA FARE**
> — Compra le Path to Glory prima dell'upgrade, su nazionali con match favorevoli
> — Diversifica su più nazionali per ridurre il rischio
> — Vendi sul rialzo dopo l'avanzamento, o tieni se può salire ancora
> — Sfrutta le carte rare uscite dai pacchetti
>
> **✕ DA EVITARE**
> — Comprare dopo l'upgrade (paghi al massimo)
> — Puntare tutto su una sola nazionale (se esce, crolli)
> — Panic selling dopo una sconfitta non decisiva
> — Spendere soldi veri pensando al lungo periodo (a settembre FC27 azzera tutto)`,
    en: {
      title: "Festival of Football & Path to Glory: How to Invest During the World Cup",
      description:
        "EA FC 26's Festival of Football and Path to Glory cards explained: how the dynamic upgrades tied to the 2026 World Cup work, how to invest by buying before the upgrade, risk management and the mistakes to avoid.",
      excerpt:
        "Path to Glory cards rise as the nation advances in the World Cup: here is how to invest with a method. Buy before the upgrade, diversify, manage the risk and avoid the mistakes that drain your coins.",
      category: "Market",
      dateLabel: "June 27, 2026",
      heroAlt:
        "Festival of Football and Path to Glory: how to invest during the World Cup on EA FC 26, trophy and rising cards",
      body: `The **2026 World Cup** is in full swing and in EA FC 26 the **Festival of Football** has kicked off, the World Cup themed summer mega-event. The highlight is the **Path to Glory** cards, and for anyone who knows how to move on the market it is one of the best times of the year to make coins. But it takes a method, not instinct. Here is how they work and how to invest without getting burned.

## How Path to Glory cards work

Path to Glory cards are **dynamic**: they start with a base upgrade and **get boosted as their nation advances in the real World Cup**. The further the team goes (out of the group, wins in the round of 16 and so on), the more the card rises in overall, and almost always in price too.

Two important things:
- The cards stay in packs only for a limited time (usually a week), then they leave. From that moment **the supply stops growing**: they become rarer and rarer.
- The upgrade is tied to real results. So investing in a Path to Glory is basically **betting on how far that nation will go**.

## The strategy: buy before the upgrade

The principle is simple: **value is created before the match, not after.** If you buy the card of a player whose nation is favoured for the next match, and they win, the card gets the boost and the price rises. You bought it "discounted" and now it is worth more.

How to move:
- Look at the **real schedule**: find nations with a winnable match coming up and a card that has not been boosted yet.
- **Buy before** the match, while the price is still low.
- After the upgrade, **sell into the rise** or hold if you think the nation can go further (and the card rise more).

## Risk management (the part that saves your coins)

This is where the ones who make coins split from the ones who get burned:
- **Diversify**: do not put everything on one nation. If it goes out of the World Cup, the card stops growing and the price crashes.
- **Watch the eliminations**: a card from a nation at strong risk of going out is a dangerous bet, even if it is cheap.
- **Use the rarity**: cards that have left packs, with supply frozen, tend to hold their price better. Often an "old" rare card is worth more than a new one still in circulation.
- Do not lock up all your coins: always keep a margin for sudden deals (bids and snipes when the market moves).

## The mistakes to avoid

- **Buying after the upgrade**: you pay top price with little room to grow. The right moment is before.
- **Chasing the hype**: if everyone is buying a player, the price is already inflated.
- **Panic selling**: if a nation loses a match but is not eliminated, do not dump in a panic. Sometimes it is worth waiting for the next game.
- **Spending real money** thinking you will "get ahead": remember that in September FC27 arrives and Ultimate Team resets to zero (I cover it here: [How to get ready for EA FC 27](/newsletter/come-prepararti-a-ea-fc-27)).

## The coach's take

The Festival of Football is a real opportunity for those who love the market, and with the World Cup moving prices every day there is fun to be had. But keep your head: **make coins to enjoy this end of FC26**, not to hoard for the future. Buy with a method, diversify, and when a card has given you its rise, cash in.

## Recap

> **✓ DO**
> — Buy Path to Glory cards before the upgrade, on nations with favourable matches
> — Diversify across several nations to reduce the risk
> — Sell into the rise after the advance, or hold if it can go higher
> — Use the rare cards that have left packs
>
> **✕ AVOID**
> — Buying after the upgrade (you pay top price)
> — Putting everything on a single nation (if it goes out, you crash)
> — Panic selling after a non-decisive defeat
> — Spending real money thinking long term (in September FC27 resets everything)`,
    },
  },
  {
    slug: "come-prepararti-a-ea-fc-27",
    title: "Come prepararti a EA FC 27: cosa fare ora (e cosa non fare su FC26)",
    description:
      "La guida del coach per arrivare pronto a EA FC 27: come gestire crediti e tempo negli ultimi mesi di FC26, quali fondamentali allenare (si portano avanti), le date di reveal, pre-order e uscita, e gli errori costosi da evitare.",
    category: "Guide",
    date: "2026-06-24",
    dateLabel: "24 Giugno 2026",
    readingTime: "6 min",
    badge: "GUIDA",
    heroImage: "/img/articles/come-prepararti-a-ea-fc-27-hero.jpg",
    heroAlt:
      "Preparati a EA FC 27: checklist e calendario verso settembre, la guida del coach",
    excerpt:
      "Mancano 3 mesi a EA FC 27: ecco cosa fare ora (e cosa no). Pianifica i crediti, allena i fondamentali che restano, prepara il setup ed evita gli errori che a settembre ti costano caro.",
    body: `Mancano poco più di tre mesi a **EA FC 27** (uscita attesa il 25 settembre 2026). Questi ultimi mesi di FC26 non sono tempo perso: gestiti bene, ti fanno arrivare al lancio davanti agli altri. Da ex pro ti dico cosa fare ora, punto per punto, e soprattutto cosa **non** fare per non buttare crediti e tempo.

## 1. Pianifica i tuoi crediti

La regola d'oro: **a settembre l'Ultimate Team riparte da zero.** Club, rosa e progressi non si trasferiscono al nuovo capitolo. Quindi non ha senso accumulare crediti "per il lungo periodo" o investire ora in carte costosissime sperando che valgano di più: tra poco non le userai più.

Cosa fare invece: usa i crediti per **divertirti adesso**, completa gli obiettivi che ti interessano, prova le carte che hai sempre voluto. Meglio un mese di partite con la squadra dei sogni che un tesoretto che a settembre non vale niente.

## 2. Allena le skill (queste te le porti su FC27)

Qui c'è la notizia buona: il motore resta **Frostbite**, quindi i **fondamentali non cambiano**. Tutto quello che alleni ora te lo ritrovi su FC27:
- la **difesa** (temporeggiare, switchare il giocatore giusto, far togliere palla alla CPU);
- i **movimenti di corpo** e la protezione palla;
- il **fraseggio** e la lettura della partita.

Se usi questi mesi per migliorare i fondamentali invece di rincorrere il meta del momento, a settembre parti già un gradino sopra. Le carte cambiano ogni anno, la tua mano no. Trovi i concetti nella [Scuola Denuzzo](/newsletter#scuola-denuzzo).

## 3. Conosci le novità

Arrivare informati al day-one fa la differenza: sai cosa comprare, quali modalità provare, dove conviene spendere. Le novità attese di FC27 (la modalità open-world The Grounds, l'Ultimate Team rivisto, il Career Mode rifatto, la difesa ribilanciata) le trovi spiegate qui: [EA FC 27: tutto quello che sappiamo](/newsletter/ea-fc-27-data-uscita-novita). Tienila d'occhio, la aggiorno a ogni notizia.

## 4. Prepara la squadra e il setup

Due cose pratiche da sistemare ora:
- **Il setup**: impostazioni, controller, postazione. Arrivare al lancio con i settaggi già rodati ti fa risparmiare le prime partite di assestamento, quelle dove tutti perdono punti.
- **La testa**: decidi che tipo di giocatore vuoi essere su FC27 (Rivals, Champions, divertimento). Il day-one premia chi ha un piano, non chi improvvisa.

## 5. Tieni d'occhio le date

- **Reveal ufficiale**: atteso a metà luglio, la settimana della finale dei Mondiali.
- **Pre-order**: dovrebbero aprire il **15 luglio 2026**. Le edizioni Ultimate danno l'**accesso anticipato** (circa una settimana prima del lancio).
- **Uscita**: attesa il **25 settembre 2026**.

Se giochi seriamente, l'accesso anticipato vale: quei primi giorni con il mercato vergine sono i migliori per costruire crediti.

## Evita gli errori costosi

> **✓ DA FARE**
> — Spendi i crediti ora per divertirti e completare obiettivi
> — Allena i fondamentali (difesa, movimenti, fraseggio): si portano su FC27
> — Informati sulle novità e prepara il setup
> — Segna le date: pre-order 15 luglio, uscita 25 settembre
>
> **✕ DA EVITARE**
> — Investire in carte costose pensando al lungo periodo (a settembre si azzera)
> — Accumulare crediti "per dopo": non si trasferiscono
> — Spendere soldi veri a fine ciclo sperando di "portarti avanti"
> — Rincorrere il meta invece di migliorare la tua mano

Tre mesi sono tanti se li usi bene. Divertiti con la fine di FC26, allena i fondamentali e arriva a settembre pronto a fare il salto.`,
    en: {
      title: "How to Get Ready for EA FC 27: What to Do Now (and What Not to Do on FC26)",
      description:
        "The coach's guide to arriving ready for EA FC 27: how to handle coins and time in FC26's final months, which fundamentals to train (they carry over), the reveal, pre-order and release dates, and the costly mistakes to avoid.",
      excerpt:
        "Three months to EA FC 27: here is what to do now (and what not to). Plan your coins, train the fundamentals that carry over, prepare your setup and avoid the mistakes that cost you in September.",
      category: "Guides",
      dateLabel: "June 24, 2026",
      heroAlt:
        "Get ready for EA FC 27: checklist and calendar toward September, the coach's guide",
      body: `EA FC 27 is just over three months away (release expected on September 25, 2026). These final months of FC26 are not wasted time: handled well, they get you to launch ahead of everyone else. As a former pro, here is what to do now, point by point, and above all what **not** to do so you do not waste coins and time.

## 1. Plan your coins

The golden rule: **in September, Ultimate Team resets to zero.** Club, squad and progress do not carry over to the new edition. So there is no point hoarding coins "for the long run" or investing now in very expensive cards hoping they will be worth more: soon you will not use them anymore.

What to do instead: use your coins to **have fun now**, complete the objectives you care about, try the cards you always wanted. Better a month of games with your dream squad than a stash that is worth nothing in September.

## 2. Train your skills (these carry over to FC27)

Here is the good news: the engine stays **Frostbite**, so the **fundamentals do not change**. Everything you train now you will find again on FC27:
- **defending** (containing, switching to the right player, letting the CPU win the ball);
- **body feints** and ball shielding;
- **passing combinations** and reading the game.

If you use these months to improve the fundamentals instead of chasing the current meta, in September you start a step ahead. The cards change every year, your hands do not. You will find the concepts in [Denuzzo School](/newsletter#scuola-denuzzo).

## 3. Know what is coming

Arriving informed on day one makes the difference: you know what to buy, which modes to try, where it is worth spending. The expected FC27 features (the open-world mode The Grounds, the revamped Ultimate Team, the rebuilt Career Mode, rebalanced defending) are explained here: [EA FC 27: everything we know](/newsletter/ea-fc-27-data-uscita-novita). Keep an eye on it, I update it with every piece of news.

## 4. Prepare the squad and the setup

Two practical things to sort now:
- **The setup**: settings, controller, your station. Arriving at launch with your settings already dialled in saves you those first adjustment games, the ones where everyone drops points.
- **The mindset**: decide what kind of player you want to be on FC27 (Rivals, Champions, just for fun). Day one rewards those who have a plan, not those who improvise.

## 5. Keep an eye on the dates

- **Official reveal**: expected in mid-July, the week of the World Cup final.
- **Pre-order**: should open on **July 15, 2026**. The Ultimate editions give **early access** (about a week before launch).
- **Release**: expected on **September 25, 2026**.

If you play seriously, early access is worth it: those first days with a fresh market are the best for building coins.

## Avoid the costly mistakes

> **✓ DO**
> — Spend your coins now to have fun and complete objectives
> — Train the fundamentals (defending, movement, passing): they carry over to FC27
> — Get informed on the features and prepare your setup
> — Mark the dates: pre-order July 15, release September 25
>
> **✕ AVOID**
> — Investing in expensive cards thinking long term (it all resets in September)
> — Hoarding coins "for later": they do not carry over
> — Spending real money at the end of the cycle hoping to "get ahead"
> — Chasing the meta instead of improving your own hands

Three months is a lot if you use them well. Enjoy the end of FC26, train the fundamentals and get to September ready to make the jump.`,
    },
  },
  {
    slug: "ea-fc-27-data-uscita-novita",
    title: "EA FC 27: data d'uscita, novità e leak (tutto quello che sappiamo)",
    description:
      "EA FC 27: data d'uscita attesa (25 settembre 2026), reveal e pre-order di luglio, piattaforme, edizioni e prezzi, cover, e tutte le novità e i leak (FC The Grounds open-world, Ultimate Team, Career Mode). Pagina aggiornata.",
    category: "News",
    date: "2026-06-21",
    dateLabel: "21 Giugno 2026",
    readingTime: "6 min",
    badge: "FC 27",
    heroImage: "/img/articles/ea-fc-27-data-uscita-novita-hero.jpg",
    heroAlt:
      "EA FC 27: copertina con data d'uscita, novità e leak, stadio e carte olografiche",
    excerpt:
      "Data d'uscita, piattaforme, edizioni, cover e le novità più chiacchierate (open-world The Grounds, carte olografiche, Career Mode): tutto quello che sappiamo su EA FC 27, tra confermato e rumor.",
    body: `**EA FC 27 si avvicina.** Il nuovo capitolo dovrebbe uscire a settembre 2026 e nelle prossime settimane EA inizierà a togliere i veli. Qui trovi tutto quello che sappiamo finora, diviso tra **confermato** e **rumor**, così non ti fai un'idea sbagliata. Aggiorno questa pagina a ogni novità fino al lancio.

> ⚠️ Buona parte delle novità arriva da leak e indiscrezioni, non da annunci ufficiali. Le ho segnalate come "rumor": prendile con le pinze finché EA non conferma.

## Quando esce EA FC 27

La data attesa è il **25 settembre 2026**, con **accesso anticipato intorno al 18 settembre** per chi prende le edizioni Ultimate. Attenzione: non è ancora un annuncio ufficiale di EA. Il **reveal vero e proprio è previsto per la settimana della finale dei Mondiali** (a metà luglio), e i **pre-order dovrebbero aprire il 15 luglio 2026**. Da lì in poi arriveranno trailer, cover e dettagli concreti.

## Su quali piattaforme

EA FC 27 è atteso su **PS5 e PS4, Xbox Series X|S e Xbox One, Nintendo Switch e Switch 2, PC (EA App, Steam ed Epic Games) e Amazon Luna**. In pratica, le stesse piattaforme di FC26.

## Edizioni e prezzo

Dovrebbero esserci tre edizioni: **Standard, Ultimate e Ultimate+**. I prezzi tipici al lancio sono intorno a **79,99€ per la Standard** e **109,99€ per la Ultimate**. Come sempre, le edizioni superiori danno l'accesso anticipato e i bonus per Ultimate Team.

## La cover

Il nome più chiacchierato per la copertina è **Ousmane Dembélé** (rumor): comparirebbe già nei menu e nei materiali delle prime build. La conferma dovrebbe arrivare insieme al pre-order.

## Le novità più chiacchierate (rumor)

Qui siamo nel campo dei leak, quindi tutto da confermare. Ma il quadro è interessante:

- **FC The Grounds:** la novità più grossa. Sarebbe una **modalità open-world / hub sociale** dove esplori, fai mini-giochi (Rush, foot tennis) e partite casual. Sarebbe il primo open-world di un gioco EA Sports.
- **Ultimate Team:** SBC **completabili con un click**, possibilità di mettere **11 doppioni dello stesso giocatore** in una SBC (finalmente), e nuove **carte olografiche** con autografi e numeri seriali limitati per icone ed eroi.
- **Career Mode:** una revisione profonda, con **mercato trasferimenti rifatto** (si parla di buy-back clause), settore giovanile, tournée pre-stagione e management internazionale.
- **Gameplay:** motore ancora **Frostbite**, ma con AI più intelligente, **difesa ribilanciata** dopo le lamentele su FC26 e stop ad alcuni exploit (tipo le uscite a vuoto del portiere).
- **Ritorni:** il **Camp Nou**, la nazionale del **Brasile**, l'AFC Asian Cup e **Alex Hunter** di "The Journey", più nuove icone.

## Il parere del coach

Da chi ci gioca a livello competitivo, la notizia che aspetto di più è la **difesa ribilanciata**. Su FC26 difendere è stato un calvario per tanti, e se EA sistema i contrasti e le coperture, il gioco diventa subito più equo e divertente. Le novità su Ultimate Team (un click sulle SBC, i doppioni utilizzabili) sono di buon senso e ci fanno solo risparmiare tempo. Sull'open-world resto curioso ma prudente: bello sulla carta, conta come lo realizzano.

Il consiglio? Non spendere crediti o soldi su FC26 pensando al lungo periodo: a settembre si riparte da zero. Goditi questa fine di FC26 e tieni gli occhi su FC27.

## Aggiornamenti

Aggiorno questa pagina ogni volta che esce una notizia ufficiale: cover, trailer, data definitiva, gameplay deep dive. Torna a controllarla nelle prossime settimane.`,
    en: {
      title: "EA FC 27: Release Date, Features and Leaks (Everything We Know)",
      description:
        "EA FC 27: expected release date (September 25, 2026), July reveal and pre-orders, platforms, editions and prices, the cover, and all the features and leaks (FC The Grounds open-world, Ultimate Team, Career Mode). Updated page.",
      excerpt:
        "Release date, platforms, editions, cover and the most talked-about features (open-world The Grounds, holographic cards, Career Mode): everything we know about EA FC 27, between confirmed and rumor.",
      category: "News",
      dateLabel: "June 21, 2026",
      heroAlt:
        "EA FC 27: cover with release date, features and leaks, stadium and holographic cards",
      body: `**EA FC 27 is coming.** The new edition should release in September 2026 and EA will start lifting the curtain over the coming weeks. Here is everything we know so far, split between **confirmed** and **rumor**, so you do not get the wrong idea. I update this page with every new development until launch.

> ⚠️ A lot of this comes from leaks and rumors, not official announcements. I have flagged them as "rumor": take them with a pinch of salt until EA confirms.

## When does EA FC 27 come out

The expected date is **September 25, 2026**, with **early access around September 18** for those who get the Ultimate editions. Note: this is not an official EA announcement yet. The proper **reveal is expected during the week of the World Cup final** (mid-July), and **pre-orders should open on July 15, 2026**. From there we will get trailers, the cover and concrete details.

## On which platforms

EA FC 27 is expected on **PS5 and PS4, Xbox Series X|S and Xbox One, Nintendo Switch and Switch 2, PC (EA App, Steam and Epic Games) and Amazon Luna**. Basically the same platforms as FC26.

## Editions and price

There should be three editions: **Standard, Ultimate and Ultimate+**. Typical launch prices are around **79.99 for the Standard** and **109.99 for the Ultimate**. As always, the higher editions give early access and Ultimate Team bonuses.

## The cover

The most talked-about name for the cover is **Ousmane Dembélé** (rumor): he reportedly already shows up in the menus and assets of early builds. Confirmation should come with the pre-order.

## The most talked-about features (rumor)

We are in leak territory here, so all to be confirmed. But the picture is interesting:

- **FC The Grounds:** the biggest one. It would be an **open-world / social hub mode** where you explore, play mini-games (Rush, foot tennis) and casual matches. It would be the first open-world in an EA Sports game.
- **Ultimate Team:** **one-click SBC completion**, the ability to put **11 duplicates of the same player** into an SBC (finally), and new **holographic cards** with autographs and limited serial numbers for icons and heroes.
- **Career Mode:** a deep overhaul, with a **rebuilt transfer market** (a buy-back clause is rumored), youth academy, preseason tours and international management.
- **Gameplay:** still the **Frostbite** engine, but with smarter AI, **rebalanced defending** after the FC26 complaints, and a stop to some exploits (like keeper rushes).
- **Returns:** the **Camp Nou**, the **Brazil** national team, the AFC Asian Cup and **Alex Hunter** from The Journey, plus new icons.

## The coach's take

As someone who plays competitively, the thing I am waiting for most is the **rebalanced defending**. On FC26 defending has been a nightmare for many, and if EA fixes the tackling and the cover, the game instantly becomes fairer and more fun. The Ultimate Team changes (one click on SBCs, usable duplicates) are common sense and just save us time. On the open-world I stay curious but cautious: nice on paper, it depends on how they pull it off.

My advice? Do not spend coins or money on FC26 thinking long term: in September it all resets. Enjoy this end of FC26 and keep an eye on FC27.

## Updates

I update this page every time there is official news: cover, trailer, final date, gameplay deep dive. Check back over the coming weeks.`,
    },
  },
  {
    slug: "ea-fc-26-mercato-crollato",
    title: "EA FC 26: il mercato è crollato (promo Greats of the Game)",
    description:
      "Greats of the Game ha fatto crollare il mercato di EA FC 26: pack weight altissimo, icone economiche, TOTS a picco. Perché è successo, i Path to Glory bruciati, gli EVO da non perdere e cosa comprare adesso.",
    category: "Mercato",
    date: "2026-06-20",
    dateLabel: "20 Giugno 2026",
    readingTime: "7 min",
    badge: "MERCATO",
    heroImage: "/img/articles/ea-fc-26-mercato-crollato-hero.jpg",
    heroAlt:
      "EA FC 26: il mercato è crollato con la promo Greats of the Game, grafico dei prezzi in picchiata",
    excerpt:
      "Prezzi giù oltre il 50%: icone ovunque, TOTS crollati, Path to Glory bruciati. La guida al mercato EA FC 26: cosa comprare, cosa evitare e come fare crediti nel caos.",
    body: `La promo **Greats of the Game** ha ribaltato il mercato di EA FC 26. Il motivo è uno solo: il **pack weight** di queste carte è altissimo, escono dappertutto, e questo ha fatto crollare i prezzi di mezzo mercato. Su alcune carte parliamo di cali **oltre il 50%** in un giorno. Ecco cosa sta succedendo e, soprattutto, cosa conviene fare adesso.

## Perché il mercato è crollato

Quando le icone escono facilmente dai pacchetti, i prezzi scendono, e basta guardare il mercato per capirlo: uno Zinedine Zidane 97 a circa 1,5 milioni, con pagine e pagine di copie in vendita, ti dice tutto. Gareth Bale, 98 di velocità e quattro PlayStyle+, sta sotto il milione.

L'effetto si è propagato a catena:
- **Le icone costano poco**, quindi nessuno vuole più tenere carte "normali" sopravvalutate. Perché usare un centrocampista da 1,7 milioni quando con 500k prendi un'icona di valore simile?
- **I TOTS sono crollati**: l'arrivo di un pacchetto TOTS scambiabile ha riempito il mercato. Bruno Fernandes è passato da 1,3 milioni a circa 600k in un giorno, e tante carte Team of the Season sono finite a 12k.
- **Gli EVO si svendono**: gente che aveva evoluto un Vieira (era 6 milioni qualche settimana fa) ora cancella l'EVO, lo vende e ricompra la carta a meno.

## I Path to Glory bruciati

Chi aveva investito sulle carte live in vista del Mondiale si è scottato: la live di Florian Wirtz da 2 milioni è scesa a 1,2-1,3, Kvaratskhelia da circa 1,5 milioni a 900k. Se hai queste carte stai perdendo crediti, è normale.

Ma non è tutto da buttare: i PTG **non escono più dai pacchetti**, quindi l'offerta non cresce. C'è ancora spazio per investire, a patto di scegliere bene. La chiave sono i **prossimi match**: cerca le carte live non ancora upgradate e con un calendario favorevole (un Araujo con Uruguay-Arabia Saudita, i portoghesi tipo Ruben Dias). Se la nazionale vince, arriva il +1 e la carta sale.

## Cosa fare adesso sul mercato

Regola da ex pro: **quando tutto crolla, è il momento migliore per fare crediti.** La gente si spaventa, smette di tradare e si creano affari ovunque.
- **Bids e snipes**: è ora che fai la differenza. Un Bruno Fernandes TOTS appena packato finisce su offerte bassissime; un Harry Kane TOTS sceso da 700k a 380k lo puoi vincere a bid sui 320k e rivenderlo subito a 380-390k.
- **Attenzione ai TOTS**: stanno ancora scendendo per l'offerta scambiabile, non riempirti la rosa pensando che siano un investimento.
- **Carte che escono dai pacchetti oggi**: gli Star Performer (Messi, Mbappé, Haaland, Balagán e altri) lasciano i pack. Diventano rare e chi le vuole evolvere le cerca, quindi possono salire nei prossimi giorni.

## Gli EVO da non perdere

Il bello di questa fase sono le evoluzioni:
- **Cameroon King** (riferimento Eto'o): 91 da attaccante, fino a 95 di tiro e chimica icona, ma costa 125k.
- **Built for Glory**: EVO gratis, +2 overall (max 90) con bei boost di dribbling e passaggio, ottima per concatenare.
- **Attacking Artistry** (training camp): +4 a passo, tiro, passaggio e dribbling fino a 95, più Passaggio Incisivo+. Ha un tempo di attesa di un paio di giorni.
- **Gold Standard EVO**: è **tornato** nello store dei token (500 token). Max 92, ci infili i difensori e li porti a numeri folli (93 passo, 95 difesa, 94 fisico). Se vivi di EVO, questo è oro.

## Obiettivo Africa: il JJ Okocha

Tra gli obiettivi spicca quello africano, che regala il **JJ Okocha** e premi ottimi (un 95 da allenatore, gettoni, EVO forti come "Do it like Yaya"). Serve una rosa specifica (Mané, Drogba, un centrocampista ivoriano, un'ala destra egiziana e una sinistra sudafricana) e bastano sei-sette partite, molte completabili anche a difficoltà bassa. Una sola richiesta (rovesciata e tre gol a partita) va fatta a livello Campione: falla contro la squadra più scarsa possibile e la chiudi.

## SBC deboli, ma il menu grind è elite

Lato SBC questa settimana c'è poco di interessante: il Figo da 534k non vale, meglio mettere il tuo fodder negli **icon pick** o nei player pick 92+ di tutti i giorni. Il **menu grind** invece è ottimo: comuni oro nel 77x5, poi i rari nei pacchetti upgrade (84x2, 83+, 82+), e ti ritrovi materiale per craftare quasi tutto. C'è anche un upgrade TOTS ripetibile a 22k che, con il fodder così economico, è quasi una scommessa divertente.

## Riepilogo

> **✓ DA FARE**
> — Sfrutta il crollo: bids e snipes sui TOTS svalutati per fare crediti
> — Investi sui PTG con il calendario giusto (carte non ancora upgradate)
> — Approfitta degli EVO: Built for Glory (gratis) e il ritorno del Gold Standard
> — Fai l'obiettivo Africa per il JJ Okocha e gli EVO premio
>
> **✕ DA EVITARE**
> — Riempirti la rosa di TOTS pensando che siano un investimento (scendono ancora)
> — Farti prendere dal panic selling sui Path to Glory
> — SBC costose come il Figo: il fodder rende di più negli icon/player pick

Il mercato è nel caos, ma il caos è il momento di chi sa leggere i prezzi. Compra, usa, rivendi quando hai finito e tieni i crediti pronti per i prossimi affari.`,
    en: {
      title: "EA FC 26 Market Crash: Greats of the Game Destroyed Prices",
      description:
        "Greats of the Game crashed the EA FC 26 market: huge pack weight, cheap icons, TOTS tanking. Why it happened, the burned Path to Glory cards, the EVOs to grab and what to buy now.",
      excerpt:
        "Prices down over 50%: icons everywhere, TOTS crashed, Path to Glory burned. The EA FC 26 market guide: what to buy, what to avoid and how to make coins in the chaos.",
      category: "Market",
      dateLabel: "June 20, 2026",
      heroAlt:
        "EA FC 26 market crash with the Greats of the Game promo, price chart plummeting",
      body: `The **Greats of the Game** promo has flipped the EA FC 26 market upside down. The reason is simple: the **pack weight** of these cards is huge, they come out everywhere, and that has crashed the prices of half the market. On some cards we are talking drops of **over 50%** in a single day. Here is what is happening and, most importantly, what is worth doing now.

## Why the market crashed

When icons come out of packs easily, prices just fall, and you only have to look at the market to see it: a Zinedine Zidane 97 at around 1.5 million, with pages and pages of copies for sale, tells you everything. Gareth Bale, 98 pace and four PlayStyle+, sits under a million.

The effect spread like a chain:
- **Icons are cheap**, so nobody wants to hold overpriced "normal" cards anymore. Why use a 1.7 million midfielder when 500k buys you an icon of similar value?
- **TOTS have crashed**: a tradable TOTS pack flooded the market. Bruno Fernandes went from 1.3 million to around 600k in a day, and many Team of the Season cards ended up at 12k.
- **EVOs are being dumped**: people who had evolved a Vieira (it was 6 million weeks ago) now wipe the EVO, sell it and buy the card back for less.

## The burned Path to Glory cards

Anyone who invested in live cards ahead of the World Cup got burned: Florian Wirtz's live card went from 2 million to 1.2-1.3, Kvaratskhelia from around 1.5 million to 900k. If you hold these, you are losing coins, that is normal.

But it is not all to throw away: PTG cards **no longer come out of packs**, so the supply is not growing. There is still room to invest, as long as you pick well. The key is the **upcoming matches**: look for live cards not yet upgraded and with a favourable schedule (an Araujo with Uruguay vs Saudi Arabia, the Portuguese like Ruben Dias). If the nation wins, the +1 comes and the card rises.

## What to do now on the market

Pro rule: **when everything crashes, it is the best time to make coins.** People panic, stop trading, and deals appear everywhere.
- **Bids and snipes**: this is where you make the difference. A freshly packed Bruno Fernandes TOTS ends up on rock-bottom bids; a Harry Kane TOTS down from 700k to 380k can be won on bid around 320k and resold straight away at 380-390k.
- **Be careful with TOTS**: they are still dropping because of the tradable supply, do not fill your squad thinking they are an investment.
- **Cards leaving packs today**: the Star Performers (Messi, Mbappé, Haaland, Balagán and others) leave the packs. They become rare and people who want to evolve them go looking, so they can rise over the next few days.

## The EVOs not to miss

The best part of this phase are the evolutions:
- **Cameroon King** (Eto'o reference): 91 striker, up to 95 shooting and icon chemistry, but it costs 125k.
- **Built for Glory**: free EVO, +2 overall (max 90) with nice dribbling and passing boosts, great for chaining.
- **Attacking Artistry** (training camp): +4 to pace, shooting, passing and dribbling up to 95, plus Incisive Pass+. It has a wait time of a couple of days.
- **Gold Standard EVO**: it is **back** in the token store (500 tokens). Max 92, you put defenders in and take them to crazy numbers (93 pace, 95 defending, 94 physical). If you live for EVOs, this is gold.

## Africa objective: the JJ Okocha

Among the objectives, the African one stands out, giving the **JJ Okocha** and great rewards (a 95 manager item, tokens, strong EVOs like "Do it like Yaya"). It needs a specific squad (Mané, Drogba, an Ivorian midfielder, an Egyptian right winger and a South African left winger) and six or seven games are enough, many completable even on low difficulty. Only one task (a bicycle kick and three goals per match) has to be done on Legendary: do it against the weakest possible team and you will close it.

## Weak SBCs, but the menu grind is elite

On the SBC side there is little of interest this week: the 534k Figo is not worth it, better to put your fodder into the daily **icon picks** or 92+ player picks. The **menu grind** instead is excellent: gold commons into the 77x5, then rares into the upgrade packs (84x2, 83+, 82+), and you end up with material to craft almost anything. There is also a repeatable TOTS upgrade at 22k that, with fodder this cheap, is almost a fun gamble.

## Recap

> **✓ DO**
> — Use the crash: bids and snipes on devalued TOTS to make coins
> — Invest in PTG cards with the right schedule (not yet upgraded)
> — Take the EVOs: Built for Glory (free) and the return of Gold Standard
> — Do the Africa objective for the JJ Okocha and the reward EVOs
>
> **✕ AVOID**
> — Filling your squad with TOTS thinking they are an investment (still dropping)
> — Panic selling on the Path to Glory cards
> — Expensive SBCs like Figo: fodder pays off more in icon/player picks

The market is in chaos, but chaos is the moment for those who can read prices. Buy, use, resell when you are done, and keep coins ready for the next deals.`,
    },
  },
  {
    slug: "a-scuola-di-coaching-3",
    title: "A scuola di coaching #3: leggere la partita e l'avversario (Weekend League)",
    description:
      "Episodio 3 della Scuola Denuzzo: come leggere la partita e l'avversario in Weekend League su EA FC. Fuorigioco al kickoff, attaccare il fondo, gestire le partite scriptate e rimontare. Con video e minuti cliccabili.",
    category: "Scuola Denuzzo",
    date: "2026-06-18",
    dateLabel: "18 Giugno 2026",
    readingTime: "8 min",
    badge: "EPISODIO 3",
    youtubeId: "Bzcj1k6EF5Y",
    heroImage: "/img/articles/a-scuola-di-coaching-3-hero.jpg",
    heroAlt:
      "A scuola di coaching #3 con Fabio Denuzzo: lavagna tattica EA FC, leggere la partita e l'avversario",
    excerpt:
      "Il match IQ da ex pro: leggi l'avversario, usa il fuorigioco al kickoff, attacca il fondo per aprire la difesa e cerca il gol più sicuro nelle partite scriptate. Video sincronizzato coi minuti.",
    body: `Benvenuto nel **terzo episodio della Scuola Denuzzo**. Stavolta non è solo lavagna: ti porto dentro la mia testa durante una partita di **Weekend League**. Il vero coaching non è solo la tecnica, è la **lettura**: capire chi hai davanti e decidere come batterlo ([4:06](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=246s)). In quella partita sono partito male e l'ho vinta 4-3 al 90°, leggendo l'avversario. Qui sopra trovi il video completo: i minuti nel testo sono cliccabili e ti portano al punto esatto.

## 1. Leggi l'avversario prima del fischio

Appena entri, guarda la [rosa avversaria](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=255s): difesa e attacco. Una difesa con buoni centrali regge bene; un attacco non clamoroso ti dice dove puoi rischiare meno. Sembra un'analisi banale, ma ti orienta su come impostare la partita.

![Lavagna coaching EA FC, lettura: analizza la rosa, attacca il fondo, scaletta fondo-centrocampista-driven, cerca il gol piu sicuro](/img/articles/a-scuola-di-coaching-3-1.jpg)

## 2. Il fuorigioco al calcio d'inizio

Al [kickoff](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=273s), tuo o suo, alza la difesa e spamma il **fuorigioco**: tiene la squadra compatta e impedisce all'avversario di arrivare in area subito dopo il fischio, che è il momento più pericoloso. È il modo più semplice per non farti schiacciare. Non esagerare però ([11:43](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=703s)): usalo al kickoff e nei momenti giusti, non per tutta la partita.

![Lavagna coaching EA FC, difesa: fuorigioco al kickoff, temporeggia e raddoppia, non cercare il contatto fisico, switcha bene](/img/articles/a-scuola-di-coaching-3-2.jpg)

## 3. Capisci come switcha l'avversario

Osserva come [cambia giocatore in difesa](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=344s). Se non switcha i difensori e si limita a prendere i mediani, a volte trascinandosi dietro i giocatori, ha un punto debole preciso: quando [arrivi sul fondo e la sua squadra si schiaccia](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=391s), fa fatica a difendere. Quel giocatore lo punisci proprio lì.

## 4. Attacca il fondo per aprire la difesa

Contro chi non switcha, e contro una CPU difensiva forte, l'unico modo è [arrivare sul fondo](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=420s): così costringi la difesa ad aprirsi e crei l'occasione. La **scaletta** che funziona ([13:33](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=813s)): arriva sul fondo, scarica al centrocampista, poi **driven** per entrare in area più veloce e ridurre l'aiuto della CPU avversaria.

## 5. Partita "scriptata": cerca il gol più sicuro

Quando senti che la partita è [scriptata](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=676s) (la CPU avversaria intercetta tutto), cambia obiettivo: non il tiro spettacolare, ma il **gol più sicuro**. Niente conclusioni col piede debole o con una finalizzatrice scarsa, perché in quelle partite il portiere fa il miracolo o prendi il palo. La lucidità da ex pro è scegliere la giocata ad alta percentuale, non quella bella.

## 6. Difendi sotto pressione senza regalare nulla

Quando l'avversario ha una [CPU difensiva forte](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=857s) e tu sei inferiore fisicamente:

- **Temporeggia e raddoppia**: hai tempo, non buttarti.
- **Non cercare il contatto fisico** se sei più debole: ti distrugge in due secondi. Punta l'esterno e gioca sullo spazio.
- **Switcha bene** ([16:50](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=1010s)): un solo switch sbagliato e prendi gol. Prendi il giocatore giusto, non il difensore a caso.

## 7. Rimontare: alza la profondità e pressa mirato

Se devi rimontare, [aumenta la profondità](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=948s) per allungare la squadra avversaria, e pressa in modo mirato il portatore senza scoprirti. Spesso è da lì che arriva il gol del pareggio o del sorpasso.

## Riepilogo

> **✓ DA FARE**
> — Leggi la rosa e come switcha l'avversario, prima e durante
> — Fuorigioco al kickoff per restare compatto
> — Attacca il fondo (scaletta: fondo, centrocampista, driven) per aprire la difesa
> — In partita scriptata cerca il gol più sicuro
> — Temporeggia, raddoppia, switcha pulito; alza la profondità per rimontare
>
> **✕ DA EVITARE**
> — Cercare il contatto fisico quando sei inferiore
> — Tirare col piede debole nelle partite scriptate
> — Switchare a caso (un errore = gol)
> — Spammare il fuorigioco per tutta la partita

## Prossimo episodio

La lettura della partita è quello che divide chi si ferma e chi sale: non servono solo i piedi, serve la testa. Continua a seguire la **Scuola Denuzzo**, nei prossimi episodi mettiamo in pratica questi concetti partita dopo partita.`,
    en: {
      title: "Coaching School #3: How to Read the Game in EA FC (Weekend League)",
      description:
        "Episode 3 of Denuzzo School: how to read the game and your opponent in EA FC Weekend League. Offside trap at kickoff, attacking the byline, handling scripted games and comebacks. With video and clickable timestamps.",
      excerpt:
        "Pro-level match IQ: read your opponent, use the offside trap at kickoff, attack the byline to open the defence, and go for the safest goal in scripted games. Video synced to the timestamps.",
      category: "Denuzzo School",
      dateLabel: "June 18, 2026",
      heroAlt:
        "Coaching School #3 with Fabio Denuzzo: EA FC tactics whiteboard, reading the game and the opponent",
      body: `Welcome to the **third episode of Denuzzo School**. This time it is not just the whiteboard: I take you inside my head during a **Weekend League** game. Real coaching is not only the technique, it is the **reading**: understanding who you are facing and deciding how to beat them ([4:06](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=246s)). In that match I started badly and won it 4-3 at the 90th minute, by reading my opponent. The full video is above: the timestamps in the text are clickable and jump to the exact moment.

## 1. Read your opponent before kickoff

As soon as you go in, look at the [opponent's squad](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=255s): defence and attack. A defence with good centre-backs holds up well; an attack that is not scary tells you where you can take fewer risks. It seems a trivial analysis, but it guides how you set up the game.

![EA FC coaching whiteboard, reading: analyse the squad, attack the byline, the play fondo-midfielder-driven, go for the safest goal](/img/articles/a-scuola-di-coaching-3-1.jpg)

## 2. The offside trap at kickoff

At [kickoff](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=273s), yours or theirs, push your line up and spam the **offside trap**: it keeps the team compact and stops the opponent from reaching your box right after the whistle, which is the most dangerous moment. It is the simplest way to avoid getting pinned back. Do not overdo it though ([11:43](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=703s)): use it at kickoff and at the right moments, not for the whole game.

![EA FC coaching whiteboard, defending: offside trap at kickoff, contain and double up, do not seek physical contact, switch well](/img/articles/a-scuola-di-coaching-3-2.jpg)

## 3. Read how your opponent switches

Watch how they [change player on defence](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=344s). If they do not switch the defenders and just grab the midfielders, sometimes dragging players out of shape, they have a clear weakness: when you [get to the byline and their team gets pinned back](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=391s), they struggle to defend. That is exactly where you punish that kind of player.

## 4. Attack the byline to open the defence

Against someone who does not switch, and against a strong defensive CPU, the only way is to [get to the byline](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=420s): you force the defence to open up and you create the chance. The **play** that works ([13:33](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=813s)): get to the byline, lay it off to the midfielder, then a **driven pass** to get into the box faster and cut down the opponent's CPU help.

## 5. A "scripted" game: go for the safest goal

When you feel the game is [scripted](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=676s) (the opponent's CPU intercepts everything), change your goal: not the spectacular shot, but the **safest goal**. No finishes with the weak foot or a poor finisher, because in those games the keeper makes the save or you hit the post. The pro-level composure is choosing the high-percentage play, not the pretty one.

## 6. Defend under pressure without giving anything away

When the opponent has a [strong defensive CPU](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=857s) and you are physically weaker:

- **Contain and double up**: you have time, do not lunge.
- **Do not seek physical contact** if you are weaker: it destroys you in two seconds. Target the wing and play on the space.
- **Switch well** ([16:50](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=1010s)): a single wrong switch and you concede. Pick the right player, not a random defender.

## 7. Comebacks: push the depth and press with purpose

If you need to come back, [increase the depth](https://www.youtube.com/watch?v=Bzcj1k6EF5Y&t=948s) to stretch the opposing team, and press the ball carrier with purpose without overcommitting. That is often where the equaliser or the winner comes from.

## Recap

> **✓ DO**
> — Read the squad and how the opponent switches, before and during
> — Offside trap at kickoff to stay compact
> — Attack the byline (the play: byline, midfielder, driven) to open the defence
> — In a scripted game go for the safest goal
> — Contain, double up, switch cleanly; push the depth to come back
>
> **✕ AVOID**
> — Seeking physical contact when you are weaker
> — Shooting with the weak foot in scripted games
> — Switching randomly (one mistake = a goal)
> — Spamming the offside trap for the whole game

## Next episode

Reading the game is what separates those who stall from those who climb: it is not just the feet, it is the head. Keep following **Denuzzo School**, in the next episodes we put these concepts into practice game after game.`,
    },
  },
  {
    slug: "a-scuola-di-coaching-2",
    title: "A scuola di coaching #2: come migliorare a EA FC (la sessione con Luca)",
    description:
      "Episodio 2 di A scuola di coaching: le impostazioni giuste, la squadra e i concetti di difesa e attacco di EA FC spiegati a Luca, dalla Divisione 7 verso l'Elite. Con video e minuti cliccabili.",
    category: "Scuola Denuzzo",
    date: "2026-06-18",
    dateLabel: "18 Giugno 2026",
    readingTime: "8 min",
    badge: "EPISODIO 2",
    youtubeId: "PGyTRYyDj9Y",
    heroImage: "/img/articles/a-scuola-di-coaching-2-hero.jpg",
    heroAlt:
      "A scuola di coaching #2 con Fabio Denuzzo: lavagna tattica EA FC, dalla Divisione 7 all'Elite",
    excerpt:
      "Coaching EA FC con Luca: impostazioni, tattiche, difesa (spamma X, switcha, fai togliere palla alla CPU) e attacco (fraseggio L1+X, movimenti di corpo). Video sincronizzato coi minuti.",
    body: `Benvenuto nel **secondo episodio della Scuola Denuzzo**. Torna *A scuola di coaching*, la serie in cui prendo un giocatore reale e provo a portarlo dalle divisioni basse fino all'Elite. Questa volta tocca a **Luca**, che riparte dalla [Divisione 7](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=183s). Qui sopra trovi il video completo: i minuti nel testo sono cliccabili e ti portano al punto esatto della spiegazione.

## Le impostazioni di gioco

Prima ancora di scendere in campo, le [impostazioni](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=229s) fanno una differenza enorme.

- **Tiro semi-assistito / di precisione** ([4:05](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=245s)): quest'anno che non c'è il timed finishing, il tiro di precisione ti dà più potenza e più controllo sulla mira.
- **Difesa avanzata** ([4:12](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=252s)): è la scelta giusta. Con la difesa avanzata la **X** serve a fare le spallate e a vincere i contrasti spalla a spalla; con la tattica avresti solo il cerchio dosato. Quest'anno la X è molto più importante.
- **Cambio automatico solo sulle palle alte** ([5:10](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=310s)): lascia che la CPU ti aiuti a switchare solo sui palloni alti, e tieni la **sensibilità cambio levetta intorno a 4**. Per il "prossimo giocatore" non per forza quello più vicino alla palla: spesso quello più lontano ti fa coprire meglio.
- **Aggancia giocatore (player lock)** ([6:03](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=363s)): attivalo, serve.
- **Visuale** ([6:16](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=376s)): consiglio la **tribuna stampa**. Vedi il campo più da vicino e leggi meglio le distanze, fondamentale quest'anno che i contrasti sono difficili. La COP è più da pro player ma ti fa sbagliare più tackle.

## La squadra e le tattiche

[Le tattiche](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=447s) con cui mi trovo meglio:

- **Mentalità equilibrata** (non difesa alta): la cosa più sicura.
- **Modulo 4-4-1-1 avanzato** oppure **4-2-3-1 largo**.
- **Terzini in difensivo e stretti** ([7:46](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=466s)): aiutano tantissimo la fase difensiva, che quest'anno è più dura.
- **Centrocampo: uno di contenimento, uno box-to-box.**
- **Davanti: un'ala e un attaccante interno**, più l'avanzato. L'attaccante interno con i tagli dentro al campo è oro.

> 💡 Scegli i giocatori per i **PlayStyle** e per come si muovono, non solo per le statistiche. Un terzino forte in fase difensiva (Intercetto, Tiki-Taka) ti salva più partite di uno veloce.

## Fase difensiva: fai togliere palla alla CPU

![Lavagna coaching EA FC, fase difensiva: spamma la X, switcha il terzino, temporeggia, L2 piu R1](/img/articles/a-scuola-di-coaching-2-1.jpg)

Qui Luca perdeva più palloni. I concetti chiave:

- **Spamma la X spalla a spalla** ([11:21](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=681s)): quando sei affiancato all'avversario sulla fascia, schiaccia la X in continuazione. Anche se ogni tanto va male non succede nulla, e il più delle volte vinci il rimpallo.
- **Non spostare i difensori a mano** ([11:57](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=717s)): se trascini il centrale fuori posizione, prendi gol. Lascia la linea dov'è e semmai **switcha il terzino**.
- **Switcha il terzino sugli inserimenti in profondità** ([14:36](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=876s)): quando l'avversario lancia l'esterno alle spalle del terzino, la CPU non copre bene. Seleziona tu il terzino e segui l'inserimento, manualmente.
- **Temporeggia con la distanza giusta** ([14:08](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=848s)): né troppo vicino né troppo lontano. Troppo lontano e lo lasci giocare, troppo vicino e ti salta.
- **Fai togliere palla alla CPU** ([23:29](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1409s)): è il concetto più importante. Mandi un giocatore addosso al portatore (**switch + R1**) e con **L2** marchi la linea di passaggio dove pensi vada la palla. Quando arriva il raddoppio, la CPU intercetta da sola. Più switchi veloce, più crei una "gabbia" e l'avversario non capisce più come uscire.
- **Esci coi centrali a intuire il passaggio** ([24:51](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1491s)): sugli inserimenti da dietro, marca tu manualmente il giocatore lanciato e lascia che la CPU vada sul portatore.

> ⚠️ Per ora **il contrasto a vuoto è il nemico**: molti fanno il tackle e vanno fuori tempo. Aspetta, spamma X spalla a spalla, e fai sbagliare l'avversario.

## Fase offensiva: fraseggia e usa i movimenti di corpo

![Lavagna coaching EA FC, fase offensiva: fraseggio L1 piu X, movimenti di corpo, proteggi palla, non verticalizzare a caso](/img/articles/a-scuola-di-coaching-2-2.jpg)

- **Fraseggio L1 + X, esterno-interno** ([15:44](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=944s)): EA FC quest'anno è fraseggio. Fai girare palla, anche all'indietro, per **fuggire dalla pressione**. L'errore di Luca era cercare lo stretto in zone già marcate ([17:09](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1029s)): lì perdi palla.
- **Movimenti di corpo, la trottola** ([20:27](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1227s)): solo con l'**analogico sinistro**, senza tasti. Ti giri su te stesso tenendo sempre il **corpo tra palla e avversario**. Se tieni la palla davanti te la tolgono; se proteggi col corpo e fai i micromovimenti, non te la prendono.
- **Proteggi palla prima di concludere** ([21:06](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1266s)): quando arrivi alla punta, proteggi col corpo, fai andare fuori tempo il difensore, poi ti giri e concludi.
- **Non verticalizzare a caso** ([17:44](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1064s)): Luca cerca subito il driven verso la punta, anche quando è marcata. Se il giocatore non ha il PlayStyle adatto e ci sono i mediani davanti, quel pallone non passa. **Prima crea il movimento** (uno-due L1+X) per far uscire i mediani, poi arriva il filtrante.
- **R1 per i giocatori lenti** ([21:56](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1316s)): con gente come Lukman, invece di correre usa il **tocco tecnico R1**: la palla resta incollata e fai lo zigzag.

## Gli errori di Luca da correggere

[Riepilogo della prima partita](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1048s):

> **✓ DA FARE**
> — Spamma la X spalla a spalla e switcha bene i terzini
> — Fai togliere palla alla CPU (switch + R1, L2 sulla linea di passaggio)
> — Fraseggia L1+X per uscire dalla pressione, poi verticalizza
> — Usa i movimenti di corpo e proteggi palla col corpo
>
> **✕ DA EVITARE**
> — Spostare i difensori centrali a mano (gol assicurato)
> — Verticalizzare col driven a caso verso la punta marcata
> — Cercare i passaggi nello stretto in zone già coperte
> — Temporeggiare troppo lontano dall'avversario

## Prossimo episodio

Questo è il punto di partenza di Luca: dalla Divisione 7 verso l'Elite. Nei prossimi episodi lavoriamo sugli inserimenti difensivi e sulla costruzione, e vediamo se i concetti diventano automatici in partita. Continua a seguire la **Scuola Denuzzo**.`,
    en: {
      title: "Coaching School #2: How to Get Better at EA FC (Luca's Session)",
      description:
        "Episode 2 of the coaching series: the right settings, squad building and the defending and attacking concepts of EA FC, from Division 7 toward Elite. With video and clickable timestamps.",
      excerpt:
        "EA FC coaching with Luca: settings, tactics, defending (spam X, switch, let the CPU win the ball) and attacking (L1+X passing, body feints). Video synced to the timestamps.",
      category: "Denuzzo School",
      dateLabel: "June 18, 2026",
      heroAlt:
        "Coaching School #2 with Fabio Denuzzo: EA FC tactics whiteboard, from Division 7 to Elite",
      body: `Welcome to the **second episode of Denuzzo School**. *Coaching School* is back, the series where I take a real player and try to take them from the lower divisions up to Elite. This time it is **Luca**, starting again from [Division 7](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=183s). The full video is above: the timestamps in the text are clickable and jump to the exact moment.

## Game settings

Before you even step on the pitch, the [settings](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=229s) make a huge difference.

- **Precision / semi-assisted shooting** ([4:05](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=245s)): with no timed finishing this year, precision shooting gives you more power and more control over your aim.
- **Advanced defending** ([4:12](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=252s)): the right pick. With advanced defending the **X** button does the shoulder challenges and wins the side-by-side duels; tactical only gives you the metered circle. The X matters much more this year.
- **Auto switch only on high balls** ([5:10](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=310s)): let the CPU help you switch only on lofted balls, and keep the **switch-stick sensitivity around 4**. For "next player", not necessarily the one closest to the ball: the farther one often gives better cover.
- **Player lock** ([6:03](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=363s)): turn it on, you need it.
- **Camera** ([6:16](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=376s)): I recommend **Tele Broadcast**. You see the pitch closer and read distances better, key this year when tackles are hard. The Co-op camera is more of a pro-player choice but makes you miss more tackles.

## The squad and tactics

[The tactics](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=447s) I get on best with:

- **Balanced mentality** (not a high line): the safest option.
- **4-4-1-1 attacking** or **4-2-3-1 wide**.
- **Full-backs on defend and narrow** ([7:46](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=466s)): they help the defensive phase a lot, which is harder this year.
- **Midfield: one holding, one box-to-box.**
- **Up front: a winger and an inside forward**, plus the advanced striker. The inside forward cutting inside is gold.

> 💡 Pick players for their **PlayStyles** and movement, not just the stats. A full-back who is strong defensively (Interceptor, Tiki-Taka) saves more games than a fast one.

## Defending: let the CPU win the ball

![EA FC coaching whiteboard, defending: spam X, switch the full-back, contain, L2 plus R1](/img/articles/a-scuola-di-coaching-2-1.jpg)

This is where Luca lost most balls. The key concepts:

- **Spam X side by side** ([11:21](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=681s)): when you are alongside the opponent on the wing, hammer X. Even if it sometimes goes wrong nothing happens, and most of the time you win the loose ball.
- **Do not drag your defenders by hand** ([11:57](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=717s)): if you pull the centre-back out of position, you concede. Leave the line where it is and **switch the full-back** instead.
- **Switch the full-back on through runs** ([14:36](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=876s)): when the opponent plays the winger in behind the full-back, the CPU does not cover well. Select the full-back yourself and track the run, manually.
- **Contain at the right distance** ([14:08](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=848s)): not too close, not too far. Too far and you let them play, too close and they beat you.
- **Let the CPU win the ball** ([23:29](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1409s)): the most important concept. Send a player at the carrier (**switch + R1**) and with **L2** mark the passing lane where you think the ball is going. When the double-team arrives, the CPU intercepts on its own. The faster you switch, the more you build a "cage" and the opponent stops understanding how to get out.
- **Step out with the centre-backs to read the pass** ([24:51](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1491s)): on runs from deep, mark the runner manually and let the CPU go to the carrier.

> ⚠️ For now the **mistimed tackle is the enemy**: many people lunge and get caught out. Wait, spam X side by side, and make the opponent make the mistake.

## Attacking: pass it around and use body feints

![EA FC coaching whiteboard, attacking: L1 plus X passing, body feints, shield the ball, do not force it forward](/img/articles/a-scuola-di-coaching-2-2.jpg)

- **L1 + X passing, winger to inside forward** ([15:44](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=944s)): EA FC this year is about passing. Move the ball, even backwards, to **escape the pressure**. Luca's mistake was forcing tight passes into already-marked zones ([17:09](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1029s)): that is where you lose it.
- **Body feints, the spin** ([20:27](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1227s)): just the **left stick**, no buttons. You spin on yourself keeping the **body between ball and opponent**. Keep the ball in front and they take it; shield with your body and do the micro-movements and they cannot.
- **Shield before you finish** ([21:06](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1266s)): when you reach the striker, shield with your body, make the defender mistime, then turn and finish.
- **Do not force it forward** ([17:44](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1064s)): Luca goes straight for the driven pass to the striker, even when marked. If the player lacks the right PlayStyle and the holding midfielders are there, that ball never gets through. **Create the movement first** (an L1+X one-two) to pull the midfielders out, then the through ball is on.
- **R1 for slow players** ([21:56](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1316s)): with players like Lukman, instead of sprinting use the **R1 technical dribble**: the ball stays glued and you can zigzag.

## Luca's mistakes to fix

[First-game recap](https://www.youtube.com/watch?v=PGyTRYyDj9Y&t=1048s):

> **✓ DO**
> — Spam X side by side and switch your full-backs well
> — Let the CPU win the ball (switch + R1, L2 on the passing lane)
> — Pass with L1+X to escape pressure, then go forward
> — Use body feints and shield the ball
>
> **✕ AVOID**
> — Dragging your centre-backs by hand (a goal waiting to happen)
> — Forcing the driven pass at a marked striker
> — Looking for tight passes in covered zones
> — Containing too far from the opponent

## Next episode

This is Luca's starting point: from Division 7 toward Elite. In the next episodes we work on defensive tracking and build-up, and we see whether these concepts become automatic in-game. Keep following **Denuzzo School**.`,
    },
  },
  {
    slug: "come-giocare-ea-fc-guida",
    title: "Come giocare a EA FC: la guida del coach (difesa e attacco)",
    description:
      "La guida completa di Fabio Denuzzo per giocare a EA FC: difesa (distanze, aggressione, switching), attacco (inserimenti, filtrante di prima) e gli errori da evitare.",
    category: "Scuola Denuzzo",
    date: "2026-06-18",
    dateLabel: "18 Giugno 2026",
    readingTime: "9 min",
    badge: "EPISODIO 1",
    heroImage: "/img/articles/come-giocare-ea-fc-guida-hero.jpg",
    heroAlt:
      "Guida EA FC del coach Fabio Denuzzo: lavagna tattica con difesa e attacco, stile esports",
    excerpt:
      "La guida completa per giocare davvero a EA FC: difesa (distanze, aggressione, switching), attacco (inserimenti, filtrante di prima) ed errori da evitare.",
    body: `Benvenuto nel **primo episodio della Scuola Denuzzo**. La differenza tra chi resta in Divisione 10 e chi sale di livello non sono i trucchi: sono i **fondamentali**. In anni di competizioni, due Mondiali e maglie come Juventus e Milan, ho capito cosa conta davvero a EA FC. Questa è la guida completa: come difendere, come attaccare e gli errori che ti rovinano le partite. Prima la teoria, poi la pratica.

## Difendere: le distanze

Il concetto più importante della difesa sono le **distanze**: lo spazio tra il portatore di palla avversario e il tuo giocatore più vicino.

- Se sei **da solo** vicino all'avversario, **non andargli addosso**: gli basta un cambio gioco e ti salta. In quel caso **marca le linee di passaggio**, non il pallone.
- Marca soprattutto i **mediani** con il tuo attaccante, non i difensori centrali: il primo passaggio dell'avversario va quasi sempre al mediano o al terzino. Se chiudi il mediano, lo costringi sul terzino, dove difendere è più facile.

![Schema di difesa in stile EA FC: distanze e copertura delle linee di passaggio](/img/articles/come-giocare-ea-fc-guida-1.jpg)

## Aggressione e switching

Quando l'avversario è **ingabbiato** (poche o zero opzioni di passaggio), si **aggredisce**. Aggredire non vuol dire temporeggiare: significa **correre addosso (R2) e fare il contrasto**. Regola d'oro: **aggredisci con il giocatore dietro la linea della palla** (di solito esterni o attaccante) e lascia il difensore centrale alla CPU. Se aggredisci col centrale e sbagli, apri un buco enorme.

Per coprire le linee devi saper **switchare**:
- **Analogico destro** = sposti la selezione sul giocatore che vuoi, per coprire le linee. È ciò che divide un Divisione 10 da un pro.
- **L1** = ti dà il giocatore più vicino al pallone. Usalo per **aggredire** quando sei già vicino, non per scegliere chi marca.
- Punto di riferimento: il giocatore col **triangolino rosso** in testa.

> 💡 **La regola pratica:** copri con l'analogico destro; quando si crea la "gabbietta" attorno all'avversario, schiaccia L1 e corri a fare il contrasto.

## Temporeggiare senza regalare campo

Errore classico: temporeggiare correndo all'indietro. **No.** Temporeggiare è **L2+R2 restando in posizione**, come un muro: l'avversario ti viene addosso e gli rubi palla o intercetti il passaggio. Se cammini all'indietro, regali campo e la squadra si schiaccia.

La sequenza giusta: **prima corri** a metterti sulla linea del passaggio, **poi** temporeggi. Temporeggiare fuori dalla linea di passaggio non serve a niente.

> ⚠️ **Contrasto sì, X con misura:** il contrasto (corri addosso) è per aggredire. La **X** (difesa avanzata) usala solo spalla a spalla o sulla fascia, su un avversario in corsa. Sbagliare X o contrasto = buco difensivo.

## Attaccare: fai correre la palla, non te

L'errore numero uno in attacco: prendere palla e correre. **Non si corre col pallone.** Devi far correre i giocatori **senza** palla:

- **L1** manda in profondità il giocatore davanti.
- **L1 + X** è l'uno-due (dai e vai).
- Inserisci un giocatore, aspetta che arrivi in zona offensiva, poi inseriscine un altro: così porti **più uomini in area**.

## Proteggi il pallone

La protezione palla quest'anno è decisiva: **analogico sinistro** sempre in protezione, con il **corpo tra palla e avversario**. Se tieni il corpo "di fronte", te la rubano in due secondi. Non serve l'L2: solo analogico sinistro, il corpo sempre tra l'avversario e la palla.

## Verticalizza e fai sbagliare la difesa

Non giocare in **orizzontale** (la CPU avversaria ti pressa da sola). **Verticalizza**: l'obiettivo è far **switchare i difensori avversari**, perché quando escono dalla posizione si aprono i buchi. I **movimenti di corpo** (solo analogico sinistro) mandano in panico l'avversario.

## Le giocate da pro: filtrante di prima e player lock

- **Filtrante di prima** (la giocata forte dell'anno): L1 per mandare in profondità, poi **triangolo** (passaggio incisivo) **di prima** sul giocatore lanciato. Devastante in contropiede.
- **Player lock**: attivalo nelle impostazioni ("aggancia giocatori"). Premi **entrambi gli analogici**, mandi in profondità il giocatore che vuoi e poi servi il triangolo. Ottimo nei contropiedi.

> 💡 **PlayStyle più delle statistiche:** senza i PlayStyle giusti (**Tiki-Taka** e **Incisivo/Trivela**) anche 99 di passaggio non ti fa fare il filtrante di prima. Cerca giocatori con quei PlayStyle: valgono più di tanti punti statistica.

## I 3 errori che ti costano le partite

1. **Correre col pallone:** in corsa la palla si stacca dai piedi e ti aggrediscono. Cammina o usa **R1** (tocco tecnico), così resta incollata.
2. **Triangolo a caso:** il triangolo è un filtrante in profondità, non un passaggio normale. Se lo usi per un passaggio semplice lo sbagli e prendi il contropiede. Usalo **solo dopo** aver mandato in profondità con L1.
3. **Tiro assistito:** il gioco è già "scriptato"; col tiro assistito la CPU sceglie angolo e potenza e ti penalizza. Passa a **semi-assistito**: più potenza, e l'angolo lo decidi tu.

## Riepilogo

> **✓ DA FARE**
> — In difesa: marca i mediani con l'attaccante e copri le linee con l'analogico destro
> — Aggredisci (corsa + contrasto) col giocatore dietro la linea palla quando l'avversario è ingabbiato
> — Temporeggia restando in posizione, dopo esserti messo sulla linea del passaggio
> — In attacco: non correre col pallone, fai inserire i giocatori (L1 / L1+X), proteggi palla con l'analogico sinistro
> — Verticalizza e usa il filtrante di prima con i PlayStyle giusti (Tiki-Taka + Incisivo)
>
> **✕ DA EVITARE**
> — Andare addosso al portatore quando sei da solo (ti salta)
> — Aggredire col difensore centrale (apri buchi)
> — Temporeggiare correndo all'indietro (regali campo)
> — Correre col pallone, usare il triangolo a caso, tenere il tiro assistito`,
    en: {
      title: "How to Play EA FC: the Coach's Guide (Defending & Attacking)",
      description:
        "Fabio Denuzzo's complete guide to playing EA FC: defending (distances, pressing, switching), attacking (runs, first-time through balls) and the mistakes to avoid.",
      excerpt:
        "The complete guide to actually playing EA FC: defending (distances, pressing, switching), attacking (runs, first-time through balls) and mistakes to avoid.",
      category: "Denuzzo School",
      dateLabel: "18 June 2026",
      heroAlt:
        "Coach Fabio Denuzzo's EA FC guide: a tactical board with defending and attacking, esports style",
      body: `Welcome to the **first episode of the Denuzzo School**. What separates someone stuck in Division 10 from someone who climbs isn't tricks: it's the **fundamentals**. Across years of competition, two World Cups and shirts like Juventus and Milan, I learned what really matters in EA FC. This is the complete guide: how to defend, how to attack and the mistakes that ruin your games. Theory first, then practice.

## Defending: distances

The most important defensive concept is **distances**: the space between the opponent's ball carrier and your nearest player.

- If you're **alone** near the opponent, **don't rush in**: one switch of play and he beats you. Instead, **mark the passing lanes**, not the ball.
- Above all, mark the **central midfielders** with your striker, not the centre-backs: the opponent's first pass almost always goes to the midfielder or full-back. Shut the midfielder and you force him onto the full-back, where defending is easier.

![EA FC defending diagram: distances and covering the passing lanes](/img/articles/come-giocare-ea-fc-guida-1.jpg)

## Pressing and switching

When the opponent is **boxed in** (few or no passing options), you **press**. Pressing isn't containing: it means **running at him (R2) and tackling**. Golden rule: **press with the player behind the line of the ball** (usually wingers or the striker) and leave the centre-back to the CPU. Press with your centre-back and miss, and you open a huge hole.

To cover the lanes you must **switch** well:
- **Right stick** = move your selection to the player you want, to cover the lanes. This is what separates a Division 10 from a pro.
- **L1** = gives you the player nearest the ball. Use it to **press** when you're already close, not to choose who marks.
- Reference point: the player with the **red triangle** above his head.

> 💡 **The practical rule:** cover with the right stick; when the "little cage" forms around the opponent, press L1 and run in to tackle.

## Containing without giving up space

Classic mistake: containing while backpedaling. **No.** Containing is **L2+R2 while holding your position**, like a wall: the opponent comes at you and you win the ball or intercept the pass. Backpedal and you give up space and your team gets pinned back.

The right sequence: **run first** to get onto the passing lane, **then** contain. Containing off the passing lane is useless.

> ⚠️ **Tackle yes, X sparingly:** the tackle (run in) is for pressing. Use **X** (advanced defending) only shoulder to shoulder or out wide, on a player who's sprinting. Mistime the X or the tackle and you open a hole.

## Attacking: make the ball run, not you

The number-one attacking mistake: grabbing the ball and running. **You don't run with the ball.** Make your players run **without** it:

- **L1** sends the player ahead of you in behind.
- **L1 + X** is the one-two (give and go).
- Trigger one run, wait for him to reach the attacking zone, then trigger another: that's how you get **more men in the box**.

## Shield the ball

Shielding matters this year: **left stick** always in protection, with your **body between the ball and the opponent**. Hold your body "facing" him and you lose it in two seconds. You don't need L2: just the left stick, body always between opponent and ball.

## Go vertical and make the defense slip

Don't play **sideways** (the CPU presses you on its own). **Go vertical**: the goal is to make the **opponent's defenders switch**, because when they leave their spot the gaps open. **Body feints** (left stick only) send the opponent into a panic.

## The pro plays: first-time through ball and player lock

- **First-time through ball** (the strong play of the year): L1 to send a man in behind, then a **first-time triangle** (incisive pass) to the runner. Devastating on the counter.
- **Player lock**: turn it on in settings ("lock to player"). Press **both sticks**, send the player you want in behind, then feed the triangle. Great on counters.

> 💡 **PlayStyles over stats:** without the right PlayStyles (**Tiki Taka** and **Incisive/Trivela**) even 99 passing won't pull off the first-time through ball. Look for players with those PlayStyles: they're worth more than plenty of stat points.

## The 3 mistakes that cost you games

1. **Running with the ball:** at a sprint the ball comes off your feet and you get pressed. Walk or use **R1** (knock-on), so it stays glued.
2. **Random triangle:** the triangle is a through ball in behind, not a normal pass. Use it for a simple pass and you'll misfire and get countered. Use it **only after** sending a man in behind with L1.
3. **Assisted shooting:** the game is already "scripted"; with assisted shooting the CPU picks the angle and power and works against you. Switch to **semi-assisted**: more power, and you choose the angle.

## Summary

> **✓ DO**
> — Defending: mark the midfielders with your striker and cover the lanes with the right stick
> — Press (run + tackle) with the player behind the line of the ball when the opponent is boxed in
> — Contain while holding your position, after getting onto the passing lane
> — Attacking: don't run with the ball, trigger runs (L1 / L1+X), shield with the left stick
> — Go vertical and use the first-time through ball with the right PlayStyles (Tiki Taka + Incisive)
>
> **✕ DON'T**
> — Rush the ball carrier when you're alone (he beats you)
> — Press with your centre-back (you open holes)
> — Contain while backpedaling (you give up space)
> — Run with the ball, use the triangle randomly, keep assisted shooting`,
    },
  },
  {
    slug: "hall-of-fame-carte-fc27",
    title: "Hall of Fame: la nuova classe di carte testata per FC 27",
    description:
      "FUT Sheriff leaka una possibile nuova classe di carte EA FC, la Hall of Fame, testata per FC 27: Pato, Balotelli, Fellaini e Akinfenwa tra i primi nomi.",
    category: "News",
    date: "2026-06-18",
    dateLabel: "18 Giugno 2026",
    readingTime: "4 min",
    badge: "LEAK",
    heroImage: "/img/articles/hall-of-fame-carte-fc27-hero.jpg",
    heroAlt:
      "Carta Hall of Fame in stile EA FC di Pato: cornice dorata con ali e stelle, 89 ST",
    excerpt:
      "FUT Sheriff: una nuova classe di carte 'Hall of Fame' in test per FC 27. Pato, Balotelli, Fellaini e Akinfenwa tra i primi nomi (stat concept).",
    body: `FUT Sheriff ha sganciato una serie di leak che, messi insieme, raccontano qualcosa di nuovo: EA starebbe testando una **classe di carte inedita, la "Hall of Fame"**, per **FC 27**. Non Icon, non Hero: una rarità tutta nuova per celebrare leggende e giocatori cult. E i primi nomi sono da brividi: Pato, Balotelli, Fellaini e Akinfenwa.

## Cos'è la "Hall of Fame"

Il dettaglio chiave arriva dal post su Pato: secondo FUT Sheriff non verrebbe rilasciato come Icon né come Hero, ma sotto una **nuova classe/rarità chiamata Hall of Fame**. In pratica un terzo tipo di carta-leggenda, accanto a Icon ed Hero.

> ⚠️ **Da chiarire subito:** è roba per **FC 27** (il prossimo gioco), e sono carte **in test**. Lo scrive FUT Sheriff stesso: "being tested" non garantisce che arrivino davvero, è solo una forte indicazione.

## I primi nomi leakati

**Pato** 🇧🇷 (89 ST): il "Papero", talento purissimo dei tempi del Milan, qui con 93 di velocità e 89 di dribbling.

![Carta Hall of Fame di Balotelli in stile EA FC: 88 ST, cornice dorata](/img/articles/hall-of-fame-carte-fc27-1.jpg)

**Balotelli** 🇮🇹 (88 ST): Super Mario, 88 di velocità e 87 al tiro. Una carta cult, soprattutto per il pubblico italiano.

![Carta Hall of Fame di Akinfenwa in stile EA FC: 86 ST, 93 di fisico](/img/articles/hall-of-fame-carte-fc27-2.jpg)

**Akinfenwa** 🏴󠁧󠁢󠁥󠁮󠁧󠁿 (86 ST): "The Beast", con un fisico da **93**, l'attaccante più potente che ricordi. E poi **Fellaini** 🇧🇪 (88 CDM): fisico e colpi di testa, ex Everton e Manchester United.

## Occhio alle statistiche

Le carte che girano sono **concept di FUT Sheriff x LeanDesign**: il design e i numeri che vedi sono una loro interpretazione, **non valori ufficiali EA**. Quindi prendile come idea, non come dato definitivo.

## Perché è interessante

Una nuova classe "Hall of Fame" significherebbe un modo in più per portare in gioco **leggende e giocatori cult**, non solo i fuoriclasse assoluti delle Icon. Per chi ama le carte nostalgia è una notizia ghiotta. Restiamo in attesa di conferme ufficiali da EA.

## Riepilogo

> **✓ DA FARE**
> — Tenere d'occhio FC 27: la "Hall of Fame" sarebbe una nuova classe di carte, oltre a Icon ed Hero
> — Goderti i primi concept: Pato, Balotelli, Akinfenwa, Fellaini
>
> **✕ DA EVITARE**
> — Darlo per confermato: è in test e per FC 27, non per FC 26
> — Prendere le stat come ufficiali: sono concept del designer, non di EA`,
    en: {
      title: "Hall of Fame: the New Card Class Being Tested for FC 27",
      description:
        "FUT Sheriff leaks a possible new EA FC card class, Hall of Fame, being tested for FC 27: Pato, Balotelli, Fellaini and Akinfenwa among the first names.",
      excerpt:
        "FUT Sheriff: a new 'Hall of Fame' card class is being tested for FC 27. Pato, Balotelli, Fellaini and Akinfenwa among the first names (concept stats).",
      category: "News",
      dateLabel: "18 June 2026",
      heroAlt:
        "Pato Hall of Fame card in EA FC style: golden frame with wings and stars, 89 ST",
      body: `FUT Sheriff has dropped a string of leaks that, put together, point to something new: EA is reportedly testing a brand-new card class, the **"Hall of Fame"**, for **FC 27**. Not Icon, not Hero: a whole new rarity to celebrate legends and cult players. And the first names are spicy: Pato, Balotelli, Fellaini and Akinfenwa.

## What the "Hall of Fame" Is

The key detail comes from the Pato post: according to FUT Sheriff he wouldn't be released as an Icon or a Hero, but under a **new class/rarity called Hall of Fame**. Essentially a third type of legend card, alongside Icons and Heroes.

> ⚠️ **Clear this up first:** this is for **FC 27** (the next game), and these are cards **being tested**. FUT Sheriff says so: "being tested" doesn't guarantee they'll make it, it's only a strong indication.

## The First Leaked Names

**Pato** 🇧🇷 (89 ST): the "Duck", pure talent from his Milan days, here with 93 pace and 89 dribbling.

![Balotelli Hall of Fame card in EA FC style: 88 ST, golden frame](/img/articles/hall-of-fame-carte-fc27-1.jpg)

**Balotelli** 🇮🇹 (88 ST): Super Mario, 88 pace and 87 shooting. A cult card, especially for the Italian crowd.

![Akinfenwa Hall of Fame card in EA FC style: 86 ST, 93 physical](/img/articles/hall-of-fame-carte-fc27-2.jpg)

**Akinfenwa** 🏴󠁧󠁢󠁥󠁮󠁧󠁿 (86 ST): "The Beast", with **93** physical, the most powerful striker you can remember. And then **Fellaini** 🇧🇪 (88 CDM): all height and headers, ex Everton and Manchester United.

## Mind the Stats

The cards going around are **FUT Sheriff x LeanDesign concepts**: the design and the numbers you see are their take, **not official EA values**. So treat them as an idea, not as confirmed data.

## Why It's Interesting

A new "Hall of Fame" class would mean another way to bring **legends and cult players** into the game, not just the absolute greats of the Icons. For nostalgia-card lovers it's juicy news. We're waiting on official confirmation from EA.

## Summary

> **✓ DO**
> — Keep an eye on FC 27: Hall of Fame would be a new card class, beyond Icons and Heroes
> — Enjoy the first concepts: Pato, Balotelli, Akinfenwa, Fellaini
>
> **✕ DON'T**
> — Treat it as confirmed: it's being tested and for FC 27, not FC 26
> — Take the stats as official: they're the designer's concept, not EA's`,
    },
  },
  {
    slug: "star-performer-mondiale-fc26",
    title: "Star Performer Mondiale FC 26: le carte Man of the Match in arrivo",
    description:
      "Le carte Star Performer (i Man of the Match del Mondiale) sono leakate su EA FC 26: cosa sono, come funzionano, quando arrivano e perché il mercato si muove già.",
    category: "News",
    date: "2026-06-17",
    dateLabel: "17 Giugno 2026",
    readingTime: "5 min",
    badge: "LEAK",
    heroImage: "/img/articles/star-performer-mondiale-fc26-hero.jpg",
    heroAlt:
      "Carta Star Performer del Mondiale in stile EA FC: un attaccante esulta in ginocchio sotto il trofeo, tutto oro",
    excerpt:
      "Le Star Performer (i Man of the Match del Mondiale) sono leakate: cosa sono, come funzionano, quando escono e perché i prezzi salgono coi risultati veri.",
    body: `Messi fa una tripletta all'esordio Mondiale e la prima cosa che viene voglia di fare è accenderlo su EA FC 26 e usarlo. È quella connessione tra il campo vero e il gioco. E proprio questo è il pezzo che ancora manca a FC 26: le carte **Star Performer**, cioè i nuovi "Man of the Match". Sono leakate, ma non ancora in gioco. Ecco cosa sappiamo.

## Cosa sono le Star Performer (i Man of the Match)

- carte speciali per i **migliori in campo** delle partite del Mondiale;
- arrivano con un **PlayStyle o PlayStyle+** in base alla prestazione;
- soprattutto: sono **evolvibili tramite EVO Lab** (sono uno dei tipi di carta ammessi), quindi le potenzi nel tempo.

È il ritorno del concetto "Man of the Match" delle vecchie FIFA: una carta che celebra chi ha appena giocato una grande partita reale.

## Quando arrivano e come funzioneranno

- ⚠️ Per ora **non sono ancora in gioco**: ci sono solo leak (il primo dopo Messico-Sudafrica). EA ha indicato una finestra "International Star Performers" attorno al **26 giugno**.
- Il modello atteso è quello già visto con gli Star Performer di Champions, Europa e Conference League: **una squadra settimanale, in pacchetti per 48 ore (di solito da sabato a lunedì)**. EA sceglie i migliori della settimana di gironi e li mette insieme.
- Oggi (mercoledì) si chiude la prima giornata dei gironi: è realistico un leak o anteprima tra giovedì e venerdì, con il drop nel weekend.

## Chi se le meriterebbe

Se EA prende i veri uomini-partita: **Messi** (tripletta contro l'Algeria), **Haaland** (doppietta contro l'Iraq), **Mbappé** (gol d'apertura), e dai primi match anche **Giménez**, **Quiñones** e **Balogun** (USA). Una line-up stellare.

## Il mercato si muove già col Mondiale

![Carta Star Performer con il grafico del prezzo in salita: il mercato segue le prestazioni reali](/img/articles/star-performer-mondiale-fc26-1.jpg)

Non servono nemmeno le carte ufficiali: i prezzi seguono le prestazioni reali. **Messi** era a 1,1 milioni, dopo la tripletta è salito a circa **1,38 milioni**. **Haaland** da ~350K a oltre **400K**. **Mbappé oro** da 190K a **220K**. La gente guarda la partita, logga e compra il giocatore che ha appena visto giocare.

> 💡 **Come sfruttarlo:** se un big sta per giocare e secondo te farà la partita, prenderlo **prima** del match e rivendere nell'hype è la mossa classica. Occhio invece a non strapagare una carta già gonfiata.

> ⚠️ **Sul fronte opposto:** molte carte **Path to Glory** (soprattutto del Team 2) stanno scendendo e sono ora economiche, complice l'hype del promo icone di venerdì. Quelle che non si aggiornano col Mondiale restano deboli.

## Riepilogo

> **✓ DA FARE**
> — Sapere cosa sono: carte per i migliori del Mondiale, con PlayStyle+ ed evolvibili in EVO Lab
> — Aspettarle nel weekend (modello: squadra settimanale in pacchetti 48h), finestra ~26 giugno
> — Seguire il mercato: i prezzi salgono con chi gioca bene davvero
>
> **✕ DA EVITARE**
> — Darle per già in gioco: per ora sono solo leak, non sono uscite
> — Strapagare un big già gonfiato dall'hype del momento
> — Tenere carte Path to Glory deboli che non si aggiornano sperando nel rimbalzo`,
    en: {
      title: "World Cup Star Performers FC 26: the Man of the Match Cards Incoming",
      description:
        "EA FC 26 Star Performer cards (the World Cup Man of the Match) have leaked: what they are, how they work, when they drop and why the market is already moving.",
      excerpt:
        "Star Performers (the World Cup Man of the Match) have leaked: what they are, how they work, when they drop and why prices rise with real results.",
      category: "News",
      dateLabel: "17 June 2026",
      heroAlt:
        "World Cup Star Performer card in EA FC style: a striker celebrating on his knees under the trophy, all gold",
      body: `Messi scores a hat-trick on his World Cup opener and the first thing you want to do is fire up EA FC 26 and use him. That's the connection between the real pitch and the game. And that's exactly the piece FC 26 is still missing: **Star Performer** cards, this year's "Man of the Match". They've leaked, but they're not in the game yet. Here's what we know.

## What Star Performers Are (the Man of the Match)

- special cards for the **standout players** in World Cup matches;
- they come with a **PlayStyle or PlayStyle+** depending on the performance;
- crucially: they're **evolvable through the EVO Lab** (they're one of the allowed card types), so you can upgrade them over time.

It's the return of the old FIFA "Man of the Match" idea: a card that celebrates someone who's just played a great real-life game.

## When They Drop and How They'll Work

- ⚠️ For now they're **not in the game yet**: only leaks (the first after Mexico vs South Africa). EA has flagged an "International Star Performers" window around **June 26**.
- The expected model is the one we've seen with Champions, Europa and Conference League Star Performers: **a weekly squad, in packs for 48 hours (usually Saturday to Monday)**. EA picks the best of the group-stage week and drops them together.
- Today (Wednesday) the first round of group games wraps up: a leak or preview between Thursday and Friday with a weekend drop is realistic.

## Who Would Deserve One

If EA take the real men of the match: **Messi** (hat-trick vs Algeria), **Haaland** (brace vs Iraq), **Mbappé** (opening goal), plus early standouts **Giménez**, **Quiñones** and **Balogun** (USA). A star-studded lineup.

## The Market Is Already Moving with the World Cup

![A Star Performer card with a rising price graph: the market follows real performances](/img/articles/star-performer-mondiale-fc26-1.jpg)

You don't even need the official cards: prices follow real performances. **Messi** was at 1.1 million, after the hat-trick he jumped to about **1.38 million**. **Haaland** from ~350K to over **400K**. **Gold Mbappé** from 190K to **220K**. People watch the match, log in and buy the player they just saw play.

> 💡 **How to play it:** if a big name is about to play and you think he'll deliver, buying **before** the match and selling into the hype is the classic move. Just don't overpay for a card that's already pumped.

> ⚠️ **On the flip side:** a lot of **Path to Glory** cards (especially Team 2) are dropping and are now cheap, partly because of the hype for Friday's Icon promo. The ones that don't upgrade with the World Cup stay weak.

## Summary

> **✓ DO**
> — Know what they are: cards for the World Cup's best, with PlayStyle+ and evolvable in the EVO Lab
> — Expect them at the weekend (model: weekly squad in 48h packs), window ~June 26
> — Follow the market: prices rise with players who actually perform
>
> **✕ DON'T**
> — Treat them as already in the game: for now they're only leaks, not out
> — Overpay for a big name already pumped by the moment's hype
> — Hold weak Path to Glory cards that don't upgrade hoping for a bounce`,
    },
  },
  {
    slug: "greats-of-the-game-squadra-fc26",
    title: "Greats of the Game: la squadra completa svelata, tutte le Icon",
    description:
      "Svelata la rosa completa di Greats of the Game su EA FC 26: da Ronaldo e Cruyff a Maldini e Ronaldinho. Tutti i nomi, le valutazioni e quando esce.",
    category: "News",
    date: "2026-06-16",
    dateLabel: "16 Giugno 2026",
    readingTime: "4 min",
    badge: "LEAK",
    heroImage: "/img/articles/greats-of-the-game-squadra-fc26-hero.jpg",
    heroAlt:
      "La rosa completa Greats of the Game di EA FC 26 con tutte le carte Icon e le valutazioni",
    excerpt:
      "La rosa completa di Greats of the Game è uscita: 17 Icon da Ronaldo a Cruyff, Maldini, Ronaldinho, Xavi e Iniesta. Nomi, voti e uscita.",
    body: `Dopo tanta attesa, la **squadra completa di Greats of the Game è stata svelata dai leak**: una formazione di sole Icon da sogno, in arrivo **venerdì 19 giugno**. Da Ronaldo a Cruyff, da Maldini a Ronaldinho. Ecco tutti i nomi, le valutazioni e cosa aspettarsi.

## La rosa: tutte le Icon (con le valutazioni)

- **97** → **Ronaldo** (ST), **Cruyff** (CAM), **Charlton** (CM), **Beckenbauer** (CB), **Maldini** (CB), **Ronaldinho** (LW), **Henry** (ST)
- **96** → **Iniesta** (CM), **Xavi** (CM), **Puskás** (ST)
- **95** → **Bale** (RW), **Kroos** (CM), **Kempes** (ST), **Thuram** (RB), **Matthäus** (CAM)
- **94** → **Lahm** (RB)
- **92** → **Šuker** (ST)

Dentro ci sono anche le **due Icon nuove dell'anno** (Kempes è qui; Rivellino è atteso nel promo). Un parco leggende da far girare la testa.

> 💡 **Perché è un team da sogno:** un centrocampo Xavi-Iniesta-Kroos, una difesa Maldini-Beckenbauer, un attacco Ronaldo-Henry-Ronaldinho. Roba che a EA FC vale oro.

## Quando esce e come prenderle

Il promo parte **venerdì 19 giugno** con una **squadra unica**; le versioni base entrano in pacchetti dal **26 giugno**. Durante il promo queste Icon sono molto più "packabili" del solito, e alcune arriveranno via **SBC**. ⚠️ Ricorda: a differenza di FC 24, **quest'anno NON sono carte live** (non si aggiornano col torneo).

## Occhio al mercato

Quando le Icon diventano più packabili, i loro prezzi tendono a **scendere**: se hai Icon top in club e vuoi venderle, spesso conviene farlo **prima** dell'uscita. Per chi compra, invece, può essere il momento giusto per prendere una leggenda a meno.

## Riepilogo

> **✓ DA FARE**
> — Segnarti la data: Greats of the Game venerdì 19 giugno, squadra unica
> — Puntare alle Icon che ti servono: durante il promo sono più packabili
> — Se hai Icon top da vendere, valutare di farlo prima dell'uscita
>
> **✕ DA EVITARE**
> — Aspettarti carte live: quest'anno le Greats of the Game NON si aggiornano
> — Comprare Icon care a ridosso del promo: rischiano di scendere
> — Dare per confermati nomi non presenti nella rosa svelata (es. Zidane non c'è)`,
    en: {
      title: "Greats of the Game: the Full Squad Revealed, Every Icon",
      description:
        "EA FC 26 Greats of the Game full squad revealed: from Ronaldo and Cruyff to Maldini and Ronaldinho. All the names, ratings and the release date.",
      excerpt:
        "The full Greats of the Game squad is out: 17 Icons from Ronaldo to Cruyff, Maldini, Ronaldinho, Xavi and Iniesta. Names, ratings and release.",
      category: "News",
      dateLabel: "16 June 2026",
      heroAlt:
        "The full EA FC 26 Greats of the Game squad with all the Icon cards and ratings",
      body: `After all the wait, the **full Greats of the Game squad has been revealed by the leaks**: a dream all-Icon lineup, landing **Friday, June 19**. From Ronaldo to Cruyff, from Maldini to Ronaldinho. Here are all the names, the ratings and what to expect.

## The Squad: Every Icon (with Ratings)

- **97** → **Ronaldo** (ST), **Cruyff** (CAM), **Charlton** (CM), **Beckenbauer** (CB), **Maldini** (CB), **Ronaldinho** (LW), **Henry** (ST)
- **96** → **Iniesta** (CM), **Xavi** (CM), **Puskás** (ST)
- **95** → **Bale** (RW), **Kroos** (CM), **Kempes** (ST), **Thuram** (RB), **Matthäus** (CAM)
- **94** → **Lahm** (RB)
- **92** → **Šuker** (ST)

The lineup also includes the **two new Icons of the year** (Kempes is here; Rivellino is expected in the promo). A legends roster to make your head spin.

> 💡 **Why it's a dream team:** a Xavi-Iniesta-Kroos midfield, a Maldini-Beckenbauer defence, a Ronaldo-Henry-Ronaldinho attack. That's pure gold in EA FC.

## When It Drops and How to Get Them

The promo starts **Friday, June 19** with a **single squad**; base versions hit packs from **June 26**. During the promo these Icons are far more "packable" than usual, and some will arrive via **SBC**. ⚠️ Remember: unlike FC 24, **this year they are NOT live cards** (they don't upgrade with the tournament).

## Watch the Market

When Icons become more packable, their prices tend to **drop**: if you're holding top Icons and want to sell, it's often best to do it **before** launch. For buyers, it can be the right moment to grab a legend for less.

## Summary

> **✓ DO**
> — Note the date: Greats of the Game on Friday, June 19, single squad
> — Target the Icons you need: they're more packable during the promo
> — If you have top Icons to sell, consider doing it before launch
>
> **✕ DON'T**
> — Expect live cards: this year Greats of the Game cards don't upgrade
> — Buy pricey Icons right before the promo: they could drop
> — Treat unconfirmed names as in the squad (e.g. Zidane isn't in it)`,
    },
  },
  {
    slug: "greats-of-the-game-icons-fc26",
    title: "Greats of the Game: il promo Icon e Hero del 19 giugno",
    description:
      "Greats of the Game arriva il 19 giugno su EA FC 26: promo solo Icon e Hero con Kempes, Rivellino, Eto'o e R9. Cosa sappiamo e l'effetto sul mercato.",
    category: "News",
    date: "2026-06-14",
    dateLabel: "14 Giugno 2026",
    readingTime: "5 min",
    badge: "LEAK",
    heroImage: "/img/articles/greats-of-the-game-icons-fc26-hero.jpg",
    heroAlt:
      "Due carte ICON in stile EA FC avvolte da luce dorata: le leggende del promo Greats of the Game",
    excerpt:
      "Greats of the Game il 19 giugno: promo solo Icon e Hero (Kempes, Rivellino, Eto'o, R9), niente carte live e occhio al mercato delle Icon.",
    body: `Mentre il Mondiale infiamma Ultimate Team con gli upgrade Path to Glory, i leaker parlano già del prossimo grande promo: **Greats of the Game**, in arrivo **venerdì 19 giugno**. È un promo **solo Icon e Hero**, e c'è chi lo definisce già "il promo dell'anno". Ecco cosa sappiamo.

## Cos'è Greats of the Game

È un promo dedicato alle leggende: porta in pacchetti una squadra di **Icon e Hero**, rendendole molto più "packabili" del solito (un po' come Trophy Titans). Per chi gioca da un po': è il promo che su FC 24 molti ricordano come uno dei migliori in assoluto, tra valore (Icon con 4 PlayStyle+ a poche centinaia di migliaia di crediti) e SBC memorabili.

## Le novità: Kempes, Rivellino, Eto'o e R9

![Walkout di una carta ICON in stile EA FC con quattro PlayStyle+](/img/articles/greats-of-the-game-icons-fc26-1.jpg)

Tra i nomi che girano:

- le **due Icon nuove di quest'anno, Kempes e Rivellino**, avranno la loro versione Greats of the Game;
- **Eto'o** è la prima Icon GOTG e arriva **prima del promo**, come ricompensa del **Gauntlet**, con **4 PlayStyle+** (stat ufficiali: Power Shot, Finesse, Slow Driven, Quick Step): una carta da provare;
- **R9 (Ronaldo)** è di nuovo nei leak;
- si parla di **oltre 10 nomi grossi** e di possibili contenuti forti, come un'Icon SBC da 4 PlayStyle+ e magari il primo EVO da 4 PlayStyle+.

> 💡 **Perché c'è hype:** i leaker (tra cui Foot Police) lo stanno spingendo come "promo dell'anno". Cautela d'obbligo, ma i nomi e il formato Icon/Hero fanno gola.

## La differenza chiave: niente carte live

Attenzione a un punto importante: a differenza di FC 24 (dove le Greats of the Game erano **live** e si potenziavano con Euro e Copa America), **quest'anno NON sono carte live**. Quindi quello che packi è quello che resta: niente upgrade legati al Mondiale su queste carte.

## Effetto mercato: occhio alle tue Icon

![Carte ICON con un grafico di mercato in calo: l'effetto del promo sui prezzi](/img/articles/greats-of-the-game-icons-fc26-2.jpg)

Se hai delle **Icon top** in club, tienile d'occhio: quando un promo rende le Icon più packabili, i loro prezzi tendono a **scendere**. Chi vuole vendere spesso conviene che lo faccia **prima** dell'uscita del promo. Stesso discorso, con più cautela, per le carte live Path to Glory: se i leak continuano a essere fortissimi, parte del mercato potrebbe muoversi. Per ora niente panic sell: si guarda e si decide coi leak alla mano.

## Riepilogo

> **✓ DA FARE**
> — Segnarti la data: Greats of the Game venerdì 19 giugno (Icon + Hero)
> — Provare l'Eto'o dal Gauntlet (4 PlayStyle+) prima del promo
> — Se hai Icon top, valutare di venderle prima dell'uscita
> — Tenere d'occhio i leak dei prossimi giorni per i nomi confermati
>
> **✕ DA EVITARE**
> — Aspettarti che queste carte siano live: quest'anno NON si aggiornano
> — Dare per oro colato l'hype "promo dell'anno": aspetta i nomi confermati
> — Comprare Icon care proprio a ridosso del promo: rischiano di scendere`,
    en: {
      title: "Greats of the Game: the Icon & Hero Promo Landing June 19",
      description:
        "Greats of the Game lands June 19 on EA FC 26: an Icon and Hero only promo with Kempes, Rivellino, Eto'o and R9. What we know and the market impact.",
      excerpt:
        "Greats of the Game on June 19: an Icon and Hero only promo (Kempes, Rivellino, Eto'o, R9), no live cards and watch the Icon market.",
      category: "News",
      dateLabel: "14 June 2026",
      heroAlt:
        "Two ICON cards in EA FC style bathed in golden light: the legends of the Greats of the Game promo",
      body: `While the World Cup is lighting up Ultimate Team with Path to Glory upgrades, the leakers are already talking about the next big promo: **Greats of the Game**, landing **Friday, June 19**. It's an **Icon and Hero only** promo, and some are already calling it "the promo of the year". Here's what we know.

## What Greats of the Game Is

It's a promo dedicated to the legends: it brings a full team of **Icons and Heroes** into packs, making them far more "packable" than usual (a bit like Trophy Titans). For anyone who's been around a while: it's the promo many remember as one of the best on FC 24, between value (Icons with 4 PlayStyle+ for a few hundred thousand coins) and memorable SBCs.

## The New Names: Kempes, Rivellino, Eto'o and R9

![An ICON card walkout in EA FC style with four PlayStyle+](/img/articles/greats-of-the-game-icons-fc26-1.jpg)

Among the names doing the rounds:

- the **two new Icons this year, Kempes and Rivellino**, will get their Greats of the Game version;
- **Eto'o** is the first GOTG Icon and arrives **before the promo**, as a **Gauntlet reward**, with **4 PlayStyle+** (official stats: Power Shot, Finesse, Slow Driven, Quick Step): a card to try;
- **R9 (Ronaldo)** is back in the leaks;
- there's talk of **10+ huge names** and possible big content, like a 4-PlayStyle+ Icon SBC and maybe the first 4-PlayStyle+ EVO.

> 💡 **Why the hype:** the leakers (Foot Police among them) are pushing it as "the promo of the year". Stay cautious, but the names and the Icon/Hero format are mouth-watering.

## The Key Difference: No Live Cards

One important point: unlike FC 24 (where Greats of the Game cards were **live** and upgraded with the Euros and Copa America), **this year they are NOT live cards**. So what you pack is what you keep: no World Cup upgrades on these cards.

## Market Impact: Watch Your Icons

![ICON cards with a falling market graph: the promo's effect on prices](/img/articles/greats-of-the-game-icons-fc26-2.jpg)

If you're holding **top Icons** in your club, keep an eye on them: when a promo makes Icons more packable, their prices tend to **drop**. If you want to sell, it's often best to do it **before** the promo launches. The same goes, more carefully, for live Path to Glory cards: if the leaks keep looking huge, part of the market could move. No panic selling for now: watch, and decide with the leaks in hand.

## Summary

> **✓ DO**
> — Note the date: Greats of the Game on Friday, June 19 (Icon + Hero)
> — Try the Eto'o from the Gauntlet (4 PlayStyle+) before the promo
> — If you hold top Icons, consider selling before launch
> — Watch the next few days of leaks for confirmed names
>
> **✕ DON'T**
> — Expect these cards to be live: this year they don't upgrade
> — Take the "promo of the year" hype as gospel: wait for confirmed names
> — Buy pricey Icons right before the promo: they could drop`,
    },
  },
  {
    slug: "pedro-neto-path-to-glory-sbc-fc26",
    title: "Pedro Neto Path to Glory: la SBC da 95 RW, stats ufficiali",
    description:
      "FUT Sheriff ha leakato la SBC Path to Glory di Pedro Neto in EA FC 26: stats ufficiali 95 RW (97 di velocità), come gioca e cosa sapere sulla sfida.",
    category: "SBC",
    date: "2026-06-13",
    dateLabel: "13 Giugno 2026",
    readingTime: "4 min",
    badge: "LEAK",
    heroImage: "/img/articles/pedro-neto-path-to-glory-sbc-fc26-hero.jpg",
    heroAlt:
      "Carta Path to Glory di Pedro Neto 95 RW in stile EA FC, con il trofeo del Mondiale sullo sfondo",
    excerpt:
      "Pedro Neto Path to Glory leakata: 95 RW con 97 di velocità e 3 PlayStyle+, una SBC che cresce col Mondiale del Portogallo. Ecco com'è.",
    body: `FUT Sheriff ha leakato una **SBC Path to Glory** ghiotta: **Pedro Neto** in versione **95 RW**. È un'ala da 97 di velocità che, come tutte le Path to Glory, può salire ancora col cammino del Portogallo al Mondiale. Ecco le stat ufficiali, com'è da giocare e cosa sapere sulla sfida.

## Le stat ufficiali

![Carta Path to Glory di Pedro Neto 95 RW con il blocco statistiche](/img/articles/pedro-neto-path-to-glory-sbc-fc26-1.jpg)

- **95 RW**, Portogallo, Premier League (Chelsea)
- **PAC 97 · SHO 93 · PAS 90 · DRI 95 · DEF 55 · PHY 88**
- **3 PlayStyle+**

È il profilo dell'**ala dominante**: 97 di velocità e 95 di dribbling per saltare l'uomo e attaccare lo spazio, 93 al tiro per far male quando rientra sul piede, e 90 di passaggio per servire assist. La difesa a 55 dice solo che non è un'ala che torna a coprire, ma per un esterno offensivo è un dettaglio.

> 💡 **Perché è forte:** 97 di velocità e 95 di dribbling sono numeri da ala di altissimo livello a EA FC, e con 93 al tiro segna anche da sola. Perfetta sulla destra di un 4-3-3.

## Una carta che cresce: il Path to Glory

![Schermata SBC Path to Glory in stile Ultimate Team con il tabellone del Mondiale](/img/articles/pedro-neto-path-to-glory-sbc-fc26-2.jpg)

Trattandosi di una carta **Path to Glory**, non resta ferma: riceve un **upgrade ogni volta che il Portogallo supera un turno** al Mondiale, in automatico. E il Portogallo è tra le nazionali che possono andare lontano, quindi il potenziale di crescita è alto: la 95 di oggi può diventare una bomba nelle prossime settimane.

## Quanto costa e conviene farla?

Qui serve onestà: **requisiti e costo della SBC non sono ancora stati svelati**, aggiorniamo appena escono. In generale è una sfida da collezione (carta non scambiabile), da valutare su due cose:

1. **ti serve un'ala destra meta?** Con questi numeri sì, è tra le migliori a quel prezzo.
2. **credi nel Mondiale del Portogallo?** Se sì, gli upgrade la rendono ancora più conveniente.

Se la SBC sarà cara, aspetta di vedere i requisiti ufficiali prima di bruciare il fodder.

> ✔ **Da tenere d'occhio:** appena EA pubblica la sfida, controlla costo in coins, scadenza e se è ripetibile.

## Riepilogo

> **✓ DA FARE**
> — Segnarti le stat: 95 RW, PAC 97 / SHO 93 / PAS 90 / DRI 95 / DEF 55 / PHY 88, 3 PlayStyle+
> — Considerarla come ala destra per il 4-3-3: velocità, dribbling e tiro
> — Ricordare che cresce con il Mondiale del Portogallo
> — Aspettare i requisiti ufficiali prima di decidere
>
> **✕ DA EVITARE**
> — Dare per certi costo e requisiti: non sono ancora usciti (è un leak sulle stat)
> — Bruciare tutto il fodder prima di vedere la sfida ufficiale
> — Aspettarti che difenda: la metti per attaccare`,
    en: {
      title: "Pedro Neto Path to Glory: the 95 RW SBC, Official Stats",
      description:
        "FUT Sheriff leaked Pedro Neto's Path to Glory SBC in EA FC 26: official 95 RW stats (97 Pace), how he plays and what to know about the challenge.",
      excerpt:
        "Pedro Neto Path to Glory leaked: 95 RW with 97 Pace and 3 PlayStyle+, an SBC that grows with Portugal's World Cup run. Here's the lowdown.",
      category: "SBC",
      dateLabel: "13 June 2026",
      heroAlt:
        "Pedro Neto 95 RW Path to Glory card in EA FC style, with the World Cup trophy in the background",
      body: `FUT Sheriff has leaked a tasty **Path to Glory SBC**: **Pedro Neto** as a **95 RW**. He's a 97-Pace winger who, like every Path to Glory item, can climb even higher with Portugal's World Cup run. Here are the official stats, how he plays and what to know about the challenge.

## The Official Stats

![Pedro Neto 95 RW Path to Glory card with the stat block](/img/articles/pedro-neto-path-to-glory-sbc-fc26-1.jpg)

- **95 RW**, Portugal, Premier League (Chelsea)
- **PAC 97 · SHO 93 · PAS 90 · DRI 95 · DEF 55 · PHY 88**
- **3 PlayStyle+**

This is the **dominant winger** profile: 97 Pace and 95 dribbling to beat your man and attack the space, 93 shooting to hurt teams when he cuts inside, and 90 passing to set up assists. The 55 defending just means he won't track back, but for an attacking winger that's a detail.

> 💡 **Why he's strong:** 97 Pace and 95 dribbling are elite winger numbers in EA FC, and with 93 shooting he scores on his own. Perfect on the right of a 4-3-3.

## A Card That Grows: Path to Glory

![Path to Glory SBC screen in Ultimate Team style with the World Cup bracket](/img/articles/pedro-neto-path-to-glory-sbc-fc26-2.jpg)

Being a **Path to Glory** card, he doesn't stand still: he gets an **upgrade every time Portugal advances a round** at the World Cup, automatically. And Portugal are among the nations that can go deep, so the upside is high: today's 95 could turn into a monster over the coming weeks.

## How Much Does It Cost & Is It Worth It?

Time for honesty: the **SBC requirements and cost haven't been revealed yet**, we'll update as soon as they're out. In general it's a collector challenge (untradeable card), worth weighing on two things:

1. **do you need a meta right winger?** With these numbers, yes, he's among the best at that price.
2. **do you believe in Portugal's World Cup?** If so, the upgrades make him even better value.

If the SBC turns out expensive, wait to see the official requirements before burning fodder.

> ✔ **Keep an eye out:** as soon as EA posts the challenge, check the coin cost, the expiry and whether it's repeatable.

## Summary

> **✓ DO**
> — Note the stats: 95 RW, PAC 97 / SHO 93 / PAS 90 / DRI 95 / DEF 55 / PHY 88, 3 PlayStyle+
> — Consider him as a right winger for a 4-3-3: pace, dribbling and shooting
> — Remember he grows with Portugal's World Cup run
> — Wait for the official requirements before deciding
>
> **✕ DON'T**
> — Treat the cost and requirements as confirmed: they're not out yet (this is a stats leak)
> — Burn all your fodder before seeing the official challenge
> — Expect him to defend: he's there to attack`,
    },
  },
  {
    slug: "al-owairan-come-sbloccare-fc26",
    title: "Al Owairan 95 gratis: come sbloccarlo in 12 partite (Asia/Oceania)",
    description:
      "Guida semplice agli obiettivi Asia/Oceania di EA FC 26: sblocca Al Owairan 95 COC, 50K e 100 gettoni in sole 12 partite con due rose pronte.",
    category: "Guida",
    date: "2026-06-13",
    dateLabel: "13 Giugno 2026",
    readingTime: "6 min",
    badge: "GUIDA",
    heroImage: "/img/articles/al-owairan-come-sbloccare-fc26-hero.jpg",
    heroAlt:
      "Carta Al Owairan 95 COC del Festival of Football tra le bandiere delle nazioni Asia/Oceania",
    excerpt:
      "Sblocca Al Owairan 95 COC, 50K e 100 gettoni in sole 12 partite: due rose pronte e cosa fare in ogni match, passo-passo.",
    body: `Gli obiettivi "Il viaggio delle nazioni Asia/Oceania" regalano un bottino niente male: la carta **Al Owairan 95 COC** (non scambiabile), **50.000 crediti**, **100 gettoni** e in più giocatori, EVO e pacchetti. Sembrano tanti requisiti, ma con le due rose giuste li chiudi tutti in **12 partite**. Ti spiego passo-passo cosa fare.

## Cosa sblocchi

- **Al Owairan 95 COC** (non scambiabile): **PAC 99 · SHO 93 · PAS 93 · DRI 93 · DEF 50 · PHY 93**. Un trequartista fulmine, perfetto per attaccare gli spazi.
- **50.000 crediti**
- **100 gettoni**
- vari **giocatori, EVO e pacchetti** dai singoli gruppi

![Schermata obiettivi Asia/Oceania con il premio Al Owairan 95 COC](/img/articles/al-owairan-come-sbloccare-fc26-1.jpg)

## Le regole d'oro (per fare prima)

- Gioca a **difficoltà bassa**: vinci tranquillo e decidi tu chi segna e chi fa assist.
- Le azioni speciali (pallonetto, tiro a giro, powershot, cross, rasoterra potente, assist in profondità) falle con calma contro l'IA.
- Tieni in campo **solo giocatori Asia/Oceania**: così i gruppi "Asia/Oceania" e "Uzbekistan/Qatar" si completano da soli.

## Parte 1 — 6 partite ai Live Events (rosa giapponese)

Schiera **6 giocatori giapponesi** titolari. Poi, nelle **6 partite**:

- fai **2 assist in ognuna** delle 6 (con i giapponesi),
- **vinci almeno 3** delle 6,
- in una partita segna un **goal di pallonetto** (chip).

Con questo chiudi il blocco Giappone e i requisiti "6 giapponesi / 2 assist con oggetto giapponese / vinci 3" del gruppo Asia/Oceania.

## Parte 2 — 6 partite in qualsiasi modalità (l'XI misto)

Costruisci questo **XI** (tutti Asia/Oceania):

- 🇦🇺 **Tim Cahill + 3 australiani** (4 australiani in totale)
- 🇰🇷 **4 coreani**
- 🇳🇿 **1 neozelandese**
- 🇶🇦 **1 uzbeko o qatariota**
- 🇸🇦 **1 saudita**

![L'XI misto Asia/Oceania in 4-4-1-1 per le 6 partite "qualsiasi modalità"](/img/articles/al-owairan-come-sbloccare-fc26-2.jpg)

> ⚠️ **Importante:** il tuo **COC (trequartista) dev'essere un giocatore Asia/Oceania**, e **almeno un giocatore deve avere 94 di velocità**.

**Partite 1-3:**
- 3 **goal di tiro a giro** con coreani (uno a partita, in 3 partite diverse),
- **3 assist in una sola partita** (uno dei tre **su cross**),
- **2 goal con il neozelandese**,
- **5 assist con gli australiani** (spalmati sulle partite),
- 1 **goal rasoterra potente** (low driven).

**Partite 4-5:**
- vincile per chiudere **Tim Cahill** (5 vittorie da titolare, più la **volée**), il **goal in powershot** con un saudita e l'**assist in profondità** (through ball).

**Partita 6:**
- metti dentro **3 sauditi in più** (così ne hai **4 totali**, uno con **94 di velocità**),
- **segna con il giocatore da 94 di velocità** e **vinci**.

## Checklist finale

> ✔ **6 partite Live Events** con 6 giapponesi: 2 assist a partita, 3 vittorie, 1 pallonetto
> ✔ **6 partite con l'XI misto:** tiri a giro coreani, 2 goal Nuova Zelanda, 5 assist australiani, 3 assist in 1 game (uno su cross), rasoterra potente, Tim Cahill (5 vittorie + volée), powershot e through ball sauditi, partita finale con 4 sauditi e goal del 94-pace
> ✔ **Tutti Asia/Oceania** → gruppi Asia/Oceania e Uzbekistan/Qatar completati da soli

## Riepilogo

> **✓ DA FARE**
> — Prepara due rose: 6 giapponesi per i Live Events, poi l'XI misto
> — Gioca a difficoltà bassa per controllare goal e assist
> — Tieni sempre 11 giocatori Asia/Oceania in campo
> — Nell'XI misto: un COC Asia/Oceania e un giocatore con 94 di velocità
>
> **✕ DA EVITARE**
> — Cambiare nazioni a caso: rispetta le due rose e fai meno partite
> — Scordare le azioni speciali (pallonetto, tiro a giro, powershot, cross, through ball): falle apposta
> — Inserire giocatori non Asia/Oceania: rallentano i gruppi continentali`,
    en: {
      title: "Al Owairan 95 for Free: How to Unlock Him in 12 Games (Asia/Oceania)",
      description:
        "Simple EA FC 26 Asia/Oceania objectives guide: unlock Al Owairan 95 CAM, 50K and 100 tokens in just 12 games with two ready-made squads.",
      excerpt:
        "Unlock Al Owairan 95 CAM, 50K and 100 tokens in just 12 games: two ready squads and what to do in every match, step by step.",
      category: "Guide",
      dateLabel: "13 June 2026",
      heroAlt:
        "Al Owairan 95 CAM Festival of Football card among the Asia/Oceania nations' flags",
      body: `The "Asia/Oceania Nations Journey" objectives hand out a tasty haul: the **Al Owairan 95 CAM** card (untradeable), **50,000 coins**, **100 tokens** plus players, EVOs and packs. It looks like a lot of requirements, but with the right two squads you clear them all in **12 games**. Here's the step-by-step.

## What You Unlock

- **Al Owairan 95 CAM** (untradeable): **PAC 99 · SHO 93 · PAS 93 · DRI 93 · DEF 50 · PHY 93**. A lightning-fast playmaker, perfect for attacking the space.
- **50,000 coins**
- **100 tokens**
- various **players, EVOs and packs** from the individual groups

![Asia/Oceania objectives screen with the Al Owairan 95 CAM reward](/img/articles/al-owairan-come-sbloccare-fc26-1.jpg)

## Golden Rules (to go faster)

- Play on **low difficulty**: win comfortably and decide who scores and who assists.
- Do the special actions (chip, finesse, power shot, cross, low driven, through ball) calmly against the AI.
- Field **only Asia/Oceania players**: that way the "Asia/Oceania" and "Uzbekistan/Qatar" groups complete themselves.

## Part 1 — 6 Live Events games (Japanese squad)

Start **6 Japanese players**. Then, across the **6 games**:

- get **2 assists in each** of the 6 (with Japanese players),
- **win at least 3** of the 6,
- in one game score a **chip goal**.

This clears the Japan block and the "6 Japanese / 2 assists with a Japanese item / win 3" requirements of the Asia/Oceania group.

## Part 2 — 6 games in any mode (the mixed XI)

Build this **XI** (all Asia/Oceania):

- 🇦🇺 **Tim Cahill + 3 Australians** (4 Australians total)
- 🇰🇷 **4 Koreans**
- 🇳🇿 **1 New Zealander**
- 🇶🇦 **1 Uzbek or Qatari**
- 🇸🇦 **1 Saudi**

![The mixed Asia/Oceania XI in a 4-4-1-1 for the 6 "any mode" games](/img/articles/al-owairan-come-sbloccare-fc26-2.jpg)

> ⚠️ **Important:** your **CAM must be an Asia/Oceania player**, and **at least one player must have 94 Pace**.

**Games 1-3:**
- 3 **finesse goals** with Koreans (one per game, in 3 different games),
- **3 assists in a single game** (one of them a **cross**),
- **2 goals with the New Zealander**,
- **5 assists with Australians** (spread across games),
- 1 **low driven goal**.

**Games 4-5:**
- win them to finish **Tim Cahill** (5 wins as a starter, plus the **volley**), the **power shot goal** with a Saudi and the **through ball assist**.

**Game 6:**
- swap in **3 more Saudis** (so you have **4 total**, one with **94 Pace**),
- **score with the 94-Pace player** and **win**.

## Final Checklist

> ✔ **6 Live Events games** with 6 Japanese: 2 assists per game, 3 wins, 1 chip
> ✔ **6 games with the mixed XI:** Korean finesse goals, 2 New Zealand goals, 5 Australian assists, 3 assists in 1 game (one a cross), low driven, Tim Cahill (5 wins + volley), Saudi power shot and through ball, final game with 4 Saudis and a 94-Pace goal
> ✔ **All Asia/Oceania** → the Asia/Oceania and Uzbekistan/Qatar groups complete themselves

## Summary

> **✓ DO**
> — Prep two squads: 6 Japanese for Live Events, then the mixed XI
> — Play on low difficulty to control goals and assists
> — Always keep 11 Asia/Oceania players on the pitch
> — In the mixed XI: an Asia/Oceania CAM and a 94-Pace player
>
> **✕ DON'T**
> — Swap nations randomly: stick to the two squads and play fewer games
> — Forget the special actions (chip, finesse, power shot, cross, through ball): do them on purpose
> — Field non-Asia/Oceania players: they slow down the continental groups`,
    },
  },
  {
    slug: "path-to-glory-team-2-rosa-fc26",
    title: "Path to Glory Team 2: la rosa completa svelata e su chi puntare",
    description:
      "Il Path to Glory Team 2 di EA FC 26 esce oggi: la rosa completa leakata (Bellingham, Wirtz e altri), come funzionano gli upgrade col Mondiale e su chi puntare.",
    category: "News",
    date: "2026-06-12",
    dateLabel: "12 Giugno 2026",
    readingTime: "6 min",
    badge: "LEAK",
    heroImage: "/img/articles/path-to-glory-team-2-rosa-fc26-hero.jpg",
    heroAlt:
      "Reveal Path to Glory Team 2 in stile EA FC: carte verde-oro davanti al tabellone del Mondiale",
    excerpt:
      "Il Path to Glory Team 2 esce oggi: la rosa completa guidata da Bellingham e Wirtz, come funzionano gli upgrade e quali carte puntare.",
    body: `Ci siamo: il **Path to Glory Team 2** esce **oggi alle 18:00**, e la rosa completa è già stata svelata dai leak. Tra i nomi ci sono pezzi da novanta come **Bellingham** e **Wirtz**, e come il Team 1 sono carte che si potenziano col cammino delle nazionali al Mondiale. Ti faccio il punto: chi c'è, chi spicca e su chi conviene puntare.

## Quando esce e come funziona

Il Team 2 arriva **oggi, 12 giugno, alle 18:00** (ora italiana) e resta in pacchetti per una settimana, fino al 19 giugno. Come il Team 1, sono **carte Path to Glory dinamiche**: ricevono un **upgrade di +1 overall ogni volta che la nazionale supera un turno** al Mondiale, fino a 3 upgrade, in automatico. Quindi anche qui non scegli solo la carta, scommetti sul percorso della sua nazionale.

## La rosa completa: i nomi che contano

![La rosa completa del Path to Glory Team 2 svelata dai leak, con le valutazioni](/img/articles/path-to-glory-team-2-rosa-fc26-1.jpg)

In cima alla lista, i due nomi più pesanti: **Jude Bellingham** (Inghilterra) e **Florian Wirtz** (Germania), le carte da copertina con il potenziale di upgrade più alto, perché le loro nazionali sono tra le favorite. Subito dietro un gruppone da 96-95:

- **Iñaki Williams** (Ghana), **Alexander Isak** (Svezia), **Jules Koundé** (Francia)
- **Joško Gvardiol** (Croazia), **Lee Kang-in** (Corea del Sud), **Hakan Çalhanoğlu** (Turchia)
- **Marquinhos** (Brasile), **Granit Xhaka** (Svizzera)

E ancora tanta sostanza più in basso: **Takefusa Kubo** (Giappone), **Aymeric Laporte** (Spagna), **Franck Kessié** (Costa d'Avorio), **Edin Džeko** (Bosnia), **Dodi Lukébakio** (Belgio), **André Ayew** (Ghana), **Kerem Aktürkoğlu** (Turchia) e altri ancora, per una rosa di oltre 30 carte.

> 💡 **Perché è speciale:** un Team 2 così pieno di titolari di nazionali grosse è perfetto per il meccanismo upgrade: tante carte possono crescere per settimane insieme al Mondiale.

## Su chi puntare

![Carta Path to Glory davanti al tabellone del Mondiale e alle bandiere delle favorite](/img/articles/path-to-glory-team-2-rosa-fc26-2.jpg)

La regola è sempre quella: **più credi che la nazionale vada avanti, più upgrade incassi**. In quest'ottica:

- **Scommesse "sicure":** Bellingham (Inghilterra) e Wirtz (Germania), nazionali da fase finale, più Koundé (Francia), Marquinhos (Brasile) e Laporte (Spagna), tutte tra le favorite del torneo. Carte care, ma con alte chance di arrivare al cap.
- **Outsider interessanti:** Iñaki Williams e Ayew (Ghana), Isak (Svezia), Kubo (Giappone), Çalhanoğlu e Aktürkoğlu (Turchia). Costano meno; se la nazionale fa il colpo, l'upgrade ti regala una carta fortissima a poco.

Come sempre, **se vuoi comprarle conviene farlo presto**, prima che i risultati del Mondiale facciano salire i prezzi delle carte "giuste".

> ⚠️ **Sul mercato:** all'uscita di un nuovo team il mercato si muove tanto. Le carte dei favoriti tendono a costare di più già da subito; gli outsider sono l'affare se hai fiducia nel loro Mondiale.

## Riepilogo

> **✓ DA FARE**
> — Segnarti l'orario: Team 2 in pacchetti oggi alle 18:00, per una settimana
> — Puntare su titolari di nazionali che credi vadano lontano (più upgrade)
> — Comprare presto le carte che ti interessano, prima che i risultati alzino i prezzi
> — Valutare un outsider (Ghana, Giappone, Turchia) come scommessa a basso costo
>
> **✕ DA EVITARE**
> — Pagare caro un big senza considerare il sorteggio e il livello della nazionale
> — Buttarti su tutto il Team 2: scegli 1-2 carte e segui il loro Mondiale
> — Aspettare troppo: dopo le prime vittorie le carte giuste si impennano`,
    en: {
      title: "Path to Glory Team 2: The Full Squad Revealed & Who to Back",
      description:
        "EA FC 26 Path to Glory Team 2 drops today: the full leaked squad (Bellingham, Wirtz & more), how the World Cup upgrades work and who to back.",
      excerpt:
        "PTG Team 2 is out today: the full leaked squad led by Bellingham and Wirtz, how upgrades work and which cards to target.",
      category: "News",
      dateLabel: "12 June 2026",
      heroAlt:
        "Path to Glory Team 2 reveal in EA FC style: green-and-gold cards in front of the World Cup bracket",
      body: `Here we go: **Path to Glory Team 2** drops **today at 6 PM (UK)**, and the full squad has already been revealed by the leaks. Among the names are heavyweights like **Bellingham** and **Wirtz**, and like Team 1 these are cards that upgrade as their nations progress at the World Cup. Here's the rundown: who's in, who stands out and who's worth backing.

## When It Drops and How It Works

Team 2 arrives **today, June 12, at 6 PM UK time** and stays in packs for a week, until June 19. Like Team 1, these are **dynamic Path to Glory cards**: they get a **+1 overall upgrade every time the nation advances a round** at the World Cup, up to 3 upgrades, automatically. So again, you're not just picking the card, you're betting on its nation's run.

## The Full Squad: the Names That Matter

![The full Path to Glory Team 2 squad revealed by the leaks, with ratings](/img/articles/path-to-glory-team-2-rosa-fc26-1.jpg)

At the top of the list, the two biggest names: **Jude Bellingham** (England) and **Florian Wirtz** (Germany), the cover cards with the highest upgrade potential because their nations are among the favourites. Right behind them a stacked 96-95 group:

- **Iñaki Williams** (Ghana), **Alexander Isak** (Sweden), **Jules Koundé** (France)
- **Joško Gvardiol** (Croatia), **Lee Kang-in** (South Korea), **Hakan Çalhanoğlu** (Turkey)
- **Marquinhos** (Brazil), **Granit Xhaka** (Switzerland)

And plenty more lower down: **Takefusa Kubo** (Japan), **Aymeric Laporte** (Spain), **Franck Kessié** (Ivory Coast), **Edin Džeko** (Bosnia), **Dodi Lukébakio** (Belgium), **André Ayew** (Ghana), **Kerem Aktürkoğlu** (Turkey) and others, for a squad of over 30 cards.

> 💡 **Why it's special:** a Team 2 this full of starters from big nations is perfect for the upgrade mechanic: plenty of cards can keep growing for weeks alongside the World Cup.

## Who to Back

![A Path to Glory card in front of the World Cup bracket and the favourites' flags](/img/articles/path-to-glory-team-2-rosa-fc26-2.jpg)

The rule is always the same: **the further you think the nation goes, the more upgrades you bank**. With that in mind:

- **"Safe" bets:** Bellingham (England) and Wirtz (Germany), deep-run nations, plus Koundé (France), Marquinhos (Brazil) and Laporte (Spain), all among the tournament favourites. Pricey cards, but with a high chance of hitting the cap.
- **Interesting outsiders:** Iñaki Williams and Ayew (Ghana), Isak (Sweden), Kubo (Japan), Çalhanoğlu and Aktürkoğlu (Turkey). Cheaper; if the nation pulls off a run, the upgrade hands you a monster card on the cheap.

As always, **if you want them, buy early**, before the World Cup results push up the prices of the "right" cards.

> ⚠️ **On the market:** a new team launch moves the market a lot. Favourites' cards already cost more from the start; outsiders are the bargain if you trust their World Cup run.

## Summary

> **✓ DO**
> — Note the time: Team 2 in packs today at 6 PM UK, for one week
> — Back starters from nations you believe will go deep (more upgrades)
> — Buy the cards you want early, before results push prices up
> — Consider an outsider (Ghana, Japan, Turkey) as a low-cost gamble
>
> **✕ DON'T**
> — Overpay for a star without weighing the draw and the nation's level
> — Spread across the whole Team 2: pick 1-2 cards and follow their World Cup
> — Wait too long: after the first wins the right cards spike`,
    },
  },
  {
    slug: "path-to-glory-mondiale-upgrade-fc26",
    title: "Path to Glory e il Mondiale: come salgono le carte e su chi puntare",
    description:
      "Il Mondiale 2026 parte oggi e in EA FC 26 accende gli upgrade Path to Glory: come funzionano (+1 OVR a turno), su chi puntare e quando comprare.",
    category: "Guida",
    date: "2026-06-11",
    dateLabel: "11 Giugno 2026",
    readingTime: "6 min",
    badge: "GUIDA",
    heroImage: "/img/articles/path-to-glory-mondiale-upgrade-fc26-hero.jpg",
    heroAlt:
      "Carta Path to Glory in stile EA FC con frecce di upgrade verdi e il trofeo del Mondiale: il viaggio verso la gloria",
    excerpt:
      "Il Mondiale parte oggi e accende gli upgrade Path to Glory: +1 OVR a ogni turno, fino a 3. Come funziona, su chi puntare e quando comprare.",
    body: `Ci siamo: il **Mondiale 2026** (USA, Canada e Messico) parte **oggi**, e in Ultimate Team non è solo un evento da spettatore. È il momento in cui le carte **Path to Glory** iniziano a salire davvero: più la nazionale va avanti nel torneo vero, più la carta si potenzia. Ti spiego come funziona, su chi conviene puntare e gli errori da non fare.

## Come funzionano gli upgrade Path to Glory

Le carte **Path to Glory** (PTG) sono legate alle nazionali del Mondiale. Il meccanismo è semplice e bellissimo:

- ogni volta che la nazionale del giocatore **supera un turno** nel Mondiale reale, la carta riceve un **upgrade di +1 overall**;
- gli upgrade sono **fino a 3** in totale (es. una 96 può arrivare fino a 99);
- si applicano **in automatico** alla carta che hai nel club, senza che tu faccia nulla.

Tradotto: stai facendo trading non solo sulla carta, ma sul **percorso della nazionale nel torneo**. Se punti sul cavallo giusto, ti ritrovi in rosa una carta che cresce da sola partita dopo partita.

> 💡 **Perché è speciale:** è uno dei pochi casi in cui il calcio vero e Ultimate Team viaggiano insieme. Ogni risultato del Mondiale muove le tue carte (e il mercato).

![Una carta Path to Glory che sale di overall da 96 a 99 con la barra di avanzamento](/img/articles/path-to-glory-mondiale-upgrade-fc26-1.jpg)

## Su chi puntare: il Team 1

Il primo team Path to Glory è già in gioco. I nomi grossi:

- **Vinícius Júnior** (Brasile), il Brasile è sempre tra i favoriti: tante chance di upgrade.
- **Jamal Musiala** (Germania), nazionale solida, di solito arriva in fondo.
- **Bukayo Saka** (Inghilterra), un'altra big che punta lontano.
- **Christian Pulisic** (USA), padroni di casa: spinta del pubblico e girone abbordabile.
- **Raúl Jiménez** (Messico), anche il Messico gioca in casa.
- **James Rodríguez** (Colombia), il numero 10 colombiano, al debutto su FC 26.

La logica è una: **più credi che la nazionale vada avanti, più upgrade incassi**. Le carte delle nazionali favorite (Brasile, Inghilterra, Germania) hanno il potenziale di arrivare al cap; gli outsider costano meno ma rischi che si fermino al girone.

> ⚠️ **Sul mercato:** le carte PTG delle nazionali forti tendono a costare di più già adesso, perché tutti scommettono sull'upgrade. Se vuoi comprarle, **conviene farlo prima** che la nazionale vinca la prima partita: dopo i risultati il prezzo sale.

![Tabellone del Mondiale fatto di carte Path to Glory che avanzano verso il trofeo](/img/articles/path-to-glory-mondiale-upgrade-fc26-2.jpg)

## La strategia: rischio e ricompensa

Due modi di giocartela:

1. **Sicurezza:** punta su una nazionale top (Brasile, Francia, Inghilterra, Germania, Spagna). Paghi di più, ma le probabilità di 2-3 upgrade sono alte.
2. **Scommessa:** prendi una carta di un outsider che secondo te può sorprendere. Costa poco; se la nazionale fa il colpo, l'upgrade ti regala una carta fortissima a prezzo basso.

In entrambi i casi, **il momento per comprare è ora**, prima che il torneo entri nel vivo. Una carta che ha già incassato un upgrade costa di più di una ancora "a zero turni".

> ✔ **Mossa intelligente:** se hai in rosa un giocatore PTG di una nazionale che gioca oggi o domani, tienilo: l'upgrade è gratis e automatico. Vendere proprio prima di una partita vinta è l'errore classico.

## Domani arriva il Team 2

E non è finita: il **Path to Glory Team 2 esce domani, 12 giugno**, con altri nomi pesanti (tra i leak: Bellingham, Wirtz, Musiala, Çalhanoğlu). Quindi prima di spendere tutto sul Team 1, valuta: tra 24 ore avrai altre opzioni, magari un giocatore di una nazionale che ti convince di più.

## Riepilogo

> **✓ DA FARE**
> — Capire il meccanismo: +1 overall a ogni turno superato, fino a 3 upgrade, automatici
> — Puntare su nazionali che credi vadano lontano (più upgrade)
> — Comprare ORA, prima che i risultati facciano salire i prezzi
> — Tenere le carte PTG di nazionali che giocano: l'upgrade è gratis
>
> **✕ DA EVITARE**
> — Vendere una carta PTG proprio prima di una partita che la nazionale può vincere
> — Spendere tutto sul Team 1 dimenticando che il Team 2 esce domani
> — Pagare caro una carta che ha già preso gli upgrade
> — Puntare su un outsider come fosse sicuro: è una scommessa, trattala come tale`,
    en: {
      title: "Path to Glory & the World Cup: How Cards Climb and Who to Back",
      description:
        "The 2026 World Cup kicks off today and lights up EA FC 26's Path to Glory upgrades: how they work (+1 OVR per round), who to back and when to buy.",
      excerpt:
        "The World Cup starts today and triggers Path to Glory upgrades: +1 OVR per round, up to 3. How it works, who to back and when to buy.",
      category: "Guide",
      dateLabel: "11 June 2026",
      heroAlt:
        "Path to Glory card in EA FC style with green upgrade arrows and the World Cup trophy: the road to glory",
      body: `Here we go: the **2026 World Cup** (USA, Canada and Mexico) kicks off **today**, and in Ultimate Team it's not just a spectator event. This is when **Path to Glory** cards really start to climb: the further a nation goes in the real tournament, the more the card upgrades. Here's how it works, who's worth backing and the mistakes to avoid.

## How Path to Glory Upgrades Work

**Path to Glory** (PTG) cards are tied to the World Cup nations. The mechanic is simple and brilliant:

- every time the player's nation **advances a round** in the real World Cup, the card gets a **+1 overall upgrade**;
- there are **up to 3** upgrades in total (e.g. a 96 can climb all the way to 99);
- they apply **automatically** to the card in your club, no input needed.

Translated: you're trading not just the card, but the **nation's run in the tournament**. Back the right horse and you've got a card in your squad that grows on its own, match after match.

> 💡 **Why it's special:** it's one of the few cases where real football and Ultimate Team move together. Every World Cup result shifts your cards (and the market).

![A Path to Glory card climbing from 96 to 99 overall with a progress bar](/img/articles/path-to-glory-mondiale-upgrade-fc26-1.jpg)

## Who to Back: Team 1

The first Path to Glory team is already live. The big names:

- **Vinícius Júnior** (Brazil), Brazil are always among the favourites: plenty of upgrade chances.
- **Jamal Musiala** (Germany), a solid nation that usually goes deep.
- **Bukayo Saka** (England), another big side aiming far.
- **Christian Pulisic** (USA), hosts: home crowd and a manageable group.
- **Raúl Jiménez** (Mexico), Mexico are at home too.
- **James Rodríguez** (Colombia), Colombia's number 10, on his FC 26 debut.

The logic is one: **the further you think the nation goes, the more upgrades you bank**. Cards from the favourites (Brazil, England, Germany) have the potential to hit the cap; outsiders are cheaper but you risk them bowing out in the group stage.

> ⚠️ **On the market:** PTG cards from strong nations already cost more right now, because everyone's betting on the upgrade. If you want them, **buy before** the nation wins its first game: prices rise after results.

![A World Cup bracket made of Path to Glory cards advancing toward the trophy](/img/articles/path-to-glory-mondiale-upgrade-fc26-2.jpg)

## The Strategy: Risk and Reward

Two ways to play it:

1. **Safe:** back a top nation (Brazil, France, England, Germany, Spain). You pay more, but the odds of 2-3 upgrades are high.
2. **Gamble:** grab a card from an outsider you think can surprise. It's cheap; if the nation pulls it off, the upgrade hands you a monster card at a low price.

Either way, **the time to buy is now**, before the tournament heats up. A card that's already banked an upgrade costs more than one still on zero rounds.

> ✔ **Smart move:** if you've got a PTG player from a nation playing today or tomorrow, hold them: the upgrade is free and automatic. Selling right before a win is the classic mistake.

## Team 2 Lands Tomorrow

And it's not over: **Path to Glory Team 2 drops tomorrow, June 12**, with more heavy names (leaks include Bellingham, Wirtz, Musiala, Çalhanoğlu). So before you spend everything on Team 1, think about it: in 24 hours you'll have more options, maybe a player from a nation you fancy more.

## Summary

> **✓ DO**
> — Get the mechanic: +1 overall per round advanced, up to 3 upgrades, automatic
> — Back nations you believe will go deep (more upgrades)
> — Buy NOW, before results push prices up
> — Hold PTG cards from nations that are playing: the upgrade is free
>
> **✕ DON'T**
> — Sell a PTG card right before a game its nation can win
> — Spend everything on Team 1 forgetting Team 2 drops tomorrow
> — Overpay for a card that's already taken its upgrades
> — Treat an outsider bet as a sure thing: it's a gamble, play it like one`,
    },
  },
  {
    slug: "putellas-end-of-an-era-fc26",
    title: "Putellas End of an Era FC 26: la carta tributo 96, stats ufficiali",
    description:
      "FUT Sheriff ha leakato la SBC End of an Era di Alexia Putellas in EA FC 26: stats ufficiali 96 CM, cosa fa la carta e l'ondata di EOAE in arrivo.",
    category: "SBC",
    date: "2026-06-10",
    dateLabel: "10 Giugno 2026",
    readingTime: "5 min",
    badge: "LEAK",
    heroImage: "/img/articles/putellas-end-of-an-era-fc26-hero.jpg",
    heroAlt:
      "Carta End of an Era di Putellas in stile EA FC: una centrocampista che alza un trofeo tra schegge viola e luce dorata",
    excerpt:
      "Putellas End of an Era leakata: stats ufficiali 96 CM (96 DRI, 95 PAS, 89 DEF), 4 PlayStyle+, più tutta l'ondata di SBC EOAE in arrivo.",
    body: `FUT Sheriff ha sganciato una delle carte più emozionanti di questo EA FC 26: la **Alexia Putellas End of an Era**, un tributo da 96 alla regista che ha appena chiuso la sua era al Barcellona. Le stat sono ufficiali, e sono da regista totale. Ti spiego cos'è, quanto è forte e cosa aspettarti dalla SBC.

## Cos'è una carta End of an Era

Le **End of an Era** (EOAE) sono carte speciali che celebrano un giocatore che chiude un capitolo importante: lascia il club dopo anni, oppure si avvicina alla fine della carriera. Di solito arrivano come **SBC** (le sfide creazione rosa) ed escono nella fase finale della stagione di Ultimate Team, quando EA omaggia le leggende. Sono carte da collezione, spesso non scambiabili, pensate più per il cuore (e per la rosa) che per il trading.

## Putellas EOAE: le stat ufficiali

![Carta End of an Era di Putellas in stile FUT: 96 a centrocampo con quattro PlayStyle+](/img/articles/putellas-end-of-an-era-fc26-1.jpg)

FUT Sheriff l'ha mostrata con la dicitura **OFFICIAL STATS**. Ecco i numeri:

- **96 OVR, centrocampista centrale (CM)**, Spagna, Liga F, Barcellona
- **PAC 91 · SHO 95 · PAS 95 · DRI 96 · DEF 89 · PHY 88**
- **4 PlayStyle+**

È il profilo della **regista totale**: 96 di dribbling e 95 di passaggio per dettare il gioco, 95 al tiro per andare in gol da fuori, e una difesa da 89 che per un centrocampo è roba seria (recupera palloni e regge il pressing). Con 4 PlayStyle+ può fare la differenza in mezzo al campo in tutte le fasi.

> 💡 **Perché è speciale:** un CM con dribbling 96, passaggio 95 e difesa 89 è un profilo completo, raro da trovare in un'unica carta. Per chi gioca con la costruzione dal basso e il possesso, è oro.

## Una carta che è un addio

Il senso dell'End of an Era qui è forte: **Putellas ha lasciato il Barcellona dopo 14 stagioni**, da due volte Pallone d'Oro e simbolo del calcio femminile moderno. La carta tributo arriva proprio per chiudere quel capitolo blaugrana. È uno di quei contenuti che vanno oltre il rating: chi segue il calcio femminile, o chi vuole una leggenda in rosa, qui ha pane per i suoi denti.

## Non è sola: l'ondata End of an Era

![Schermata SBC in stile Ultimate Team con una squadra di carte End of an Era](/img/articles/putellas-end-of-an-era-fc26-2.jpg)

La Putellas non è un caso isolato. In questa fase sono leakate diverse **EOAE** in arrivo come SBC, tra cui nomi grossi: **Salah** (la più alta, intorno al 95), **Bernardo Silva**, **John Stones**, **Griezmann**, **Robertson**, **Goretzka**, e un altro tributo blaugrana, **Jordi Alba**. Tradotto: siamo nella stagione degli addii, e nelle prossime settimane di SBC ne vedremo parecchie.

> ⚠️ **Sul mercato:** le ondate di SBC EOAE bruciano tanto **fodder** (le carte da scambio per completare le sfide). Se prevedi di farne più di una, tieni d'occhio i prezzi degli 84-88: tendono a salire quando escono SBC pesanti una dietro l'altra.

## Quanto costa e conviene farla?

Qui serve onestà: **requisiti e costo della SBC non sono ancora stati svelati**. Appena escono aggiorniamo. In generale, le End of an Era sono SBC da collezione, non scambiabili, da valutare su due cose:

1. **ti serve per la rosa?** Un CM da 96 con questo profilo è utilissimo in mezzo al campo;
2. **la vuoi per il valore affettivo o da collezione?** Per i fan è un pezzo da tenere.

Se la SBC sarà cara (tante rose), valuta se quel CM ti cambia davvero la squadra rispetto ad alternative più economiche sul mercato.

> ✔ **Da tenere d'occhio:** appena EA pubblica la SBC, controlla il costo in coins, la scadenza e se è ripetibile. Le EOAE di solito sono uno-e-via.

## Riepilogo

> **✓ DA FARE**
> — Segnarti le stat: 96 CM, PAC 91 / SHO 95 / PAS 95 / DRI 96 / DEF 89 / PHY 88, 4 PlayStyle+
> — Valutarla come regista totale per la costruzione dal basso e il possesso
> — Tenere da parte fodder 84-88: in questa fase escono tante SBC EOAE
> — Aspettare i requisiti ufficiali prima di decidere
>
> **✕ DA EVITARE**
> — Dare per certi costo e requisiti: non sono ancora usciti (è un leak sulle stat)
> — Bruciare tutto il fodder sulla prima EOAE se ne vuoi fare altre
> — Farla solo per l'hype se non ti serve un CM e non sei un collezionista`,
    en: {
      title: "Putellas End of an Era FC 26: the 96 Tribute Card, Official Stats",
      description:
        "FUT Sheriff leaked Alexia Putellas' End of an Era SBC in EA FC 26: official 96 CM stats, what the card does and the wider EOAE wave to come.",
      excerpt:
        "Putellas End of an Era leaked: official 96 CM stats (96 DRI, 95 PAS, 89 DEF), 4 PlayStyle+, plus the whole EOAE SBC wave coming next.",
      category: "SBC",
      dateLabel: "10 June 2026",
      heroAlt:
        "Putellas End of an Era card in EA FC style: a midfielder lifting a trophy among purple shards and golden light",
      body: `FUT Sheriff has dropped one of the most emotional cards of this EA FC 26: the **Alexia Putellas End of an Era**, a 96-rated tribute to the playmaker who's just closed her era at Barcelona. The stats are official, and they're pure midfield general. Here's what it is, how strong it is and what to expect from the SBC.

## What an End of an Era Card Is

**End of an Era** (EOAE) cards celebrate a player closing an important chapter: leaving a club after years, or nearing the end of their career. They usually arrive as **SBCs** (Squad Building Challenges) in the final stretch of the Ultimate Team season, when EA pays tribute to the legends. They're collector cards, often untradeable, built more for the heart (and your squad) than for trading.

## Putellas EOAE: the Official Stats

![Putellas End of an Era card in FUT style: a 96-rated central midfielder with four PlayStyle+](/img/articles/putellas-end-of-an-era-fc26-1.jpg)

FUT Sheriff showed it off with the **OFFICIAL STATS** tag. Here are the numbers:

- **96 OVR, central midfielder (CM)**, Spain, Liga F, Barcelona
- **PAC 91 · SHO 95 · PAS 95 · DRI 96 · DEF 89 · PHY 88**
- **4 PlayStyle+**

This is the **complete midfield general**: 96 dribbling and 95 passing to dictate the game, 95 shooting to score from range, and an 89 defending that's genuinely serious for a midfielder (wins the ball, holds up under pressure). With 4 PlayStyle+ she can swing the midfield in every phase.

> 💡 **Why it's special:** a CM with 96 dribbling, 95 passing and 89 defending is a complete profile, rare to find on a single card. If you play possession football and build from the back, this is gold.

## A Card That's a Goodbye

The End of an Era meaning hits hard here: **Putellas left Barcelona after 14 seasons**, a two-time Ballon d'Or winner and a symbol of the modern women's game. The tribute card lands exactly to close that Blaugrana chapter. It's the kind of content that goes beyond the rating: if you follow the women's game, or want a legend in your squad, this one's for you.

## She's Not Alone: the End of an Era Wave

![Ultimate Team style SBC screen with a full squad of End of an Era cards](/img/articles/putellas-end-of-an-era-fc26-2.jpg)

Putellas isn't a one-off. Several **EOAE** cards have leaked as upcoming SBCs, including big names: **Salah** (the highest, around 95), **Bernardo Silva**, **John Stones**, **Griezmann**, **Robertson**, **Goretzka**, and another Blaugrana tribute, **Jordi Alba**. Translated: we're in goodbye season, and the next few weeks of SBCs will be packed with them.

> ⚠️ **On the market:** EOAE SBC waves burn a lot of **fodder** (the cards you use to complete challenges). If you plan to do more than one, keep an eye on 84-88 prices: they tend to rise when heavy SBCs drop back to back.

## How Much Does It Cost & Is It Worth It?

Time for honesty: the **SBC requirements and cost haven't been revealed yet**. We'll update as soon as they're out. In general, End of an Era cards are collector SBCs, untradeable, worth weighing on two things:

1. **do you need it for your squad?** A 96 CM with this profile is hugely useful in midfield;
2. **do you want it for the sentiment or the collection?** For fans it's a keeper.

If the SBC turns out expensive (lots of squads), think about whether that CM really changes your team versus cheaper alternatives on the market.

> ✔ **Keep an eye out:** as soon as EA posts the SBC, check the coin cost, the expiry and whether it's repeatable. EOAE cards are usually one-and-done.

## Summary

> **✓ DO**
> — Note the stats: 96 CM, PAC 91 / SHO 95 / PAS 95 / DRI 96 / DEF 89 / PHY 88, 4 PlayStyle+
> — Consider her as a complete playmaker for possession and build-up
> — Save 84-88 fodder: lots of EOAE SBCs are dropping in this window
> — Wait for the official requirements before deciding
>
> **✕ DON'T**
> — Treat the cost and requirements as confirmed: they're not out yet (this is a stats leak)
> — Burn all your fodder on the first EOAE if you want to do others
> — Do it just for the hype if you don't need a CM and aren't a collector`,
    },
  },
  {
    slug: "evo-gettoni-week1-fc26",
    title: "EA FC 26: i nuovi EVO da fare e l'ultimo giorno per i gettoni",
    description:
      "I nuovi EVO di EA FC 26 (Continental Cannon, Final Preparations), perché oggi è l'ultimo giorno per i gettoni Week 1 e come conservarli per la prossima.",
    category: "EVO",
    date: "2026-06-10",
    dateLabel: "10 Giugno 2026",
    readingTime: "7 min",
    badge: "GUIDA",
    heroImage: "/img/articles/evo-gettoni-week1-fc26-hero.jpg",
    heroAlt:
      "Schermata EVO in stile EA FC Ultimate Team: una carta FUT che sale di statistiche tra monete dorate e icone PlayStyle+",
    excerpt:
      "Continental Cannon, Final Preparations e Free Kick Mastery: quali EVO valgono. Più la strategia gettoni Week 1 prima del reset di domani.",
    body: `Giornata densa su EA FC 26. Da una parte è l'ultimo giorno per macinare i gettoni della Week 1 prima del reset, dall'altra stanno uscendo nuovi EVO interessanti, con un pezzo grosso in arrivo venerdì. Ti spiego cosa conta davvero e cosa fare oggi, senza perdere tempo (e gettoni).

## Ultimo giorno per i gettoni Week 1

Oggi è l'ultimo giorno utile per accumulare i gettoni della prima settimana: il limite settimanale è di **1000 gettoni** e si azzera domani, ai Rivals Rewards. Se vuoi arrivare in fondo, oggi tocca giocare: evento Live, Rush e Squad Battles danno gettoni, quindi è la giornata da sfruttare.

C'è però un dettaglio che ha fatto storcere il naso a tutti: EA ha tolto dallo store i due EVO premio più ghiotti. Il **Main Event**, quello che porta Neymar a 97 con 97 di passo e 97 al tiro, e il **Gold Standard** da 500 gettoni, che dà il design National Pride da personalizzare con i tuoi PlayStyle+. EA ha detto solo che torneranno "più avanti", senza spiegare perché.

Il problema è di tempismo: con quei premi spariti, chi sta grindando si ritroverà presto fino a **2000 gettoni** da spendere per il Main Event EVO, forse già da domani. Se quei premi non rientrano in tempo, è lecito aspettarsi un po' di frustrazione.

![Gettoni FUT con conto alla rovescia e scala premi: l'ultimo giorno per accumulare i token Week 1](/img/articles/evo-gettoni-week1-fc26-1.jpg)

> ⚠️ **Sul reset:** sia lo store settimanale sia lo store Champions si azzerano domani ai Rivals Rewards. Controlla cosa ti serve davvero prima che cambi tutto.

## Conservare i gettoni: la strategia furba

La cosa più importante da sapere: i gettoni si portano avanti, puoi tenerli per la Week 2 e partire avvantaggiato.

Occhio però a non sprecarli contro il tetto dei 1000. Esempio concreto: se sei a 830 gettoni e riscatti un premio da 400, te ne contano solo **170** (quelli che ti portano a 1000), gli altri 230 vanno persi. Se sei vicino al limite, tipo a 980, conviene **non** riscattare subito quel premio Rivals o Squad Battles: lascialo lì e prendilo la settimana prossima, così i 300 o 400 gettoni interi finiscono nella Week 2 invece di bruciarsi.

Lo stesso vale per i gettoni Champions: puoi metterne da parte un bel po' (c'è chi ne tiene 100 in vista delle ricompense della prossima settimana). Non si azzerano: il limite settimanale riparte da zero, ma i gettoni restano.

> 💡 **Perché è furbo:** se punti ai 1000 gettoni, non bruciare l'eccesso oggi. Portare i premi non riscattati nella settimana nuova ti fa arrivare al traguardo molto più facilmente.

## I nuovi EVO: Final Preparations e Free Kick Mastery

Ieri sono usciti due EVO gratis, molto diversi tra loro.

**Final Preparations** è quello che interessa a tutti: +2 a ogni statistica di base, **5 stelle di skill** e **5 stelle di piede debole**, con tetto a 90 di overall. C'è da aspettare un paio di giorni per completarlo, ma il risultato è una carta 5★/5★ con statistiche niente male. Tanti lo stanno usando per costruire attaccanti con 95 in passo, tiro, passaggio e dribbling. È perfetto come EVO di chiusura di una catena, o come base da far evolvere ancora.

**Free Kick Mastery** è molto più di nicchia. È gratis e ripetibile due volte, porta la precisione sui calci piazzati fino a 99 (se parti da almeno 79) e regala il PlayStyle+ Palla Inattiva, con un piccolo boost al tiro. Il punto è che alza l'overall di +1, quindi è più un EVO da catena. Ha senso solo se ci tieni davvero a Palla Inattiva+ o vuoi uno specialista delle punizioni: altrimenti occupa uno slot PlayStyle+ prezioso per poco.

> ⚠️ **Attenzione agli slot:** Free Kick Mastery "consuma" un PlayStyle+ importante. Se non punti alle punizioni, lascia perdere e tieni lo slot per qualcosa di più utile.

## Continental Cannon: l'EVO obiettivo da non perdere

![Concept dell'EVO Continental Cannon: tiro potentissimo, statistica SHO a 99 e PlayStyle+ Power Shot](/img/articles/evo-gettoni-week1-fc26-2.jpg)

Questo è il pezzo forte, e arriva venerdì. Si chiama **Continental Cannon** ed è un EVO **obiettivo**, non un premio a scelta: lo prendono tutti semplicemente giocando con certi giocatori. Nessun dilemma "questo o quello", è per chiunque.

I numeri sono assurdi: carta fino a **91 di overall**, **3 PlayStyle+** e un boost al tiro enorme, con potenza di tiro, compostezza e finalizzazione che salgono fino a **96**, più il piede debole a 5 stelle. La cosa migliore: **non alza l'overall** della carta. Tradotto, è l'EVO perfetto per le catene e per spremere il tiro senza mandare fuori scala il rating.

E qui torna Neymar, la carta del momento. Se lo tieni a 91 di overall (ha la posizione da attaccante), questo EVO gli calza: 96 al tiro è un upgrade pazzesco partendo da 91 o 92. L'unica accortezza: se invece hai in programma di metterlo nel Main Event EVO da 2000 gettoni (quello da 97 al tiro), non ha senso fare entrambi, vai di 97 e basta. Scegline uno.

> 💡 **Perché è speciale:** è un EVO obiettivo gratuito che non tocca l'overall, quindi lo puoi mettere su mezza rosa per alzare il tiro. Roba che in questo gioco non capitava da un po'.

## Uno sguardo veloce al mercato

Due parole sul mercato, perché si muove parecchio.

Le carte TOTS sono richieste come fodder e viaggiano sui **35.000 crediti**: il fodder in generale tiene bene, con i 90 sugli 11-12.000, gli 89 sopra i 4.000 e perfino gli 88 vicini ai 2.000.

Le carte **Path to Glory**, invece, stanno scendendo. Due motivi: si chiude la Weekend League (finiscono i pacchetti scambiabili che le immettevano sul mercato) e diverse di queste carte vengono usate come "coin transfer", il che ne abbassa artificialmente il prezzo. Niente panico da vendita: queste carte sono un investimento a lungo termine, sono rare, sono live e si aggiorneranno. Chi le ha (un De Bruyne, un Pulisic, un Dias) fa bene a tenerle.

Sul fronte opposto, le carte dei vincitori di Champions League stanno volando: roba super rara che ogni giorno sale. E il trading classico, comprare basso e vendere alto, continua a funzionare benissimo.

> 💡 **SBC da non perdere:** c'è un player pick "uno di tre" a tema vincitori UEFA e TOTS, da sole 3 rose (87, 88, 89), in cui possono uscire le Road to the Final 96 e le TOTS 93+. Le probabilità del colpo grosso sono basse, ma costa poco, è divertente e non si rigenera (è uno-e-via): vale la pena farlo, fosse solo per il gusto di provarci.

> ⚠️ **Oggi (mercoledì):** come durante il TOTS, è molto probabile un pacchetto o un player pick Path to Glory garantito. E siamo a un giorno dalla modalità Mondiale: occhio a un possibile SBC pre-Mondiale e alle sfide Showdown, che hanno il tempo che scorre.

## Riepilogo

> **✓ DA FARE**
> • Sfruttare oggi (Live, Rush, Squad Battles) per chiudere i gettoni Week 1 prima del reset di domani
> • Conservare i gettoni per la Week 2: non bruciare l'eccesso oltre il tetto dei 1000
> • Fare Final Preparations per una carta 5★/5★ con +2 ovunque (ottimo fine catena)
> • Tenersi pronti al Continental Cannon di venerdì: gratis, +3 PlayStyle+, fino a 96 al tiro, non alza l'overall
> • Tenere le carte Path to Glory: è un hold a lungo termine, niente panic sell
>
> **✕ DA EVITARE**
> • Riscattare un premio gettoni quando sei vicino a 1000: l'eccesso va perso
> • Fare Free Kick Mastery se non ti serve Palla Inattiva+: spreca uno slot PlayStyle+
> • Mettere Neymar sia nel Continental Cannon sia nel Main Event EVO: scegline uno
> • Vendere in panico le Path to Glory solo perché sono scese`,
    en: {
      title: "EA FC 26: The New EVOs to Do & the Last Day for Week 1 Tokens",
      description:
        "The new EA FC 26 EVOs (Continental Cannon, Final Preparations), why today is the last day to grind Week 1 tokens and how to hoard them for next week.",
      excerpt:
        "Continental Cannon, Final Preparations and Free Kick Mastery: which EVOs are worth it, plus the Week 1 token strategy before tomorrow's reset.",
      category: "EVO",
      dateLabel: "10 June 2026",
      heroAlt:
        "EA FC Ultimate Team style EVO screen: a FUT card climbing in stats among golden coins and PlayStyle+ icons",
      body: `Busy day on EA FC 26. On one side it's the last day to grind your Week 1 tokens before the reset, on the other there are fresh EVOs dropping, with a big one landing Friday. Let me break down what actually matters and what to do today, without wasting time (or tokens).

## Last Day for Week 1 Tokens

Today is your final chance to stack up first-week tokens: the weekly limit is **1000 tokens** and it resets tomorrow at Rivals Rewards. If you want to max it out, today means playing: the Live event, Rush and Squad Battles all hand out tokens, so this is the day to grind.

There's one thing that's annoyed everyone though: EA pulled the two juiciest reward EVOs from the store. The **Main Event**, the one that takes Neymar to a 97 with 97 pace and 97 shooting, and the **Gold Standard** at 500 tokens, which gives the National Pride design you customise with your own PlayStyle+. EA only said they'll be back "at a later time", with no reason given.

The problem is the timing: with those rewards gone, anyone grinding will soon be sitting on up to **2000 tokens** to spend on the Main Event EVO, maybe as soon as tomorrow. If those rewards aren't back in time, expect some frustration.

![FUT tokens with a countdown and reward ladder: the last day to stack up Week 1 tokens](/img/articles/evo-gettoni-week1-fc26-1.jpg)

> ⚠️ **On the reset:** both the weekly store and the Champions store reset tomorrow at Rivals Rewards. Check what you actually need before everything swaps over.

## Hoard Your Tokens: the Smart Play

The key thing to know: tokens carry over, you can take them into Week 2 and start ahead.

But be careful not to waste them against the 1000 cap. Concrete example: if you're on 830 tokens and claim a 400 reward, only **170** of them count (the ones that get you to 1000), the other 230 are gone. If you're near the limit, say on 980, it's better **not** to claim that Rivals or Squad Battles reward right now: leave it and grab it next week, so the full 300 or 400 tokens land in Week 2 instead of burning.

Same goes for Champs tokens: you can stash a good chunk (some people are saving 100 ahead of next week's rewards). They don't reset: the weekly limit starts from zero again, but the tokens stay.

> 💡 **Why it's smart:** if you're chasing 1000 tokens, don't burn the overflow today. Carrying unclaimed rewards into the new week gets you to the finish line far more easily.

## The New EVOs: Final Preparations and Free Kick Mastery

Two free EVOs dropped yesterday, very different from each other.

**Final Preparations** is the one everyone's into: +2 to every base stat, **five-star skills** and a **five-star weak foot**, capped at 90 overall. You have to wait a couple of days to finish it, but the payoff is a 5★/5★ card with some seriously nice stats. A lot of people are using it to build attackers with 95 in pace, shooting, passing and dribbling. It's perfect as a chain-ending EVO, or as a base to evolve further.

**Free Kick Mastery** is far more niche. It's free and repeatable twice, takes free kick accuracy up to 99 (if you start from at least 79) and gives the Dead Ball+ PlayStyle, with a small shooting boost. The catch is it bumps the overall by +1, so it's more of a chain evo. It only makes sense if you genuinely want Dead Ball+ or a free-kick specialist: otherwise it eats an important PlayStyle+ slot for very little.

> ⚠️ **Mind the slots:** Free Kick Mastery "uses up" an important PlayStyle+. If you're not after free kicks, skip it and save the slot for something more useful.

## Continental Cannon: the Objective EVO Not to Miss

![Continental Cannon EVO concept: a huge shot, the SHO stat at 99 and the Power Shot+ PlayStyle](/img/articles/evo-gettoni-week1-fc26-2.jpg)

This is the big one, and it lands Friday. It's called **Continental Cannon** and it's an **objective** EVO, not a reward choice: everyone gets it just by playing with certain players. No "this or that" dilemma, it's for everyone.

The numbers are ridiculous: a card up to **91 overall**, **3 PlayStyle+** and a massive shooting boost, with shot power, composure and finishing climbing to **96**, plus a five-star weak foot. The best part: it **doesn't raise the overall**. Translated, it's the perfect EVO for chains and for cranking up shooting without sending the rating out of range.

And here comes Neymar, the card of the moment. If you keep him at 91 overall (he has the striker position), this EVO fits him: 96 shooting is an insane upgrade from 91 or 92. The one thing to watch: if you're planning to put him in the 2000-token Main Event EVO (the 97 shooting one), there's no point doing both, just go 97 and be done. Pick one.

> 💡 **Why it's special:** it's a free objective EVO that doesn't touch the overall, so you can slap it on half your squad to boost shooting. That's the kind of content this game hasn't had for a while.

## A Quick Look at the Market

A couple of words on the market, because it's moving a lot.

TOTS cards are in demand as fodder and are sitting around **35,000 coins**: fodder in general is holding up well, with 90s at 11-12,000, 89s above 4,000 and even 88s near 2,000.

**Path to Glory** cards, on the other hand, are slipping. Two reasons: Weekend League is wrapping up (the tradeable packs that fed them onto the market are ending) and several of these cards are being used as "coin transfer" cards, which drags their price down artificially. No panic selling: these are a long-term investment, they're rare, they're live and they'll upgrade. If you're holding (a De Bruyne, a Pulisic, a Dias) you're right to sit tight.

On the flip side, the Champions League winner cards are flying: super rare stuff that climbs every day. And classic trading, buy low and sell high, keeps working a treat.

> 💡 **SBC not to miss:** there's a "one of three" player pick built around UEFA winners and TOTS, just 3 squads (87, 88, 89), where the 96-rated Road to the Final cards and 93+ TOTS can drop. The odds of the big hit are low, but it's cheap, it's fun and it doesn't refresh (it's one-and-done): worth doing, if only for the thrill of trying.

> ⚠️ **Today (Wednesday):** like during TOTS, a guaranteed Path to Glory pack or player pick is very likely. And we're one day from the World Cup mode: keep an eye out for a possible pre-World Cup SBC and the Showdown challenges, which are time-sensitive.

## Summary

> **✓ DO**
> • Grind today (Live, Rush, Squad Battles) to finish your Week 1 tokens before tomorrow's reset
> • Hoard tokens for Week 2: don't burn the overflow past the 1000 cap
> • Do Final Preparations for a 5★/5★ card with +2 everywhere (great chain ender)
> • Get ready for Friday's Continental Cannon: free, +3 PlayStyle+, up to 96 shooting, no overall boost
> • Hold your Path to Glory cards: it's a long-term hold, no panic selling
>
> **✕ DON'T**
> • Claim a token reward when you're close to 1000: the overflow is lost
> • Do Free Kick Mastery if you don't need Dead Ball+: it wastes a PlayStyle+ slot
> • Put Neymar in both the Continental Cannon and the Main Event EVO: pick one
> • Panic sell your Path to Glory cards just because they've dropped`,
    },
  },
  {
    slug: "fut-champions-store-gettoni-fc26",
    title: "Store FUT Champions FC 26: come funziona e quali premi scegliere",
    description:
      "Come funziona lo store FUT Champions di EA FC 26: gettoni separati dai Rivals, premi per fascia, scambiabile o no e quando conviene conservare i token.",
    category: "Guida",
    date: "2026-06-10",
    dateLabel: "10 Giugno 2026",
    readingTime: "6 min",
    badge: "GUIDA",
    heroImage: "/img/articles/fut-champions-store-gettoni-fc26-hero.jpg",
    heroAlt:
      "Store FUT Champions di EA FC 26: gettoni e pacchetti su sfondo nero e oro",
    excerpt:
      "Store FUT Champions: gettoni a parte dai Rivals, premi per fascia (200→1000), scambiabile o no e quando conviene conservare i token invece di spenderli.",
    body: `Dopo lo store dei gettoni "normali" dei Rivals, è il turno dello **store FUT Champions**. Funziona in modo molto simile, ma ci sono un paio di cose che devi capire bene per non sprecare i tuoi token, soprattutto le **scadenze** e la scelta tra carte **scambiabili e non**. Ti spiego come muoverti.

## Due Store Separati: Champions e Rivals

La prima cosa da chiarire, perché genera confusione: i gettoni dello store Champions **sembrano identici** a quelli dei Rivals, ma sono **separati**. Hai due negozi distinti:

- lo **store settimanale** (Rivals, Live, Squad Battles, SBC e così via);
- lo **store FUT Champions**, alimentato dai gettoni che guadagni in Weekend League.

Oltre allo store, i premi a livelli della Weekend League ti danno comunque crediti, gettoni e, solo al **livello 1**, anche dei pacchetti e fino a 300.000 crediti. Dagli altri livelli arrivano principalmente crediti e gettoni, che poi spendi nello store.

## I Premi per Fascia: da 200 a 1000 Gettoni

Le ricompense vanno da **200 fino a 1000 gettoni**. Quest'anno EA ha cambiato approccio: i pacchetti hanno **meno carte ma di qualità più alta**. Tradotto: meno riempitivo, più sostanza. Ecco le fasce di questa settimana.

![Scala dei premi dello store a gettoni, dalle fasce basse alle alte](/img/articles/fut-champions-store-gettoni-fc26-1.jpg)

- **200 gettoni** → un pacchetto da 3 giocatori **92+ Path to Glory** (non scambiabile, max 2 a settimana). In alternativa, 4 oggetti giocatore **Path to Glory Squad 1 scambiabili**, senza limite di valutazione: questi puoi rivenderli.
- **300 gettoni** → un pick da 5, **93+ Path to Glory** (fino a 5 acquistabili, cioè 1500 gettoni in palio).
- **400 gettoni** → pacchi più corposi, intorno alle 50 carte, con pick e fodder garantito **85+/86+**. Ci sono versioni scambiabili e non, più un'opzione interessante: un **pick 2 di 8, 93+ Path to Glory** scambiabile.
- **600 gettoni** (≈ 10 vittorie) → carte **Orgoglio Nazionale** (tipo Dani Olmo) che puoi **buildare scegliendo tu i PlayStyle**, 3 PS oro e 8 PS base da personalizzare.

> 💡 **Riferimento vittorie → gettoni:** orientativamente 8 win valgono ~400 gettoni, 10 win ~600, 13 win ~1100. Per arrivare ai premi da 1000 servono prestazioni da 15 vittorie: se non ci arrivi, concentrati sulle fasce 200–400, che restano ottime.

Nelle fasce alte (**650+**) trovi i pacchetti migliori: il più ghiotto è un **14x Path to Glory 91+ con 4 garantiti 93+**. C'è anche un **Pick Icon 93+**, ma è più una questione di gusti, se non vai matto per le Icon, è skippabile.

## Scambiabile o Non Scambiabile?

Questa è la vera decisione dello store, più ancora di quale fascia scegliere.

![La scelta tra carte scambiabili e non scambiabili nello store a gettoni](/img/articles/fut-champions-store-gettoni-fc26-2.jpg)

- **Scambiabile:** puoi rivendere quello che packi sul mercato. Ottimo se cerchi coins o se vuoi monetizzare la fortuna.
- **Non scambiabile:** non rivendibile, ma spesso questi pacchetti **danno di più** a parità di gettoni.

Non esiste una scelta giusta in assoluto: dipende da cosa ti serve. Se vuoi costruire coins, vai sullo scambiabile. Se cerchi il colpo grosso da tenere in squadra, il non scambiabile di solito "scula" di più. Personalmente, quando voglio provare la fortuna preferisco il **non scambiabile**.

## Cosa Scade e Cosa No

Qui sta la differenza più importante rispetto allo store Rivals, ed è facile farsi fregare:

> ⚠️ **I gettoni NON scadono, i premi sì.** I gettoni puoi tenerli e spenderli le settimane successive. Ma molti **pacchetti dello store scadono** e vengono sostituiti la settimana dopo. E lo store Champions è più **dinamico** di quello Rivals: cambia più in fretta. Controlla sempre le scadenze prima di rimandare un acquisto.

Alcuni premi (specie gli oggetti estetici e i pacchettini minori da 25–50 gettoni) sono trascurabili: utili solo per smaltire gettoni avanzati dopo una combo, ma niente di cui preoccuparsi.

## Spendere o Conservare: la Strategia

Dato che i gettoni non scadono, hai due strade:

1. **Spendere ora** se i premi della settimana ti convincono.
2. **Conservare** per partire la settimana prossima con un tesoretto, se questa settimana non c'è niente che ti esalta.

La mossa intelligente è non bruciarli tutti per forza. Se hai, per esempio, 1100 gettoni, puoi prenderne uno da 1000 e **mettere da parte il resto** invece di forzare un secondo acquisto mediocre. Oppure puntare tutto su un singolo pacchetto top non scambiabile e sperare nel colpo. Valuta in base a quanto ti senti fortunato e a cosa ti serve davvero: coins o carte per la rosa.

## Riepilogo

> **✓ DA FARE**
> • Ricordare che store Champions e Rivals hanno gettoni separati
> • Decidere prima la cosa più importante: scambiabile (coins) o non scambiabile (di più)
> • Controllare le scadenze: lo store Champions cambia in fretta
> • Conservare i gettoni se i premi della settimana non convincono
> • Nelle fasce basse (200–400) c'è ottimo valore anche senza fare 15 win
>
> **✕ DA EVITARE**
> • Spendere tutti i gettoni per forza: meglio un tesoretto che un acquisto mediocre
> • Rimandare un pacchetto che sta per scadere pensando "tanto resta lì"
> • Inseguire il Pick Icon se non ti servono Icon: spesso è skippabile`,
    en: {
      title: "FUT Champions Store FC 26: How It Works & Which Rewards to Pick",
      description: "How the EA FC 26 FUT Champions store works: tokens separate from Rivals, rewards by tier, tradeable or untradeable, and when it's worth hoarding your tokens.",
      excerpt: "FUT Champions store: tokens kept apart from Rivals, rewards by tier (200→1000), tradeable or untradeable, and when hoarding tokens beats spending them.",
      category: "Guide",
      dateLabel: "10 June 2026",
      heroAlt: "EA FC 26 FUT Champions store: tokens and packs on a black and gold background",
      body: `After the "regular" Rivals token store, it's the **FUT Champions store**'s turn. It works much the same way, but there are a couple of things you really need to nail down so you don't waste your tokens, above all the **expiry dates** and the choice between **tradeable and untradeable** cards. Here's how to play it.

## Two Separate Stores: Champions and Rivals

First thing to clear up, because it causes confusion: the Champions store tokens **look identical** to the Rivals ones, but they're **separate**. You've got two distinct shops:

- the **weekly store** (Rivals, Live, Squad Battles, SBCs and so on);
- the **FUT Champions store**, fuelled by the tokens you grind out in Weekend League.

On top of the store, the Weekend League tiered rewards still hand you coins, tokens and, only at **rank 1**, packs as well, plus up to 300,000 coins. The other ranks mainly drop coins and tokens, which you then spend in the store.

## Rewards by Tier: from 200 to 1000 Tokens

Rewards run from **200 all the way to 1000 tokens**. This year EA switched things up: packs have **fewer cards but higher quality**. Translated: less filler, more substance. Here are this week's tiers.

![The token store reward ladder, from the lower tiers up to the top](/img/articles/fut-champions-store-gettoni-fc26-1.jpg)

- **200 tokens** → a 3-player **92+ Path to Glory** pack (untradeable, max 2 per week). Alternatively, 4 **tradeable Path to Glory Squad 1** player items with no rating cap: these you can flip on the market.
- **300 tokens** → a 5-player **93+ Path to Glory** player pick (up to 5 claimable, i.e. 1500 tokens on the table).
- **400 tokens** → chunkier packs, around 50 cards, with a pick and guaranteed **85+/86+ fodder**. There are tradeable and untradeable versions, plus a tasty option: a tradeable **2-of-8 93+ Path to Glory** pick.
- **600 tokens** (≈ 10 wins) → **National Pride** cards (think Dani Olmo) that you can **build by choosing your own PlayStyles**, 3 gold PS and 8 base PS to customise.

> 💡 **Wins → tokens reference:** roughly speaking 8 wins are worth ~400 tokens, 10 wins ~600, 13 wins ~1100. To reach the 1000-token rewards you need 15-win form: if you're not getting there, focus on the 200–400 tiers, which are still excellent.

In the higher tiers (**650+**) you'll find the best packs: the juiciest is a **14x Path to Glory 91+ with 4 guaranteed 93+**. There's also a **93+ Icon Pick**, but that's more down to taste, if you're not big on Icons, it's skippable.

## Tradeable or Untradeable?

This is the real decision in the store, even more than which tier to pick.

![The choice between tradeable and untradeable cards in the token store](/img/articles/fut-champions-store-gettoni-fc26-2.jpg)

- **Tradeable:** you can sell whatever you pack on the market. Great if you're after coins or want to cash in on a lucky pull.
- **Untradeable:** can't be sold on, but these packs often **give more** for the same token cost.

There's no universally right call: it depends on what you need. If you want to build coins, go tradeable. If you're chasing a big hit to keep in your squad, untradeable usually **pulls** better. Personally, when I want to roll the dice I prefer **untradeable**.

## What Expires and What Doesn't

This is the biggest difference from the Rivals store, and it's easy to get caught out:

> ⚠️ **Tokens DON'T expire, the rewards do.** You can hold tokens and spend them in later weeks. But a lot of **store packs expire** and get swapped out the following week. And the Champions store is more **dynamic** than the Rivals one: it changes faster. Always check the expiry dates before putting off a purchase.

Some rewards (especially cosmetic items and the smaller 25–50 token packs) are negligible: only useful for burning off leftover tokens after a combo, but nothing to lose sleep over.

## Spend or Hoard: the Strategy

Since tokens don't expire, you've got two routes:

1. **Spend now** if this week's rewards convince you.
2. **Hoard** to start next week with a stockpile, if there's nothing this week that excites you.

The smart move is not to blow them all just for the sake of it. If you've got, say, 1100 tokens, you can grab a 1000 one and **set the rest aside** instead of forcing a second mediocre purchase. Or go all in on a single top untradeable pack and pray for the hit. Weigh it up based on how lucky you feel and what you actually need: coins or cards for the squad.

## Summary

> **✓ DO**
> • Remember the Champions and Rivals stores have separate tokens
> • Decide the most important thing first: tradeable (coins) or untradeable (more value)
> • Check the expiry dates: the Champions store changes fast
> • Hoard your tokens if the week's rewards don't convince you
> • In the lower tiers (200–400) there's great value even without hitting 15 wins
>
> **✕ DON'T**
> • Spend every token just because: a stockpile beats a mediocre purchase
> • Put off a pack that's about to expire thinking "it'll stay there anyway"
> • Chase the Icon Pick if you don't need Icons: it's often skippable`,
    },
  },
  {
    slug: "path-to-glory-team-2-fc26",
    title: "Path to Glory Team 2 FC 26: i giocatori leakati e quando esce",
    description:
      "FUT Sheriff ha svelato i nomi del Path to Glory Team 2 di EA FC 26: da Marquinhos a Laporte. Quando esce, come funzionano gli upgrade e se vale i pacchetti.",
    category: "News",
    date: "2026-06-09",
    dateLabel: "9 Giugno 2026",
    readingTime: "6 min",
    badge: "LEAK",
    heroImage: "/img/articles/path-to-glory-team-2-fc26-hero.jpg",
    heroAlt:
      "Path to Glory Team 2 su EA FC 26: reveal di un giocatore in stile World Cup su sfondo verde e oro",
    excerpt:
      "FUT Sheriff svela il Path to Glory Team 2: da Marquinhos a Laporte. Quando esce, come funzionano gli upgrade World Cup e se vale aprire pacchetti.",
    body: `Il **Path to Glory Team 2** è alle porte e i primi nomi sono già in giro grazie ai leak di **FUT Sheriff**. È la seconda ondata della promo che apre il Festival of Football: carte legate al Mondiale che si potenziano da sole man mano che le nazionali avanzano. Marquinhos in copertina, ma la vera domanda è un'altra, **vale la pena risparmiare pacchetti per questo team?** Ti dico cosa sappiamo e come muoverti.

> ⚠️ **Attenzione:** nomi e statistiche qui sotto sono **leak e predizioni** (fonte FUT Sheriff), non ufficiali EA. Possono cambiare fino al rilascio. Niente è confermato finché non esce in gioco.

## I Giocatori Leakati del Team 2

Questi sono i nomi trapelati finora per il PTG Team 2:

![Schieramento di carte Path to Glory Team 2 in stile Ultimate Team](/img/articles/path-to-glory-team-2-fc26-1.jpg)

> ✔ **Difesa:** Marquinhos (Brasile), Laporte (Spagna), Martínez (Argentina), Antonee Robinson (Inghilterra)
> ✔ **Centrocampo:** Çalhanoğlu (Turchia), Xhaka (Svizzera), Kessié (Costa d'Avorio)
> ✔ **Attacco:** Isak (Svezia), Iñaki Williams (Spagna), Džeko (Bosnia), Aktürkoğlu (Turchia), Jordan Ayew (Ghana)

Il volto del team è **Marquinhos**, dato in copertina come **95 DC**: stat predette di 94 passo, **96 di difesa**, 91 di fisico, 88 dribbling e 87 passaggio. Un profilo da difensore centrale tutto solidità, perfetto per chi cerca un muro dietro, ma ricorda, sono numeri predetti.

Rispetto al Team 1, quello dei pezzi grossi tipo Vini Jr., De Bruyne e Saka, qui i nomi pesano oggettivamente meno. Ci sono giocatori validi, ma il livello hype non è lo stesso.

## Come Funzionano gli Upgrade World Cup

Questa è la parte che devi capire bene, perché cambia tutto il ragionamento sul valore delle carte.

![Carta Path to Glory che sale di rating con gli upgrade del Mondiale](/img/articles/path-to-glory-team-2-fc26-2.jpg)

Le carte Path to Glory sono **dinamiche**: escono con un boost base, poi **si potenziano automaticamente ogni volta che la nazionale del giocatore avanza** nel Mondiale. Più la squadra va avanti, più la carta cresce, overall, PlayStyle+, fino a versioni che possono toccare il **99** e arrivare a 5 stelle skill / 5 stelle piede debole se la nazionale vince tutto.

> 💡 **Il concetto chiave:** non stai comprando solo la carta di oggi, stai scommettendo su quanto andrà lontano la sua nazionale. Un giocatore di una nazionale favorita ha un potenziale di crescita enorme; uno di una nazionale che esce ai gironi resta com'è.

Tieni anche presente una regola della promo: **le carte del Team 1 non si trasferiscono nel Team 2.** Sono due ondate separate, ognuna disponibile nella propria settimana.

## Quando Esce il Team 2

Il **Path to Glory Team 2 esce venerdì 12 giugno 2026**, intorno alle **18:00 ora UK (le 19:00 italiane)**. La promo complessiva va dal **5 al 19 giugno**, quindi questo è il secondo e ultimo team del Path to Glory prima che il Festival of Football vada avanti con altri contenuti.

## Vale la Pena Risparmiare Pacchetti?

Qui sono diretto: **per come si presenta sulla carta, il Team 1 era più forte.** Se stavi tenendo da parte pacchetti sperando in nomi clamorosi nel Team 2, dai leak attuali non sembra il momento di puntarci tutto. Salvo sorprese dai prossimi leak, **non stravolgerei la mia strategia** per questo team.

Detto questo, un paio di carte meritano attenzione vera, e il motivo è proprio il meccanismo degli upgrade:

> 💡 **Su chi terrei gli occhi:**
> • **Marquinhos e Laporte** → difensori già solidi, con nazionali (Brasile e Spagna) tra le favorite: tanto margine di upgrade.
> • **Iñaki Williams e Isak** → attaccanti rapidi, profili che in questo meta funzionano sempre.
> • **Çalhanoğlu** → qualità nei piedi (passaggio e tiro) per chi costruisce a centrocampo.

Il filo conduttore è uno solo: **scegli le carte in base alla nazionale.** Brasile, Spagna, Inghilterra, Argentina hanno il potenziale per arrivare in fondo e far esplodere la carta. Su nazionali meno quotate stai comprando un bel design e poco upside, il rischio che la carta resti ferma è alto.

## Riepilogo

> **✓ DA FARE**
> • Segnare la data: Team 2 venerdì 12 giugno, ore 19:00 italiane
> • Puntare su carte di nazionali favorite (Brasile, Spagna, Inghilterra) per gli upgrade
> • Valutare Marquinhos o Laporte se ti serve un difensore con margine di crescita
> • Trattare nomi e stat come leak finché EA non li ufficializza
>
> **✕ DA EVITARE**
> • Risparmiare pacchetti a tutti i costi: dai leak il Team 1 era più forte
> • Investire su carte di nazionali a rischio eliminazione ai gironi
> • Dare per certe le statistiche predette: possono cambiare al rilascio`,
    en: {
      title: "Path to Glory Team 2 FC 26: Leaked Players and Release Date",
      description: "FUT Sheriff leaked the EA FC 26 Path to Glory Team 2 names: from Marquinhos to Laporte. Release date, how the World Cup upgrades work, and if it's pack-worthy.",
      excerpt: "FUT Sheriff leaks Path to Glory Team 2: from Marquinhos to Laporte. Release date, how the World Cup upgrades work, and whether it's worth ripping packs.",
      category: "News",
      dateLabel: "9 June 2026",
      heroAlt: "Path to Glory Team 2 on EA FC 26: a World Cup-style player reveal on a green and gold background",
      body: `The **Path to Glory Team 2** is right around the corner and the first names are already floating around thanks to **FUT Sheriff** leaks. It's the second drop of the promo that kicks off the Festival of Football: World Cup-themed cards that upgrade themselves as nations advance. Marquinhos on the cover, but the real question is something else, **is it worth saving packs for this team?** Here's what we know and how to play it.

> ⚠️ **Heads up:** the names and stats below are **leaks and predictions** (source: FUT Sheriff), not official EA info. They can change before release. Nothing is confirmed until it drops in-game.

## The Leaked Players of Team 2

These are the names that have leaked so far for PTG Team 2:

![Path to Glory Team 2 card lineup in Ultimate Team style](/img/articles/path-to-glory-team-2-fc26-1.jpg)

> ✔ **Defense:** Marquinhos (Brazil), Laporte (Spain), Martínez (Argentina), Antonee Robinson (England)
> ✔ **Midfield:** Çalhanoğlu (Turkey), Xhaka (Switzerland), Kessié (Ivory Coast)
> ✔ **Attack:** Isak (Sweden), Iñaki Williams (Spain), Džeko (Bosnia), Aktürkoğlu (Turkey), Jordan Ayew (Ghana)

The face of the team is **Marquinhos**, listed on the cover as a **95 CB**: predicted stats of 94 pace, **96 defending**, 91 physical, 88 dribbling and 87 passing. A rock-solid center-back profile, perfect for anyone after a wall at the back, but remember, these are predicted numbers.

Compared to Team 1, the one with the big hitters like Vini Jr., De Bruyne and Saka, the names here carry objectively less weight. There are solid players, but the hype level isn't the same.

## How the World Cup Upgrades Work

This is the part you really need to understand, because it changes the whole conversation around the cards' value.

![Path to Glory card climbing in rating with World Cup upgrades](/img/articles/path-to-glory-team-2-fc26-2.jpg)

Path to Glory cards are **dynamic**: they launch with a base boost, then **upgrade automatically every time the player's nation advances** in the World Cup. The further the team goes, the more the card grows, overall, PlayStyle+, all the way up to versions that can hit **99** and reach 5-star skills / 5-star weak foot if the nation wins it all.

> 💡 **The key concept:** you're not just buying today's card, you're betting on how far the nation will go. A player from a favored nation has massive upgrade potential; one from a nation that crashes out in the group stage stays exactly as is.

Also keep one promo rule in mind: **Team 1 cards do not carry over into Team 2.** They're two separate drops, each available in its own week.

## When Team 2 Drops

The **Path to Glory Team 2 drops on Friday, 12 June 2026**, around **6 PM UK time (7 PM CET)**. The overall promo runs from **5 to 19 June**, so this is the second and final Path to Glory team before the Festival of Football moves on to other content.

## Is It Worth Saving Packs?

I'll be straight with you: **on paper, Team 1 was stronger.** If you've been hoarding packs hoping for blockbuster names in Team 2, the current leaks don't make this look like the moment to go all in. Barring surprises from the next leaks, **I wouldn't blow up my strategy** for this team.

That said, a couple of cards deserve genuine attention, and the reason is exactly the upgrade mechanic:

> 💡 **Who I'd keep an eye on:**
> • **Marquinhos and Laporte** → already solid defenders, with nations (Brazil and Spain) among the favorites: tons of upgrade headroom.
> • **Iñaki Williams and Isak** → quick strikers, profiles that always work in this meta.
> • **Çalhanoğlu** → quality on the ball (passing and shooting) for anyone building through midfield.

There's one common thread: **pick your cards based on the nation.** Brazil, Spain, England, Argentina have the potential to go deep and make the card pop off. On lower-rated nations you're buying a nice design and little upside, the risk the card stays frozen is high.

## Summary

> **✓ DO**
> • Mark the date: Team 2 Friday 12 June, 7 PM CET
> • Target cards from favored nations (Brazil, Spain, England) for the upgrades
> • Consider Marquinhos or Laporte if you need a defender with room to grow
> • Treat names and stats as leaks until EA makes them official
>
> **✕ DON'T**
> • Save packs at all costs: from the leaks, Team 1 was stronger
> • Invest in cards from nations at risk of going out in the group stage
> • Take the predicted stats as gospel: they can change at release`,
    },
  },
  {
    slug: "neymar-ritorno-fc26",
    title: "Neymar torna su FC 26: l'oro 83 da 200K che tutti vogliono evolvere",
    description:
      "Neymar è tornato su EA FC 26 come oro 83 ed è estinto a 200K perché tutti lo vogliono evolvere. Come packarlo, l'EVO da 2000 token e le mosse sul mercato.",
    category: "News",
    date: "2026-06-09",
    dateLabel: "9 Giugno 2026",
    readingTime: "7 min",
    badge: "NUOVO",
    heroImage: "/img/articles/neymar-ritorno-fc26-hero.jpg",
    heroAlt:
      "Neymar torna in EA FC 26: carta in stile Ultimate Team su sfondo nero e oro",
    excerpt:
      "Neymar è tornato su FC 26 come oro 83 ed è estinto a 200K: tutti lo vogliono per l'EVO. Come packarlo gratis e le mosse sul mercato del weekend.",
    body: `C'è un solo giocatore che questa settimana sta muovendo l'intero mercato di EA FC 26, e non è un TOTS né una carta speciale: è un comune **oro 83**, estinto a **200.000 coins**. Il motivo? **Neymar è finalmente tornato nel gioco**, e tutta la community lo vuole per una cosa sola: evolverlo. Ti spiego cosa sta succedendo davvero e come muoverti senza buttare coins.

## Neymar è tornato: perché un oro 83 vale 200K

È la prima carta di Neymar dell'anno su FC 26. Rating e statistiche le conoscevamo già da settimane, ma una cosa è saperlo, un'altra è vederlo finalmente nel gioco. E il risultato è una follia: un **oro 83 estinto a 200K**, una cifra che normalmente non vedi nemmeno per una carta speciale di metà stagione.

Il meccanismo è tutto psicologico. La supply è bassissima, l'hype è alle stelle, e la gente non lo compra per giocarci da 83, lo compra per **metterlo nelle EVO**. Ho visto giocatori scartare walkout da 89 in un player pick perché nel pick c'era Neymar, e quella era l'unica carta che volevano. Roba mai vista per una carta a rating così basso.

Insieme a lui EA ha rimesso in pacchetto anche l'oro di **Memphis Depay** e **Thiago Silva**. Differenza chiave: i loro prezzi stanno già scendendo. Quello di Neymar reggerà ancora un po' per l'hype, ma non illuderti, resta pur sempre un oro 83.

> ⚠️ **Controlla il club:** sulla web/companion app Neymar potrebbe comparire come *"Samo"*, senza nome né foto. È la stessa identica carta. Magari ce l'hai già e l'hai saltata senza accorgertene.

## Come Packarlo (e Perché Non Devi Comprarlo a 200K)

Questo è il punto che la maggior parte sbaglia: **non comprarlo a 200K**. È un oro 83, non salirà, anzi, man mano che ne escono di più il prezzo crollerà. Il modo giusto è packarlo.

![Apertura pack e player pick a caccia della carta in Ultimate Team](/img/articles/neymar-ritorno-fc26-1.jpg)

I **player pick 82+** e i **player pick 83+ Summer Nations** danno chance reali di tirarlo fuori. Attenzione però alla varianza: c'è chi l'ha packato al quinto pick, e c'è chi, come tanti creator, ne ha aperti più di 50 senza vederlo. È un grind, non una garanzia. Ma è comunque un ottimo posto dove scaricare i tuoi gold rare e gold common, soprattutto adesso che EA non ha ancora rilasciato un crafting upgrade SBC.

> 💡 **Mossa da trader:** se hai pacchetti tradeable in giro (tipo Prime Electrum da SBC vari), aprili ora. Se packi Neymar, lo vendi a ~200K e ci fai profitto netto. Finché l'hype regge, è coins facili.

> ✔ Player pick 82+ e 83+ Summer: chance reali su Neymar
> ✔ Ottimo modo per smaltire gold common/rare in eccesso
> ✔ Packato lo vendi a 200K o lo evolvi, decidi tu

## L'EVO da 2000 Token e le Chain: Cosa Puoi Farne

Qui c'è un equivoco da chiarire. Su Footbin vedi in giro Neymar evoluti a **97 di rating**: per ora **non sono possibili**. La famosa **EVO da 2000 token**, quella che sblocca le versioni più assurde, EA l'ha tolta dal token store e non l'ha ancora rimessa. Quei 97 sono solo simulazioni.

Quello che puoi fare **già adesso** sono le chain di EVO normali e da obiettivo (tipo Street Slick): ti portano Neymar intorno al **92**, che è comunque meglio di quasi qualsiasi carta speciale che EA potrebbe rilasciargli. Apri il **builder di Footbin** e guarda le catene disponibili prima di bruciare le EVO a caso. Ti segnalo anche la nuova **EVO Hawkeye**, uscita ieri, che dà un bel boost a passo/tiro/dribbling più un enorme upgrade fisico (fino a 95) e play style come Quick Step+ e Finesse+.

> 💡 **Trucco token per la prossima settimana:** una volta raggiunti i 1.000 token della week 1, se hai ancora l'obiettivo bonus da completare, **completalo ma NON riscattarlo**. Aspetta dopo i rewards Rivals di giovedì, poi riscatta: quei token slittano nella week 2. In pratica puoi ritrovarti fino a **1.800 token**, oro colato se stai risparmiando per l'EVO da 2000.

Nessuna fretta comunque: durante il Mondiale è quasi certo che arrivi una **carta promo di Neymar** (sperabilmente un SBC, non solo in pacchetto). Tienine conto prima di investire troppo.

## Tuesday Upgrade: Addio 86x2, Arriva l'87x5? (Rumor)

Da mesi siamo bloccati nello stesso ciclo del martedì: l'upgrade pack che alterna **86x2** e **85x3**. Sempre uguale, settimana dopo settimana, fin dal Team of the Year.

La voce che gira ora, lanciata da **FIFA Trading Romania**, è che stia arrivando un **87x5 upgrade**, "prima di quanto pensiate". Sarebbe un cambio enorme: chance molto più alte di packare carte promo e fodder alto da infilare nei player SBC che valgono sempre (Ødegaard, Gakpo e simili).

> ⚠️ **È un rumor, non un leak confermato.** La speranza è che i requisiti restino bassi (gold rare o squadre 82–83), non che ti chiedano 84x10. Prendilo per quello che è finché EA non lo droppa ufficialmente.

## Path to Glory Team 2: i Leak (e Perché Non Risparmiare Pack)

Sono trapelati i primi nomi del **Team 2 di Path to Glory** (senza statistiche ufficiali, solo nomi): tra gli altri **Eze** (probabile elite a 4 play style plus), un secondo **Iñaki Williams**, **Emi Martinez**, **Laporte** e **Kessié** in versione promo, **Antonee Robinson** e altri.

Il verdetto, però, è netto: **il Team 1 è nettamente più forte di quello in arrivo venerdì.** Salvo sorprese dalle prossime fughe di notizie, **non ha senso risparmiare pacchetti** per il Team 2. Semmai, **Laporte** può essere un investimento interessante (spagnolo + margine di upgrade).

> 💡 **Sulle carte PTG:** Team 1 esce dai pacchetti per primo, sono i nomi più hype, e con la Weekend League che finisce la supply tradeable si abbassa. Le carte PTG di valore (come Laporte) hanno spazio per salire, comprare sui cali resta una buona giocata a medio termine.

## Come Fare Coins Questo Weekend

Il mercato è in forma smagliante grazie all'hype Mondiale: tanta gente sta rientrando nel gioco e i prezzi salgono. Tradurre: ci sono soldi da fare.

![Mercato Ultimate Team: coins, prezzi e trading del weekend](/img/articles/neymar-ritorno-fc26-2.jpg)

**I bid restano i re.** Le carte rare di fascia alta ballano ogni giorno: una Bruno Fernandes che tocca 1.2M sul minimo e risale a 1.3M nelle ore di punta è il pane quotidiano. Mettiti sui transfer target, snipa sui bid nei momenti morti, rivendi sui picchi. Le carte Team of the Season da Ultimate TOTS e le Road to the Final da 96 sono perfette per il trading.

**Fodder TOTW e TOTS.** Comprare un TOTW o un TOTS sul mercato non conviene: il **TOTW SBC** costa circa 8K e di 84 ne hai a bizzeffe se grindi i pacchetti. I TOTS invece sono schizzati, il più economico è sui **33K** perché EA non li ha riforniti come previsto. Sta quasi diventando sensato aprire il **pack TOTS Provisions** in store: 75K per tre TOTW, contro gli oltre 95K che spenderesti comprandoli singolarmente.

> ✔ Bid sulle carte rare ad alta liquidità (TOTS, Road to the Final 96)
> ✔ Per gli inform: TOTW SBC a ~8K invece di comprarli
> ✔ TOTS Provisions pack solo se ti serve davvero fodder TOTS

## Riepilogo

> **✓ DA FARE**
> • Packare Neymar coi player pick 82+/83+, non comprarlo a 200K
> • Aprire i pacchetti tradeable ora: packato, lo vendi a 200K con profitto
> • Pianificare le chain di Neymar sul builder di Footbin (target ~92)
> • Sfruttare il trucco token per portarne fino a 1.800 nella week 2
> • Bid sulle carte rare e flip durante l'hype Mondiale
>
> **✕ DA EVITARE**
> • Comprare Neymar a 200K: è un oro 83, il prezzo scenderà
> • Inseguire i Neymar 97 su Footbin: l'EVO da 2000 token non c'è ancora
> • Risparmiare pacchetti per il PTG Team 2: il Team 1 è più forte
> • Comprare TOTW/TOTS sul mercato quando l'SBC costa molto meno`,
    en: {
      title: "Neymar Is Back on FC 26: the 83 Gold at 200K Everyone Wants to Evo",
      description:
        "Neymar is back on EA FC 26 as an 83 gold and he's extinct at 200K because everyone wants to evo him. How to pack him, the 2000-token EVO and the market moves.",
      excerpt:
        "Neymar is back on FC 26 as an 83 gold, extinct at 200K: everyone wants him for the EVO. How to pack him for free and the smart market moves this weekend.",
      category: "News",
      dateLabel: "9 June 2026",
      heroAlt:
        "Neymar returns in EA FC 26: Ultimate Team style card on a black and gold background",
      body: `There's one single player moving the entire EA FC 26 market this week, and it's not a TOTS or a special card: it's a plain **83-rated gold**, extinct at **200,000 coins**. The reason? **Neymar is finally back in the game**, and the whole community wants him for one thing only: to evo him. Here's what's really going on and how to move without wasting coins.

## Neymar Is Back: Why an 83 Gold Is Worth 200K

It's Neymar's first card of the year on FC 26. We'd known the rating and stats for weeks, but knowing it is one thing, actually seeing him in the game is another. And the result is madness: an **83 gold extinct at 200K**, a number you don't normally see even for a mid-season special.

The whole thing is psychological. Supply is rock-bottom, the hype is through the roof, and people aren't buying him to play an 83, they're buying him to **drop him into EVOs**. I've seen players bin an 89 walkout in a player pick because Neymar was in the pick, and he was the only card they wanted. Unheard of for a card at such a low rating.

Alongside him, EA also put the **Memphis Depay** and **Thiago Silva** golds back in packs. Key difference: their prices are already dropping. Neymar's will hold a bit longer on the hype, but don't kid yourself, he's still an 83 gold.

> ⚠️ **Check your club:** on the web/companion app Neymar might show up as *"Samo"*, with no name and no photo. It's the exact same card. You might already have him and skipped him without noticing.

## How to Pack Him (and Why You Shouldn't Buy Him at 200K)

This is where most people get it wrong: **don't buy him at 200K**. He's an 83 gold, he won't go up, in fact, the more that come out, the harder the price crashes. The right way is to pack him.

![Opening packs and player picks hunting the card in Ultimate Team](/img/articles/neymar-ritorno-fc26-1.jpg)

The **82+ player picks** and the **83+ Summer Nations player picks** give you real chances of pulling him. Watch the variance though: some pulled him on their fifth pick, others, like plenty of creators, opened 50+ without seeing him. It's a grind, not a guarantee. But it's still a great place to dump your gold rares and gold commons, especially now that EA hasn't dropped a crafting upgrade SBC yet.

> 💡 **Trader move:** if you've got tradeable packs lying around (like Prime Electrum from various SBCs), open them now. If you pack Neymar, you sell him at ~200K for clean profit. As long as the hype holds, it's easy coins.

> ✔ 82+ and 83+ Summer player picks: real chances at Neymar
> ✔ Great way to clear excess gold commons/rares
> ✔ Once packed, sell him at 200K or evo him, your call

## The 2000-Token EVO and the Chains: What You Can Actually Do

There's a misunderstanding to clear up here. On Footbin you'll see Neymar evos at **97 rating**: right now **they're not possible**. The famous **2000-token EVO**, the one that unlocks the most absurd versions, EA pulled from the token store and hasn't put back. Those 97s are just simulations.

What you **can** do right now are the normal and objective EVO chains (like Street Slick): they take Neymar to around **92**, which is still better than almost any special EA could give him. Open the **Footbin builder** and look at the available chains before burning EVOs at random. Also worth flagging the new **Hawkeye EVO**, out yesterday, which gives a nice pace/shooting/dribbling boost plus a huge physical upgrade (up to 95) and play styles like Quick Step+ and Finesse+.

> 💡 **Token trick for next week:** once you hit week 1's 1,000 tokens, if you still have the bonus objective to complete, **complete it but DON'T claim it**. Wait until after Thursday's Rivals rewards, then claim: those tokens roll into week 2. In practice you can end up with up to **1,800 tokens**, gold dust if you're saving for the 2000 EVO.

No rush either way: during the World Cup it's almost certain a **Neymar promo card** will arrive (hopefully an SBC, not just in packs). Keep that in mind before investing too much.

## Tuesday Upgrade: Goodbye 86x2, Hello 87x5? (Rumor)

For months we've been stuck in the same Tuesday cycle: the upgrade pack alternating **86x2** and **85x3**. Same thing, week after week, ever since Team of the Year.

The word going around now, started by **FIFA Trading Romania**, is that an **87x5 upgrade** is coming, "sooner than you think." That would be a huge change: much higher chances of packing promo cards and high fodder to throw into the player SBCs that always hold value (Ødegaard, Gakpo and the like).

> ⚠️ **It's a rumor, not a confirmed leak.** The hope is the requirements stay low (gold rares or 82–83 squads), not 84x10. Take it for what it is until EA actually drops it.

## Path to Glory Team 2: the Leaks (and Why Not to Save Packs)

The first names of **Path to Glory Team 2** have leaked (no official stats, just names): among others **Eze** (likely an elite with 4 play style plus), a second **Iñaki Williams**, **Emi Martinez**, **Laporte** and **Kessié** in promo versions, **Antonee Robinson** and more.

The verdict, though, is clear: **Team 1 is noticeably stronger than the one coming Friday.** Barring surprises from the next leaks, **there's no point saving packs** for Team 2. If anything, **Laporte** could be an interesting investment (Spanish + upgrade headroom).

> 💡 **On PTG cards:** Team 1 hits packs first, they're the most hyped names, and as the Weekend League ends the tradeable supply drops. Valuable PTG cards (like Laporte) have room to rise, buying the dips is still a solid medium-term play.

## How to Make Coins This Weekend

The market is in great shape thanks to the World Cup hype: lots of people are coming back to the game and prices are climbing. Translation: there's money to be made.

![Ultimate Team market: coins, prices and weekend trading](/img/articles/neymar-ritorno-fc26-2.jpg)

**Bids are still king.** High-end rares swing every day: a Bruno Fernandes touching 1.2M at the floor and bouncing back to 1.3M at peak hours is the daily bread. Sit on the transfer targets, snipe bids in the dead hours, resell on the peaks. Team of the Season cards from Ultimate TOTS and the 96 Road to the Final are perfect for trading.

**TOTW and TOTS fodder.** Buying a TOTW or TOTS on the market isn't worth it: the **TOTW SBC** costs around 8K and you've got 84s everywhere if you grind packs. TOTS, on the other hand, have spiked, the cheapest is around **33K** because EA didn't restock them as expected. It's almost becoming sensible to open the **TOTS Provisions pack** in the store: 75K for three TOTWs, versus the 95K+ you'd spend buying them individually.

> ✔ Bid on high-liquidity rares (TOTS, 96 Road to the Final)
> ✔ For informs: TOTW SBC at ~8K instead of buying them
> ✔ TOTS Provisions pack only if you genuinely need TOTS fodder

## Summary

> **✓ DO**
> • Pack Neymar with the 82+/83+ player picks, don't buy him at 200K
> • Open your tradeable packs now: if packed, sell him at 200K for profit
> • Plan Neymar's chains on the Footbin builder (target ~92)
> • Use the token trick to carry up to 1,800 into week 2
> • Bid on rares and flip during the World Cup hype
>
> **✕ DON'T**
> • Buy Neymar at 200K: he's an 83 gold, the price will drop
> • Chase the 97 Neymars on Footbin: the 2000-token EVO isn't here yet
> • Save packs for PTG Team 2: Team 1 is stronger
> • Buy TOTW/TOTS on the market when the SBC costs far less`,
    },
  },
  {
    slug: "evo-portieri-pack-weight-fc26",
    title: "EVO Portieri Storica, Pack Weight alle Stelle e Mercato del Weekend",
    description:
      "Per la prima volta in FUT i portieri ricevono +25 Reactions. Osimhen Rapid+QuickStep, player pick che danno blues e come muoversi sul mercato.",
    category: "Mercato",
    date: "2026-05-10",
    dateLabel: "10 Maggio 2026",
    readingTime: "6 min",
    badge: "NUOVO",
    excerpt:
      "Per la prima volta in FUT i portieri ricevono +25 Reactions. Osimhen Rapid+QuickStep e come muoversi sul mercato del weekend.",
    body: `Questo weekend di EA FC 26 ha portato due cose che non ti aspettavi: un'EVO portieri che fa storia e un pack weight che non si vedeva da settimane. Ti spiego tutto quello che conta davvero.

## L'EVO Portieri che Cambia la Storia di FUT

Da quando esiste Ultimate Team, e parliamo di anni, i portieri hanno sempre ricevuto boost a ogni statistica tranne una: le **Reactions**. La stat più importante per un portiere in EA FC. Mai aggiornata, mai toccata, nemmeno nelle EVO.

Questa EVO, chiamata Cat-like Reflexes, cambia tutto per la prima volta: **+25 alle Reactions**. Se hai Vicario evolvibile in club, sai già cosa fare, è uno dei portieri più forti del gioco e con questo boost diventa ancora più dominante. Matt Turner, ad esempio, passa da 71 a 93 di Reactions con questa EVO. Numeri che parlano da soli.

> ✔ Prima EVO in assoluto a boostare le Reactions dei portieri
> ✔ +25 Reactions garantite
> ✔ Include boost al piede debole (+1 stella)
> ✔ Gratuita, da completare obbligatoriamente

> ⚠️ **Sul mercato:** I portieri TOTS stanno crollando, Buffon da 690K a 520K, il portiere Bundesliga TOTS da 280K a 230K. Sono investimenti interessanti. Come già successo con le EVO portieri passate, i prezzi rimbalzano sempre quando l'hype iniziale si spegne. I portieri con 3 Play Style Plus rimangono i migliori del gioco, compra nel panico, vendi nella calma.

## Osimhen SBC: Rapid + Quick Step su un Giocatore Lengthy

L'SBC più interessante del momento è **Osimhen**. La combinazione che lo rende unico: Rapid+, Quick Step+ e accelerazione Lengthy. 97 di passo. In sprint su un pallone in profondità sarà devastante, il Rapid+ su un giocatore Lengthy con quella velocità di base è qualcosa che si vede raramente.

Le statistiche completano il quadro: 97 forza, 98 elevazione, 99 precisione di testa, tiro eccellente, First Touch, Pinged Pass, Finesse, Low Driven e Technical. Costa circa 220.000 coins, tre squad tra 87 e 90 rated con qualche TOTW. Non economico, ma giustificato dal profilo della carta.

> 💡 **Perché è speciale:** Rapid+ su Lengthy con 97 passo significa che in fase di sprint su palloni filtranti è praticamente impossibile da raggiungere. Non è una carta per il possesso, è una carta per distruggere le difese in verticale.

## Pack Weight: Sta Succedendo Qualcosa di Diverso

I player pick 82+ stanno dando blues a un ritmo che non si vedeva da settimane. Le red pick del weekend sono state eccezionali. Barcola a 500.000 coins era packabile, poi sceso a 200K ma comunque un pull significativo. Škriniar, Stiller, duplicati utili per l'SBC grind.

Il meccanismo è semplice: **gold commons → crafting upgrade → gold rares → player pick 82+**. Ogni ciclo ti dà chances reali su TOTS. Fintanto che il pack weight rimane così, questa è la priorità assoluta rispetto a tenere coins ferme.

> 💡 **Endrick a 500K minimo:** Il price range è sbagliato, EA lo correggerà verso il basso. Se ce l'hai, listalo a 501K adesso finché il range non viene aggiornato.

## Come Fare Coins Questo Weekend

**85 e 86 rated.** Comprali su bid a 1.7K, listali a 2.500+ al momento del content drop. Il pattern si ripete ogni weekend, non cambia.

**TOTS out-of-packs.** Tah, Ryerson, i Bundesliga e Premier League TOTS che escono dai pack fluttuano in modo prevedibile: salgono la sera, scendono di notte, risalgono durante i rewards. Compra nei cali, vendi nei picchi. Margini di 30-50K per carta, senza rischio.

**TOTS League One in calo.** Nuno Mendes da 1.2M a 830K, Pacho a 1.1M, Sangaré giù, Asensio da oltre 1M a 669K, Leroy Sané a 375K. I prezzi si stanno normalizzando dopo il lancio, se vuoi una di queste carte per la squadra, il momento per comprarle è adesso, non venerdì scorso.

## Riepilogo

> **✓ DA FARE**
> • EVO Cat-like Reflexes: completala, è gratuita e fa storia
> • Player pick 82+: continua il grind finché il pack weight regge
> • Comprare portieri TOTS in calo come investimento a medio termine
> • 85-86 rated su bid a 1.7K, lista al content drop
> • Osimhen SBC se vuoi un attaccante fisico e veloce diverso dal solito
>
> **✕ DA EVITARE**
> • Tenere Endrick sopra i 500K senza listarlo, il price range calerà
> • Comprare TOTS League One ai prezzi di venerdì, ora sono molto più bassi
> • Ignorare il pack weight attuale: è uno dei migliori momenti dell'anno`,
    en: {
      title: "Historic GK EVO, Pack Weight Spikes and the Weekend Market",
      description: "For the first time in FUT, keepers get +25 Reactions. Osimhen Rapid+Quick Step, player picks dropping blues and how to work the weekend market.",
      excerpt: "For the first time in FUT, keepers get +25 Reactions. Osimhen Rapid+Quick Step and how to work the weekend market.",
      category: "Market",
      dateLabel: "10 May 2026",
      body: `This EA FC 26 weekend dropped two things you didn't see coming: a GK EVO for the history books and pack weight we haven't seen in weeks. Here's everything that actually matters.

## The Keeper EVO That Changes FUT History

For as long as Ultimate Team has existed, and we're talking years, goalkeepers have always gotten boosts to every stat except one: **Reactions**. The single most important stat for a keeper in EA FC. Never touched, never upgraded, not even in EVOs.

This EVO, called Cat-like Reflexes, changes everything for the first time: **+25 Reactions**. If you've got an evolvable Vicario in your club, you already know what to do, he's one of the best keepers in the game and this boost makes him even more dominant. Matt Turner, for example, jumps from 71 to 93 Reactions with this EVO. The numbers speak for themselves.

> ✔ First EVO ever to boost keeper Reactions
> ✔ Guaranteed +25 Reactions
> ✔ Includes a weak foot boost (+1 star)
> ✔ Free, an absolute must-complete

> ⚠️ **On the market:** TOTS keepers are tanking, Buffon from 690K to 520K, the Bundesliga TOTS keeper from 280K to 230K. These are interesting buys. Just like with past keeper EVOs, prices always bounce back once the initial hype dies down. Keepers with 3 PlayStyle+ stay the best in the game, buy the panic, sell the calm.

## Osimhen SBC: Rapid + Quick Step on a Lengthy Player

The most interesting SBC right now is **Osimhen**. The combo that makes him unique: Rapid+, Quick Step+ and Lengthy AcceleRATE. 97 Pace. Sprinting onto a through ball he'll be devastating, Rapid+ on a Lengthy player with that base pace is something you rarely see.

The rest of the card fills out the picture: 97 Strength, 98 Jumping, 99 Heading Accuracy, elite shooting, First Touch, Pinged Pass, Finesse, Low Driven and Technical. Costs around 220,000 coins, three squads between 87 and 90 rated with some TOTW. Not cheap, but justified by the card's profile.

> 💡 **Why he's special:** Rapid+ on Lengthy with 97 Pace means that when he sprints onto a through ball he's basically impossible to catch. This isn't a possession card, it's a card built to rip defenses apart in behind.

## Pack Weight: Something Different Is Going On

The 82+ player picks are dropping blues at a rate we haven't seen in weeks. The weekend's red picks have been exceptional. Barcola at 500,000 coins was packable, then he dropped to 200K but still a serious pull. Škriniar, Stiller, useful dupes for the SBC grind.

The mechanic is simple: **gold commons → crafting upgrades → gold rares → 82+ player picks**. Every cycle gives you real TOTS chances. As long as the pack weight stays like this, this is the top priority over sitting on coins.

> 💡 **Endrick at 500K minimum:** The price range is wrong, EA will correct it downward. If you've got him, list him at 501K right now before the range gets updated.

## How to Make Coins This Weekend

**85 and 86 rated.** Bid on them at 1.7K, list at 2,500+ when the content drops. The pattern repeats every weekend, it doesn't change.

**Out-of-packs TOTS.** Tah, Ryerson, the Bundesliga and Premier League TOTS coming out of packs move predictably: up in the evening, down overnight, back up during rewards. Buy the dips, sell the spikes. 30-50K margins per card, risk-free.

**League One TOTS sliding.** Nuno Mendes from 1.2M to 830K, Pacho at 1.1M, Sangaré down, Asensio from over 1M to 669K, Leroy Sané at 375K. Prices are normalizing after launch, if you want one of these for your squad, now is the time to buy, not last Friday.

## Summary

> **✓ DO**
> • Cat-like Reflexes EVO: complete it, it's free and it's historic
> • 82+ player picks: keep grinding while the pack weight holds
> • Buy sliding TOTS keepers as a medium-term investment
> • 85-86 rated bids at 1.7K, list at the content drop
> • Osimhen SBC if you want a quick, physical striker that's different from the usual
>
> **✕ DON'T**
> • Hold Endrick above 500K without listing him, the price range will drop
> • Buy League One TOTS at Friday's prices, they're much lower now
> • Sleep on the current pack weight: it's one of the best windows of the year`,
    },
  },
  {
    slug: "league-one-tots-kvaraskhelia-sbc-fc26",
    title: "League One TOTS: Kvaraskhelia vale la pena? SBC, Mercato e Coins coi Rewards",
    description:
      "Il grande SBC della settimana è Kvaraskhelia. Le carte in packs hanno statistiche interessanti, ma EA sta perdendo un'occasione. Intanto il mercato si muove coi rewards.",
    category: "TOTS",
    date: "2026-05-07",
    dateLabel: "7 Maggio 2026",
    readingTime: "6 min",
    excerpt:
      "Il grande SBC della settimana è Kvaraskhelia. Statistiche interessanti, ma EA perde un'occasione. E il mercato si muove coi rewards.",
    body: `Settimana di League One TOTS, non la più esaltante dell'anno, ma ci sono cose concrete da analizzare: il grande SBC di venerdì, qualche carta interessante in packs e il modo più semplice per fare coins coi rewards di oggi.

## Kvaraskhelia: il Grande SBC della Settimana

L'SBC di punta questa settimana è **Kvaraskhelia**. Le statistiche ufficiali: 94 passo, 94 dribbling, 92 tiro, 91 passaggio, Rapid, Finesse e Game Changer. Cinque stelle skill, cinque stelle piede debole, sempre.

La carta è buona. Non ho dubbi su quello. Ma guardando dove siamo nella TOTS, dopo settimane di SBC simili come Di Maria, Marco Reus, Hundman Sun, non mi esalta quanto dovrebbe. Le statistiche non saltano fuori dal monitor in modo unico. È una carta forte, ma non diversa da quello che abbiamo già visto.

> 💡 **Il punto sul prezzo:** Kvaraskhelia in versione normale vale circa 900K sul mercato. Se EA la rende accessibile, come ha fatto con Leonard Carl a ~400K, vale assolutamente la pena completarla. Se costa quanto la versione tradeable, ci penso due volte.

## Le Carte in Packs: Dove Sta il Valore Vero

Questa settimana ci sono **tre carte da 97 rating con 4 Play Style Plus** in packs contemporaneamente, una cosa mai vista prima in una singola settimana TOTS. Chawinga NWSL, Chawinga D1 Arkema e Vitinha PSG. Le statistiche di alcune carte del team sono oggettivamente forti.

**Dembélé Super League** merita un discorso a parte. Con Quick Step, Finesse e Technical a 95 rated, c'è chi sostiene sia paragonabile alla sua carta Team of the Year da 97. Stesso passo e tiro, un punto in più nel dribbling, tre in più nel fisico. La differenza è il rating complessivo, ma in campo la distanza potrebbe essere minima. Se la packi, non buttarla via.

> ⚠️ **Il problema degli SBC secondari:** Osimhen e Yilmaz arrivano come SBC Super League con statistiche deludenti per questa fase della TOTS, 89 tiro e 88 passaggio su Yilmaz, 89 dribbling su Osimhen. Carte con nomi interessanti ma numeri che non danno un motivo concreto per usarle. EA ha il potenziale per fare SBC creativi e non lo sfrutta.

## UCL: PSG in Finale, Cosa Fare con Musiala

Il PSG ha eliminato il Bayern (1-1, passano agli aggregati) e vola in finale UCL. **Dembélé e Barcola** riceveranno +1 overall e un terzo Play Style Plus, le loro carte salgono.

**Musiala** è crollato da 1,5 milioni a circa 500K dopo l'eliminazione. Prende comunque +1 overall per il pareggio nel secondo tempo supplementare. A 500K è una delle carte più forti del gioco a quel prezzo, chi la compra oggi per usarla in squadra fa un affare. Chi la compra per rivenderla deve capire fino a dove scende prima di entrare.

> 💡 **Strategia UCL finale:** Le carte live come Hincapié, Dembélé e Vicky Lopez (attualmente esaurita a 420K) rimarranno gonfiate fino alla finale UCL. La logica è sempre la stessa, vendi durante la partita o appena prima, non dopo l'upgrade.

## Come Fare Coins Oggi coi Rewards Division Rivals

Il giorno dei rewards è uno dei momenti più prevedibili e sfruttabili del mercato. Ecco cosa funziona concretamente:

**85 e 86 rated.** Nei giorni di rewards scendono fino a 1.200–1.500 coins su bid. La sera, quando esce il contenuto, risalgono a 2.000–2.800, in alcuni casi 3.000. Compra in mattinata, lista nel tardo pomeriggio.

**89 rated.** Con il Player Pick 91+ TOTS che si refresha oggi (struttura 86+87+87), la domanda di fodder 89 sale. Se li trovi sotto i 5.000–6.000 coins su bid, sono interessanti.

**Carte TOTS delle settimane precedenti.** Premier League, Serie A, con la coin injection dei rewards la gente compra. Le carte che erano ferme si muovono. Studia i grafici delle ultime due settimane nei giovedì di rewards: il pattern si ripete.

## Riepilogo

> **✓ DA FARE**
> • Comprare 85–86 rated su bid stamattina, listare stasera
> • Completare il Player Pick 91+ TOTS con il fodder del club
> • Monitorare Musiala: se scende sotto 450K, è un affare per l'uso
> • Valutare Kvaraskhelia solo se il costo SBC è accessibile
>
> **✕ DA EVITARE**
> • Completare SBC Osimhen/Yilmaz: statistiche non giustificano il costo
> • Tenere carte live UCL dopo la finale senza pianificare l'uscita`,
    en: {
      title: "League One TOTS: Is Kvaratskhelia Worth It? SBC, Market & Coins",
      description: "This week's big SBC is Kvaratskhelia. The packable cards have interesting stats, but EA is missing a trick. Meanwhile, the market moves on rewards day.",
      excerpt: "This week's big SBC is Kvaratskhelia. Interesting stats, but EA misses a trick. And the market's moving on rewards day.",
      category: "TOTS",
      dateLabel: "7 May 2026",
      body: `League One TOTS week, not the most exciting promo of the year, but there's real stuff to break down: Friday's big SBC, a few interesting cards in packs, and the easiest way to make coins off today's rewards.

## Kvaratskhelia: This Week's Big SBC

The headline SBC this week is **Kvaratskhelia**. The official stats: 94 pace, 94 dribbling, 92 shooting, 91 passing, Rapid, Finesse and Game Changer. Five-star skills, five-star weak foot, as always.

The card is good. No doubt about that. But looking at where we are in TOTS, after weeks of similar SBCs like Di Maria, Marco Reus, Hundman Sun, it doesn't hype me the way it should. The stats don't jump off the screen in any unique way. It's a strong card, but it's nothing different from what we've already seen.

> 💡 **The price angle:** Kvaratskhelia's tradeable version sits at around 900K on the market. If EA makes it accessible, like they did with Leonard Carl at ~400K, it's absolutely worth completing. If it costs as much as the tradeable version, I'm thinking twice.

## The Cards in Packs: Where the Real Value Is

This week there are **three 97-rated cards with 4 PlayStyle+ each** in packs at the same time, something we've never seen in a single TOTS week before. Chawinga NWSL, Chawinga D1 Arkema and Vitinha PSG. The stats on some of the squad's cards are objectively strong.

**Dembélé Super League** deserves its own mention. With Quick Step, Finesse and Technical at 95 rated, some argue it's comparable to his 97-rated Team of the Year card. Same pace and shooting, one point more in dribbling, three more in physical. The difference is the overall rating, but on the pitch the gap could be minimal. If you pack it, don't quick-sell it.

> ⚠️ **The problem with the secondary SBCs:** Osimhen and Yilmaz drop as Super League SBCs with underwhelming stats for this stage of TOTS, 89 shooting and 88 passing on Yilmaz, 89 dribbling on Osimhen. Cards with interesting names but numbers that give you no real reason to run them. EA has the potential to make creative SBCs and just isn't using it.

## UCL: PSG Into the Final, What to Do With Musiala

PSG knocked out Bayern (1-1, through on aggregate) and are off to the UCL final. **Dembélé and Barcola** will get +1 overall and a third PlayStyle+, their cards go up.

**Musiala** has crashed from 1.5 million to around 500K after the elimination. He still picks up +1 overall for the equaliser in the second half of extra time. At 500K he's one of the strongest cards in the game at that price, anyone buying him today to use in their squad is getting a steal. Anyone buying to flip needs to work out how far he drops before jumping in.

> 💡 **UCL final strategy:** Live cards like Hincapié, Dembélé and Vicky Lopez (currently extinct at 420K) will stay inflated until the UCL final. The logic is always the same, sell during the match or just before, not after the upgrade.

## How to Make Coins Today With Division Rivals Rewards

Rewards day is one of the most predictable and exploitable moments on the market. Here's what actually works:

**85 and 86 rated.** On rewards days they drop as low as 1,200–1,500 coins on bids. In the evening, when the content drops, they climb back to 2,000–2,800, in some cases 3,000. Buy in the morning, list in the late afternoon.

**89 rated.** With the 91+ TOTS Player Pick refreshing today (86+87+87 structure), demand for 89 fodder goes up. If you can snipe them under 5,000–6,000 coins on bids, they're worth it.

**TOTS cards from previous weeks.** Premier League, Serie A, with the coin injection from rewards, people buy. Cards that were sitting still start moving. Study the graphs from the last two rewards Thursdays: the pattern repeats.

## Summary

> **✓ DO**
> • Bid on 85–86 rated this morning, list tonight
> • Complete the 91+ TOTS Player Pick with club fodder
> • Watch Musiala: if he drops under 450K, he's a steal to use
> • Only consider Kvaratskhelia if the SBC cost is accessible
>
> **✕ DON'T**
> • Complete the Osimhen/Yilmaz SBCs: the stats don't justify the cost
> • Hold UCL live cards past the final without planning your exit`,
    },
  },
  {
    slug: "tots-evo-difensori-centrali-fc26",
    title: "EA FC 26 TOTS: La Mega EVO Difensori, Come Fare Coins e Tutta la Meta",
    description:
      "La mega EVO max 90 per i difensori centrali arriva venerdì. Come muoversi sul mercato, come fare coins con i 93 TOTS e cosa aspettarsi dalla League One.",
    category: "TOTS",
    date: "2026-05-06",
    dateLabel: "6 Maggio 2026",
    readingTime: "8 min",
    excerpt:
      "La mega EVO max 90 per i difensori centrali arriva venerdì. Mercato, coins con i 93 TOTS e cosa aspettarsi dalla League One.",
    body: `Siamo nel pieno della TOTS e questa settimana ha più roba da gestire del solito: una **EVO importante in arrivo venerdì**, aggiornamenti UCL che muovono il mercato e qualche opportunità concreta per fare coins senza rischiare. Ti dico quello che conta davvero.

## EVO Difensori Centrali Max 90: Requisiti e Cosa Aspettarsi

Venerdì arriva la prima EVO dell'anno dedicata ai difensori centrali con questi requisiti:

> ✔ **Posizione:** Difensore Centrale · **Overall massimo:** 90
> ✔ **Play Style Plus massimi:** 2 · **Play Style base minimi:** 10
> **Risultato atteso: 3 Play Style Plus + boost statistiche**

È la prima EVO max 90 per i DC a dare 3 PS+, e i requisiti sono abbastanza aperti da includere anche carte con posizioni aggiuntive come CDM o terzino. Carte come **Micky van de Ven** (già 94 passo) o **Patrick Vieira Winter Wild Card** rientrano perfettamente. I PS+ probabili: **Intercept+, Bruiser, Quick Step**. Se confermato Intercept+, Hincapié, già a prezzo massimo, diventa uno dei migliori DC del gioco.

> ⚠️ **Sul mercato:** Vendi i DC tradeable di valore **prima di venerdì**, Tah, Jacob Ramon TOTS, Bremer TOTS. Quando questa EVO uscirà, chi ha carte evolvibili in club smette di comprare quelle sul mercato. I prezzi scendono. Di converso, i DC 88–90 overall con ≤ 2 PS+ stanno già salendo per speculazione, se ne hai, tienili.

## Come Fare Coins Questa Settimana

**Carte 93 TOTS su bid.** In questo momento si trovano a 20.000 coins su bid. Nelle ore di punta salgono a 23–24K, e senza i rewards Weekend League la supply è più bassa del solito. La logica è semplice: compra a 20K, lista a 25K, esci pulito.

**Fodder 85–86 rated.** Sono risaliti sopra i 2.000 coins e nei giorni di rewards Division Rivals toccano picchi di 2.200–2.300. Lista oggi, non domani, dopo i rewards la supply si allarga e i prezzi calano.

**Player Pick 91+ TOTS ogni due giorni.** Costa ~99.000 coins sul cartellino, ma costruendolo con il fodder del club (86x2 + 83x14) il costo reale si abbassa molto. Le probabilità non sono garantite, ma è comunque il miglior utilizzo possibile per il fodder in eccesso rispetto a tenerlo fermo nel club.

> 💡 **Principio base:** Il fodder che non usi è coins bloccati. Fallo girare, SBC, player pick, non importa. Un 84 rated fermo nel club vale zero.

## UCL: Arsenal in Finale, Cosa Cambia sul Mercato

Arsenal ha eliminato l'Atletico Madrid (2-1 aggregato) e conquista la finale UCL. Conseguenza diretta: le carte live Arsenal, **Hincapié e Eze**, riceveranno presto +1 overall e un terzo Play Style Plus. I prezzi delle carte Arsenal sono già saliti in attesa dell'upgrade. Le carte Atletico (Sorloth, Molina) sono crollate immediatamente dopo l'eliminazione.

> ⚠️ **PSG-Bayern stasera:** Dembélé vale 4,2M, Musiala 1,4M. Chi perde vede la carta dimezzarsi in poche ore. Se hai una di queste in squadra e non sei sicuro di tenerla, vendi prima del fischio d'inizio.

## TOTS League One: Le Carte da Tenere d'Occhio

Non è la settimana più hype della TOTS, ma ci sono carte con statistiche già confermate che meritano attenzione. Le più forti: **Vitinha** (98 dribbling, 4 PS+), **Sangaré** (96 dribbling e passo, Intercept+), **Nuno Mendes** (Intercept+, Bruiser, Rapid), **Aubameyang** (Quick, Rapid, sarà uno dei più veloci del gioco). Tieni d'occhio eventuali SBC di giocatori non inclusi nel team base: Hakimi, Dway e Jon Neves sono i nomi più attesi.

## Riepilogo

> **✓ DA FARE**
> • Vendere DC tradeable di valore prima di venerdì
> • Comprare 93 TOTS su bid a ~20K, uscire a 25K
> • Listare i 85–86 rated oggi, prima dei rewards
> • Tenere in club i DC 88–90 con ≤ 2 PS+ per l'EVO
>
> **✕ DA EVITARE**
> • Comprare DC top sul mercato ora, scenderanno venerdì
> • Tenere Dembélé o Musiala live se non ne sei convinto
> • Lasciare il fodder fermo nel club senza usarlo`,
    en: {
      title: "EA FC 26 TOTS: The Mega CB EVO, How to Make Coins & the Full Meta",
      description: "The max 90 mega EVO for centre-backs drops Friday. How to play the market, make coins flipping 93 TOTS cards, and what to expect from League One.",
      excerpt: "The max 90 mega EVO for centre-backs drops Friday. Market moves, coins with 93 TOTS, and what to expect from League One.",
      category: "TOTS",
      dateLabel: "6 May 2026",
      body: `We're deep into TOTS and this week has more to juggle than usual: a **big EVO dropping Friday**, UCL upgrades shaking up the market, and a few solid, low-risk ways to make coins. Here's what actually matters.

## Max 90 Centre-Back EVO: Requirements & What to Expect

Friday brings the first EVO of the year built for centre-backs, with these requirements:

> ✔ **Position:** Centre Back · **Max overall:** 90
> ✔ **Max PlayStyle Plus:** 2 · **Min base PlayStyles:** 10
> **Expected result: 3 PlayStyle Plus + stat boosts**

It's the first max 90 CB EVO to hand out 3 PS+, and the requirements are open enough to include cards with extra positions like CDM or full-back. Cards like **Micky van de Ven** (already 94 pace) or **Patrick Vieira Winter Wildcard** fit perfectly. Likely PS+: **Intercept+, Bruiser, Quick Step**. If Intercept+ is confirmed, Hincapié, already maxed out in price, becomes one of the best CBs in the game.

> ⚠️ **On the market:** Sell your valuable tradeable CBs **before Friday**, Tah, Jacob Ramon TOTS, Bremer TOTS. Once this EVO goes live, anyone sitting on evolvable cards in their club stops buying off the market. Prices drop. On the flip side, 88–90 rated CBs with ≤ 2 PS+ are already climbing on speculation, if you've got them, hold.

## How to Make Coins This Week

**93 TOTS cards on bids.** Right now they're going for 20,000 coins on bids. They climb to 23–24K at peak hours, and with no Weekend League rewards out, supply is lower than usual. The play is simple: snipe at 20K, list at 25K, walk away clean.

**85–86 rated fodder.** It's bounced back above 2,000 coins, and on Division Rivals rewards days it spikes to 2,200–2,300. List today, not tomorrow, once rewards drop, supply floods and prices tank.

**91+ TOTS Player Pick every two days.** It costs ~99,000 coins on the price tag, but building it with club fodder (86x2 + 83x14) brings the real cost way down. The odds aren't guaranteed, but it's still the best possible use for your excess fodder versus letting it rot in the club.

> 💡 **Core principle:** Fodder you don't use is locked-up coins. Keep it moving, SBC, Player Pick, doesn't matter. An 84 rated sitting in your club is worth zero.

## UCL: Arsenal in the Final, What Shifts on the Market

Arsenal knocked out Atletico Madrid (2-1 on aggregate) to reach the UCL final. Direct knock-on: the Arsenal live cards, **Hincapié and Eze**, will soon get +1 overall and a third PlayStyle Plus. Arsenal card prices have already climbed ahead of the upgrade. The Atletico cards (Sorloth, Molina) crashed the moment they went out.

> ⚠️ **PSG-Bayern tonight:** Dembélé is worth 4.2M, Musiala 1.4M. Whoever loses watches their card get cut in half within hours. If you've got one of these in your squad and you're not sure about keeping it, sell before kickoff.

## TOTS League One: Cards to Keep an Eye On

It's not the most hyped TOTS week, but there are cards with already-confirmed stats worth watching. The standouts: **Vitinha** (98 dribbling, 4 PS+), **Sangaré** (96 dribbling and pace, Intercept+), **Nuno Mendes** (Intercept+, Bruiser, Rapid), **Aubameyang** (Quick, Rapid, he'll be one of the fastest in the game). Keep an eye out for any SBCs of players left out of the base team: Hakimi, Dway and Jon Neves are the most anticipated names.

## Summary

> **✓ DO**
> • Sell valuable tradeable CBs before Friday
> • Snipe 93 TOTS on bids at ~20K, exit at 25K
> • List your 85–86 rated today, ahead of rewards
> • Hold 88–90 CBs with ≤ 2 PS+ in your club for the EVO
>
> **✕ DON'T**
> • Buy top CBs off the market now, they'll drop Friday
> • Hold Dembélé or Musiala live if you're not sold on them
> • Leave fodder sitting in your club unused`,
    },
  },
  {
    slug: "migliori-giocatori-per-ruolo-fc26",
    title: "Migliori giocatori per ruolo su FC 26: la guida completa per 100K, 500K e 1 milione",
    description:
      "Da portiere ad attaccante, le carte più forti della meta attuale divise per budget. Quale squadra puoi costruire con quello che hai?",
    category: "Guide",
    date: "2026-05-02",
    dateLabel: "2 Maggio 2026",
    readingTime: "8 min",
    excerpt:
      "Da portiere ad attaccante, le carte più forti della meta divise per budget: 100K, 500K e 1 milione. Quale squadra puoi costruire?",
    body: `Con la TOTS in pieno svolgimento il mercato di FC 26 si è completamente trasformato. Nuove carte ovunque, prezzi che cambiano ogni giorno, e la domanda che tutti si fanno è sempre la stessa: **con quello che ho, cosa compro?** Ho analizzato ogni ruolo per tre fasce di budget diverse, 100K, 500K e 1 milione, per darti una risposta concreta. Partiamo.

> 🎯 **Cosa cercare in ogni carta:** prima di tutto i play style. Le caratteristiche più importanti in questo meta sono: **Lengthy** per difensori e ali, **Finesse Shot + Incisive Pass + Tiki-Taka** per centrocampisti e attaccanti, **Quick Step** praticamente ovunque. Con questi play style una carta da 50K può battere una da 500K nelle mani sbagliate.

## Portieri

Per il portiere le due caratteristiche che contano davvero sono **Footwork** e **Far Reach**. Se una carta le ha entrambe più una statura decente, sei già sulla strada giusta.

**100K →** Manuel. L'ho visto in campo e fa soffrire, copre la porta in modo fastidioso e sorprende. A quel prezzo è un affare.
**500K →** Icon CDM. Affidabile, nessuna sorpresa negativa, prezzo giusto.
**1M+ →** Donnarumma Team of the Year. Ancora lui, ancora il migliore. La versione TOTY ha play style superiori alla TOTS, non farti ingannare dal numero sulla carta.

## Terzino Destro

La parola chiave qui è **Lengthy**. Un terzino lungo in fascia fa la differenza ogni partita, recupera posizione, chiude le azioni avversarie, e in fase offensiva spinge con continuità.

**100K →** Kama (circa 40K). Gioca nel campionato francese, è 192 cm, può essere Lengthy con la chimica giusta. Ha play style offensivi e difensivi. Carta completa a prezzo ridicolo.
**500K →** Pestra (circa 75K, sì, costa molto meno del budget). Probabilmente il miglior terzino destro del gioco in questo momento.
**1M+ →** Kasparai. L'upgrade su Lucy Bronze che era il riferimento della posizione prima della TOTS.

## Difensori Centrali

Oltre ai soliti intercept e anticipate, c'è un play style spesso sottovalutato che fa la differenza nei centrali: **Quick Step**. Un difensore con Quick Step recupera molto più facilmente sugli attaccanti veloci.

**100K →** Kwan (circa 100K). Intercept, anticipate e Quick Step silver. Solido, affidabile, non ti tradisce.
**500K →** Jakob Boram (circa 200K, il miglior centrale del gioco a quel prezzo). 196 cm, contrasta tutto, fisicamente impossibile da spostare.
**1M+ →** Bremer. Sempre tra i migliori, non sbaglia mai. Se hai già Bremer non cambiare.

## Terzino Sinistro

**100K →** Reach (circa 34K). Lengthy con la chimica giusta, Quick Step, Intercept. L'unica cosa che manca è Bruiser, ma a 34K non puoi lamentarti.
**500K →** Stout (circa 40K). Non è Lengthy, ma velocità e qualità difensiva fuori categoria.
**1M+ →** Nico O'Reilly. SBC completabile, 192-193 cm, Lengthy con la chimica giusta, Bruiser. Tiranneggia ogni ala avversaria.

## Centrocampisti Centrali

**100K →** Sano. Uno dei centrocampisti più veloci palla al piede che abbia usato. Si muove come un attaccante o un'ala pur giocando in mezzo.
**500K →** Heckney (circa 312K). 96 di fisico, può giocare sia da CAM che da CDM, four star skills, five star weak foot, 178 cm.
**1M+ →** McTominay TOTS. Ti sembra di giocare con 12 giocatori in campo. Bruiser in pressing, fisico brutale, recupera palle dappertutto.

## Trequartista (CAM)

**100K →** Aander (circa 120K). Finesse shot, game changer, Tiki-Taka, incisive pass. Se giocasse in Premier League costerebbe 500-600K.
**500K →** Bachel (circa 300K). Finesse, Tiki-Taka, low driven, incisive. Ha qualcosa di speciale palla al piede.
**1M+ →** Mariona TOTS. La migliore CAM del gioco in questo momento. Meglio della versione TOTY.

## Ala Destra

**100K →** Ryer (circa 50K). Play style di passaggio completi, finesse shot, game changer. Impossibile sbagliare.
**500K →** Tripic. Probabilmente la scoperta della stagione. Gioca in Norvegia, sconosciuto prima di questa TOTS, ma è diventato uno dei terzini più usati del gioco.
**1M+ →** Embu (SBC). Quick Step e Rapid insieme, combinazione devastante. Probabilmente la miglior ala destra del gioco.

## Ala Sinistra

**100K →** Alik Begoic (esattamente 100K). Game changer, quick step, technical, finesse, low driven, incisive, rapid. 185 cm quindi forte fisicamente.
**500K →** PZ o similare con Pink play style. Il Pink sul lato sinistro è fondamentale per tagliare dentro.
**1M+ →** Shelling (o simile top tier). Semplicemente la carta più veloce del gioco.

## Attaccante

I cinque play style che cerco sempre in un centravanti: **Incisive Pass, Tiki-Taka, Game Changer, Low Driven, Finesse Shot**. Chi li ha tutti è una carta da prendere a prescindere dal nome.

**100K →** Shah Pedro (circa 45K). Li ha tutti e cinque. Se sei a budget, questa è la scelta da fare subito.
**500K →** Mateo Fantasy FC, 99 tiro, incisive, finesse, tutto quello che serve. Finalizza tutto.
**1M+ →** Salma Paloulo. 99 tiro, velocità estrema, difficile da togliere palla. Con la chimica Sniper o Architect diventa Lengthy.

> 💡 **La cosa che mi colpisce di questa meta:** alcune delle carte più forti del gioco costano meno di 100K. Kama, Pestra, Stout, Shah Pedro, Ryer, tutte carte eccellenti a prezzi ridicoli. Su FC 26 il nome non conta: contano i play style. E questi li hanno tutti.`,
    en: {
      title: "Best Players by Position in FC 26: Full Guide for 100K, 500K and 1 Million",
      description: "From keeper to striker, the strongest meta cards split by budget. What squad can you build with what you've got? Budget-by-budget breakdown.",
      excerpt: "From keeper to striker, the strongest meta cards split by budget: 100K, 500K and 1 million. What squad can you actually build?",
      category: "Guide",
      dateLabel: "2 May 2026",
      body: `With TOTS in full swing the FC 26 market has completely flipped. New cards everywhere, prices shifting by the day, and everyone's asking the same question: **with what I've got, what do I buy?** I've broken down every position across three budget tiers, 100K, 500K and 1 million, to give you a straight answer. Let's go.

> 🎯 **What to look for in every card:** PlayStyles first. The ones that matter most in this meta are: **Lengthy** for defenders and wingers, **Finesse Shot + Incisive Pass + Tiki-Taka** for midfielders and attackers, and **Quick Step** basically everywhere. With these PlayStyles a 50K card can out-perform a 500K one in the wrong hands.

## Goalkeepers

For keepers the two traits that actually matter are **Footwork** and **Far Reach**. If a card has both plus a decent frame, you're already on the right track.

**100K →** Manuel. I've used him on the pitch and he's a menace, covers the goal in an annoying way and pulls off saves you don't expect. At that price he's a steal.
**500K →** Icon CDM. Reliable, no nasty surprises, fair price.
**1M+ →** Donnarumma Team of the Year. Still him, still the best. The TOTY version has better PlayStyles than the TOTS, don't let the number on the card fool you.

## Right Back

The keyword here is **Lengthy**. A lengthy fullback out wide makes a difference every game, recovers position, shuts down attacks down the flank, and pushes forward non-stop going the other way.

**100K →** Kama (around 40K). Plays in the French league, he's 192 cm, can be Lengthy with the right chemistry. Has both attacking and defending PlayStyles. Complete card at a ridiculous price.
**500K →** Pestra (around 75K, yeah, way under budget). Probably the best right back in the game right now.
**1M+ →** Kasparai. The upgrade on Lucy Bronze, who was the benchmark for the position before TOTS.

## Center Backs

Beyond the usual Intercept and Anticipate, there's one PlayStyle that's often slept on but makes a real difference for center backs: **Quick Step**. A CB with Quick Step recovers far more easily against pacey attackers.

**100K →** Kwan (around 100K). Intercept, Anticipate and Quick Step (silver). Solid, reliable, won't let you down.
**500K →** Jakob Boram (around 200K, the best CB in the game at that price). 196 cm, wins everything, physically impossible to shift.
**1M+ →** Bremer. Always among the best, never puts a foot wrong. If you already have Bremer, don't change.

## Left Back

**100K →** Reach (around 34K). Lengthy with the right chemistry, Quick Step, Intercept. The only thing missing is Bruiser, but at 34K you can't complain.
**500K →** Stout (around 40K). Not Lengthy, but the pace and defensive quality are out of this league.
**1M+ →** Nico O'Reilly. Completable SBC, 192-193 cm, Lengthy with the right chemistry, Bruiser. Bullies every winger he faces.

## Central Midfielders

**100K →** Sano. One of the fastest midfielders on the ball I've used. Moves like a striker or a winger despite playing in the middle.
**500K →** Heckney (around 312K). 96 physical, can play both CAM and CDM, four star skills, five star weak foot, 178 cm.
**1M+ →** McTominay TOTS. Feels like you've got 12 players on the pitch. Bruiser in the press, brutal physicality, wins the ball back everywhere.

## Attacking Midfielder (CAM)

**100K →** Aander (around 120K). Finesse Shot, Game Changer, Tiki-Taka, Incisive Pass. If he played in the Premier League he'd cost 500-600K.
**500K →** Bachel (around 300K). Finesse, Tiki-Taka, Low Driven, Incisive. Something special on the ball.
**1M+ →** Mariona TOTS. The best CAM in the game right now. Better than the TOTY version.

## Right Wing

**100K →** Ryer (around 50K). Full passing PlayStyles, Finesse Shot, Game Changer. Impossible to get wrong.
**500K →** Tripic. Probably the find of the season. Plays in Norway, a complete unknown before this TOTS, but he's become one of the most used wingers in the game.
**1M+ →** Embu (SBC). Quick Step and Rapid together, a devastating combo. Probably the best right winger in the game.

## Left Wing

**100K →** Alik Begoic (exactly 100K). Game Changer, Quick Step, Technical, Finesse, Low Driven, Incisive, Rapid. 185 cm so he holds up physically too.
**500K →** PZ or similar with the Pink PlayStyle. Pink on the left side is essential for cutting inside.
**1M+ →** Shelling (or a similar top tier). Simply the fastest card in the game.

## Striker

The five PlayStyles I always want in a striker: **Incisive Pass, Tiki-Taka, Game Changer, Low Driven, Finesse Shot**. Anyone who has all five is a buy regardless of the name.

**100K →** Shah Pedro (around 45K). Has all five. If you're on a budget, this is the one to grab right away.
**500K →** Mateo Fantasy FC, 99 shooting, Incisive, Finesse, everything you need. Finishes everything.
**1M+ →** Salma Paloulo. 99 shooting, extreme pace, hard to dispossess. With Sniper or Architect chemistry she turns Lengthy.

> 💡 **What strikes me about this meta:** some of the strongest cards in the game cost less than 100K. Kama, Pestra, Stout, Shah Pedro, Ryer, all excellent cards at ridiculous prices. On FC 26 the name doesn't matter: the PlayStyles do. And these cards have them all.`,
    },
  },
  {
    slug: "bundesliga-tots-migliori-carte-fc26",
    title: "Bundesliga TOTS FC 26: chi comprare e chi evitare secondo me",
    description:
      "Da Taw e Schlotterbeck in difesa a Mika Elise ala destra, Kane e Ronaldo in attacco: la guida completa alle migliori carte meta della Bundesliga TOTS.",
    category: "TOTS",
    date: "2026-04-29",
    dateLabel: "29 Aprile 2026",
    readingTime: "7 min",
    excerpt:
      "Da Taw e Schlotterbeck a Mika Elise, Kane e Ronaldo: la guida completa alle migliori carte meta della Bundesliga TOTS.",
    body: `La Bundesliga TOTS è arrivata e il mercato si è scatenato. Prezzi che crollano, carte che esplodono, e la solita domanda che mi arriva ogni giorno in DM: **"Fabio, cosa compro?"**. Ho analizzato tutto ruolo per ruolo, con gli occhi di chi questo gioco lo conosce dal di dentro. Ecco la mia guida completa, senza giri di parole.

> ⚡ **Regola d'oro sul mercato TOTS:** se pacchi una carta forte il venerdì del drop, vendila subito. 24-48 ore dopo puoi ricomprarla al 40-50% del prezzo di vendita. Vale sempre, ogni promo, ogni anno.

## Portieri, Nessuna Rivoluzione

In porta la situazione è stabile. Kubul rimane una delle scelte più solide e il suo prezzo è sceso rispetto ai giorni scorsi, buon momento per prenderlo se ti manca. Buffon, Yashin e Suvenov completano un reparto dove la qualità non manca, ma le novità neanche. Se hai già un portiere che funziona, non c'è urgenza di cambiare.

## Difensori Centrali, La Coppia del Momento

Qui si inizia a parlare sul serio. La combo **Tahw + Schlotterbeck** è attualmente tra le migliori coppie di centrali che puoi mettere in campo su FC 26. Entrambi hanno tutti i play style che cerchi: 90 pace per Taw, 88 per Schlotterbeck, 95 e 96 di difesa, 94 di fisico entrambi.

Se il budget non ti permette questa coppia, scendi di prezzo con Yan Couat. Sul budget medio Van Dijk e Puyol restano scelte solide. Se vuoi il meglio del meglio, **Saliba e Gabriel** sono ancora i re assoluti della posizione, ma preparati a spendere.

## Terzini, Serve Varietà

A sinistra tante scelte già note: Grimaldo è la novità della Bundesliga TOTS e merita attenzione. Cucurella, Cole, Theo Hernandez, De Marco restano tra i migliori, e i prezzi stanno scendendo.

A destra la storia è simile: prezzi in calo grazie all'abbondanza di carte. Se giochi una squadra italiana, il duello tra Mhan e il TOTS Palmero è interessante. Sul budget alto, Cafù e i due Tam sono le scelte premium.

## Centrocampisti Difensivi, Kimmich è un Must Buy

Per la Liga vai su Tchouaméni, per la Premier League Declan Rice o Raven Barrick. Ma il vero acquisto da fare adesso, se costruisci una squadra tedesca, è **Joshua Kimmich**. Costa circa 1.4 milioni, ha anticipazione e pink paws, e in mezzo al campo fa la differenza ogni partita.

## Mezzali e Trequartisti, Joao Felix è il Nuovo Re

In mezzo al campo la qualità non manca. Tony Cruz e Marks formano una coppia con visione e fisico. Locatelli è ottima per chi gioca Serie A, McTominay continua a essere affidabile, e Bellingham resta forte.

Ma la carta da tenere d'occhio è **Joao Felix**. Meta rating 95.2, finesse shot, quick step, passaggio incisivo, 90 pace, 96 tiro e dribbling, five star five star. È semplicemente la carta più completa in quella zona di campo adesso.

Da segnalare anche **Juan Ma**, novità assoluta: 91 pace, 96 passaggi, finesse shot, dribbling incisivo. Spesso sottovalutata perché meno conosciuta.

## Ala Destra, Mika Elise è il Re del Meta

Parliamo chiaro: **Mika Elise è attualmente la migliore ala destra del gioco**. La sua carta TOTS parla da sola: 96 pace, 97 dribbling, 96 passaggi, 94 tiro, five star four star, con finesse shot, quick step e passaggio incisivo.

Sul budget medio Matsala, Vinicius Junior e Jamal restano scelte solide. Tra le opzioni economiche, Tripic, sconosciuto fino a poche settimane fa, sta diventando una delle carte più usate del gioco.

## Ala Sinistra, Bou o Luis Diaz?

Qui c'è una cosa che mi fa storcere il naso, e la dico chiaramente: **Bou è meglio di Luis Diaz** su FC 26. Dal punto di vista del gioco è così, i numeri lo confermano. Ma da appassionato di calcio vero, trovo difficile accettarlo.

Questo è esattamente uno dei problemi di FC 26: il legame tra prestazioni reali e valore virtuale si rompe quando EA decide di spingere certe carte. Se hai una squadra del Bayern, prendi Bou. Altrimenti, Luis Diaz resta di altissimo livello. Sul budget medio Doku, Gordon e Williams sono eccellenti.

## Attaccanti, Kane o Ronaldo?

Il confronto più atteso. **Harry Kane** costa circa 11.4 milioni, ha finesse shot, low driven shot, power shot e technical dribbling. 91 pace, uno dei più lenti, ma 98 di tiro, il migliore in assoluto nel gioco.

**Cristiano Ronaldo** costa circa 6 milioni. Quick step, low driven shot, finesse shot, tre play style plus. 93 pace e dribbling, 96 tiro. Five star five star, e questo per molti è decisivo.

> ⚖️ **Il mio verdetto:** Kane è il giocatore più completo dei due su carta. Ronaldo ha il five star five star e costa la metà. Se giochi molto in area con un attaccante fisso, Kane. Se vuoi flessibilità e skill moves, Ronaldo.

## Il Punto sul Mercato

I prezzi delle carte Bundesliga TOTS stanno scendendo rapidamente, come sempre dopo il drop. Non comprare di fretta il venerdì: **aspetta 48-72 ore**, i prezzi calano sempre. L'unica eccezione sono le carte con utility immediata per SBC o EVO in corso.`,
    en: {
      title: "Bundesliga TOTS FC 26: Who to Buy and Who to Skip",
      description: "From Taw and Schlotterbeck at the back to Mika Elise on the right wing, Kane and Ronaldo up top: the complete guide to the best meta cards of Bundesliga TOTS.",
      excerpt: "From Taw and Schlotterbeck to Mika Elise, Kane and Ronaldo: the complete guide to the best Bundesliga TOTS meta cards.",
      category: "TOTS",
      dateLabel: "29 April 2026",
      body: `Bundesliga TOTS has dropped and the market has gone wild. Prices crashing, cards popping off, and the same question hitting my DMs every single day: **"Fabio, what do I buy?"**. I broke it all down position by position, with the eyes of someone who knows this game inside out. Here's my full guide, no fluff.

> ⚡ **Golden rule for the TOTS market:** if you pack a strong card on drop Friday, sell it right away. 24-48 hours later you can re-buy it at 40-50% of what you sold it for. Works every time, every promo, every year.

## Goalkeepers, No Revolution

Between the sticks things are stable. Kubul is still one of the most solid picks and his price has dropped over the last few days, good moment to grab him if you're missing one. Buffon, Yashin and Suvenov round out a position where quality isn't lacking, but neither is anything new. If you already have a keeper that works, there's no rush to switch.

## Center Backs, The Pairing of the Moment

Now we're talking. The **Tahw + Schlotterbeck** combo is currently one of the best CB pairings you can put on the pitch in FC 26. Both have every play style you're after: 90 pace for Taw, 88 for Schlotterbeck, 95 and 96 defending, 94 physical on both.

If the budget won't stretch to that pairing, drop down to Yan Couat. On a mid budget Van Dijk and Puyol are still solid picks. If you want the best of the best, **Saliba and Gabriel** are still the absolute kings of the position, but be ready to spend.

## Full Backs, You Need Variety

On the left there are plenty of familiar names: Grimaldo is the fresh Bundesliga TOTS card and deserves attention. Cucurella, Cole, Theo Hernandez, De Marco are still among the best, and prices are dropping.

On the right it's a similar story: prices falling thanks to the flood of cards. If you run an Italian side, the battle between Mhan and the TOTS Palmero is interesting. On the high budget, Cafu and the two Tam are the premium picks.

## Defensive Midfielders, Kimmich is a Must Buy

For La Liga go Tchouameni, for the Premier League Declan Rice or Raven Barrick. But the real buy to make right now, if you're building a German side, is **Joshua Kimmich**. He goes for around 1.4 million, has anticipate and pink paws, and he makes the difference in midfield every single game.

## Box-to-Box and CAMs, Joao Felix is the New King

In the middle of the park there's no shortage of quality. Tony Cruz and Marks form a pairing with vision and physicality. Locatelli is great if you run Serie A, McTominay keeps being reliable, and Bellingham is still strong.

But the card to keep an eye on is **Joao Felix**. 95.2 meta rating, finesse shot, quick step, incisive pass, 90 pace, 96 shooting and dribbling, five star five star. He's simply the most complete card in that area of the pitch right now.

Worth flagging too is **Juan Ma**, a complete newcomer: 91 pace, 96 passing, finesse shot, incisive dribbling. Often slept on because he's less well known.

## Right Wing, Mika Elise is the King of the Meta

Let's be clear: **Mika Elise is currently the best right winger in the game**. Her TOTS card speaks for itself: 96 pace, 97 dribbling, 96 passing, 94 shooting, five star four star, with finesse shot, quick step and incisive pass.

On a mid budget Matsala, Vinicius Junior and Jamal are still solid picks. Among the cheaper options, Tripic, a nobody until a few weeks ago, is becoming one of the most used cards in the game.

## Left Wing, Bou or Luis Diaz?

Here's something that rubs me the wrong way, and I'll say it straight: **Bou is better than Luis Diaz** in FC 26. From a gameplay standpoint that's just the truth, the numbers back it up. But as someone who loves real football, I find it hard to accept.

This is exactly one of FC 26's problems: the link between real-life performance and virtual value breaks down when EA decides to push certain cards. If you have a Bayern side, get Bou. Otherwise, Luis Diaz is still top tier. On a mid budget Doku, Gordon and Williams are excellent.

## Strikers, Kane or Ronaldo?

The most anticipated head-to-head. **Harry Kane** costs around 11.4 million, with finesse shot, low driven shot, power shot and technical dribbling. 91 pace, one of the slowest, but 98 shooting, the best in the entire game.

**Cristiano Ronaldo** costs around 6 million. Quick step, low driven shot, finesse shot, three play style plus. 93 pace and dribbling, 96 shooting. Five star five star, and for a lot of people that's the dealbreaker.

> ⚖️ **My verdict:** Kane is the more complete player of the two on paper. Ronaldo has five star five star and costs half as much. If you play a lot inside the box with a fixed striker, Kane. If you want flexibility and skill moves, Ronaldo.

## The State of the Market

Bundesliga TOTS card prices are dropping fast, like always after the drop. Don't panic-buy on Friday: **wait 48-72 hours**, prices always come down. The only exception is cards with immediate utility for an ongoing SBC or EVO.`,
    },
  },
  {
    slug: "come-difendere-attaccare-fc26",
    title: "Come imparare a difendere e attaccare su FC 26: la guida completa",
    description:
      "Distanze, switching, aggressione, inserimenti e player lock: tutto quello che devi sapere per passare dalla Divisione 10 all'Elite. Con video.",
    category: "Guide",
    date: "2026-04-24",
    dateLabel: "24 Aprile 2026",
    readingTime: "10 min",
    excerpt:
      "Distanze, switching, aggressione, inserimenti e player lock: tutto per passare dalla Divisione 10 all'Elite. Con video.",
    body: `Questo articolo raccoglie tutto quello che devi sapere per migliorare davvero su EA FC 26, dalla Divisione 10 fino all'Elite. **Non teorie generiche: concetti precisi, applicabili da subito**, frutto di anni di competizioni internazionali, due Mondiali FIFA e centinaia di sessioni di coaching.

▶ Guarda il video completo (50 minuti di coaching gratuito): https://www.youtube.com/watch?v=VoccWsVV5mU

Struttura semplice: prima la **fase difensiva** (distanze, switching, aggressione, temporeggio), poi la **fase offensiva** (inserimenti, protezione palla, player lock, filtranti), e infine i **3 errori che fanno quasi tutti**.

## 1. L'importanza delle Distanze

Il primo concetto che devi interiorizzare è quello delle **distanze**. La distanza è lo spazio tra il portatore di palla avversario e il tuo giocatore più vicino. Sembra banale, ma è la base di tutto.

L'errore classico dei giocatori di Divisione 6-10 è andare addosso al portatore di palla con qualsiasi giocatore, anche con la punta. Il risultato? Un movimento del corpo, una X al terzino, e sei già superato. **Se il tuo avversario ha più opzioni di passaggio, non devi aggredire, devi coprire.**

> 📐 **La regola delle distanze:** distanze larghe = temporeggia e marca le linee di passaggio. Distanze strette (gabbia) = aggredisci col giocatore dietro la linea della palla. Mai con quello davanti.

Con le punte devi marcare **i mediani**, non i difensori centrali. Quando un giocatore imposta, il primo passaggio va quasi sempre al terzino o al mediano. Se blocchi quella linea, lo costringi a giocare sul terzino, più gestibile per te.

## 2. Lo Switching: Analogico Destro e L1

Saper cambiare giocatore velocemente, lo **switching**, è la skill che più di ogni altra separa un buon difensore da uno scarso. Due modi:

**Analogico destro** → usalo nella fase di copertura. Muovi l'analogico nella direzione del giocatore che vuoi prendere. È il metodo più preciso perché sei tu a scegliere chi prendere.

**L1** → usalo per aggredire. Quando l'avversario è in gabbia, L1 ti darà il giocatore più vicino al portatore. Ma attenzione: **se ti dà il giocatore di fronte, non aggredire con quello**. Switcha con l'analogico destro e prendi quello dietro la linea della palla.

## 3. Aggressione vs Temporeggio

**Temporeggio:** L2 + R2 tenuti premuti, rimani in posizione. Non cammini indietro, stai fermo sulla linea del passaggio. Il temporeggio è un muro: lui viene addosso, tu intercetti.

**Aggressione:** quando l'avversario è in gabbia, corri addosso con R2 e fai il contrasto col tasto del tiro (cerchio/B). **Non usare la X per aggredire**, la X in difesa avanzata si usa solo spalla a spalla sulla fascia con giocatori fisici.

> ⚡ **Il passaggio chiave:** prima corro per prendere posizione sulla linea del passaggio, poi temporeggio. Non temporeggiare mai da lontano.

Regola d'oro: **non fare mai l'aggressione coi difensori centrali**. Se sbagli il contrasto con un centrale, l'attaccante si trova davanti alla porta con spazio libero. Aggredisci sempre con mediani, esterni o attaccanti.

## 4. Gli Inserimenti: smetti di correre, fai correre gli altri

L'errore numero uno in attacco è prendere la palla e correre. **Su FC 26 non devi correre tu, devi far correre i giocatori senza palla.** Più sei fermo con la palla e più l'avversario non riesce a switchare i difensori, creando buchi.

**L1 + direzione** → manda il giocatore più vicino in profondità nella direzione che indichi con l'analogico sinistro.
**L1 + X** → inserimento standard del giocatore davanti a te.

> 🏃 **Attenzione:** se fai L1 verso un giocatore e poi L1 verso un altro, il primo torna in posizione. Aspetta che il primo raggiunga la posizione offensiva, poi inserisci il secondo per creare superiorità numerica in area.

## 5. Protezione della Palla

Concetto fisico semplicissimo: se metti il corpo davanti alla palla, l'avversario non può rubartela. **Analogico sinistro sempre in protezione**, orientato in modo che il tuo corpo faccia da scudo tra l'avversario e il pallone. Quando vuoi prendere velocità senza perdere il controllo, usa **R1 (technical dribbling)** invece della corsa normale.

## 6. Player Lock: l'arma dei pro in contropiede

Il **player lock** va attivato nelle impostazioni (Aggancia giocatori → Sì). Premendo entrambi gli analogici puoi muovere liberamente un giocatore specifico, indipendentemente da dove sia la palla.

Quando usarlo: principalmente nei **contropiedi**, quando la difesa avversaria è alta. Mandi in profondità il giocatore con player lock, poi gli fai il filtrante. Serve un giocatore con play style **Tiki-Taka e Triangolo**, senza quei due play style, il filtrante di prima non viene eseguito correttamente anche con 99 di passaggio.

## I 3 Errori che Fanno Quasi Tutti

**Errore 1, Correre troppo in attacco.** La corsa normale stacca la palla dai piedi. Cammina, usa i movimenti di corpo con l'analogico sinistro, usa R1 per prendere velocità. Corri solo quando hai già superato l'avversario.

**Errore 2, Usare il triangolo nei passaggi normali.** Il triangolo non è un passaggio normale, è un filtrante in profondità. Si usa solo dopo L1, quando hai già mandato un giocatore in profondità.

**Errore 3, Tiro assistito attivo.** Il tiro assistito lascia alla CPU il controllo dell'angolo e della potenza. **Disattiva il tiro assistito**: più controllo, più gol.`,
    en: {
      title: "How to Defend and Attack on FC 26: The Complete Guide",
      description: "Distances, switching, jockeying, runs and player lock: everything you need to climb from Division 10 to Elite on EA FC 26. Video included.",
      excerpt: "Distances, switching, jockeying, runs and player lock: everything to climb from Division 10 to Elite. Video included.",
      category: "Guide",
      dateLabel: "24 April 2026",
      body: `This article pulls together everything you need to actually get better at EA FC 26, from Division 10 all the way to Elite. **No generic theory: precise, ready-to-use concepts**, built from years of international competition, two FIFA World Cups and hundreds of coaching sessions.

▶ Watch the full video (50 minutes of free coaching): https://www.youtube.com/watch?v=VoccWsVV5mU

Simple structure: first the **defensive phase** (distances, switching, jockeying, containing), then the **attacking phase** (runs, shielding, player lock, through balls), and finally the **3 mistakes almost everyone makes**.

## 1. Why Distances Matter

The first concept you need to internalize is **distances**. Distance is the gap between the opponent on the ball and your nearest player. It sounds obvious, but it's the foundation of everything.

The classic Division 6-10 mistake is charging the ball carrier with any player, even your striker. The result? A body feint, an X on the full-back, and you're already beaten. **If your opponent has more passing options, don't press, cover.**

> 📐 **The distance rule:** wide distances = jockey and mark the passing lanes. Tight distances (the cage) = press with the player behind the ball line. Never with the one in front.

With your strikers you mark **the midfielders**, not the center-backs. When a player builds up, the first pass almost always goes to the full-back or the holding midfielder. Block that lane and you force him onto the full-back, much easier for you to handle.

## 2. Switching: Right Stick and L1

Switching players quickly is the single skill that separates a good defender from a bad one. Two ways:

**Right stick** → use it in the covering phase. Flick the stick toward the player you want to grab. It's the most precise method because you decide who you take.

**L1** → use it to press. When your opponent is in the cage, L1 gives you the player nearest to the ball carrier. But watch out: **if it gives you the player in front, don't press with him**. Switch with the right stick and take the one behind the ball line.

## 3. Pressing vs Jockeying

**Jockeying:** hold L2 + R2, stay in position. You don't backpedal, you hold your ground on the passing lane. Jockeying is a wall: he comes at you, you intercept.

**Pressing:** when your opponent is in the cage, charge in with R2 and tackle with the shoot button (circle/B). **Don't use X to press**, in advanced defending, X is only for shoulder-to-shoulder battles down the wing with physical players.

> ⚡ **The key step:** first I run to get position on the passing lane, then I jockey. Never jockey from a distance.

Golden rule: **never press with your center-backs**. Miss a tackle with a center-back and the striker is through on goal with open space. Always press with midfielders, wingers or forwards.

## 4. Runs: Stop Sprinting, Make Others Run

The number one mistake in attack is grabbing the ball and sprinting. **On FC 26 you shouldn't run, you make your off-the-ball players run.** The more you stay still on the ball, the harder it is for your opponent to switch defenders, which opens up gaps.

**L1 + direction** → sends the nearest player on a run in the direction you point with the left stick.
**L1 + X** → standard run from the player ahead of you.

> 🏃 **Watch out:** if you L1 toward one player and then L1 toward another, the first one returns to position. Wait for the first to reach the attacking spot, then trigger the second to create an overload in the box.

## 5. Shielding the Ball

Dead-simple physical concept: put your body in front of the ball and your opponent can't take it. **Left stick always in shield position**, angled so your body screens the opponent off the ball. When you want to pick up pace without losing control, use **R1 (technical dribbling)** instead of a normal sprint.

## 6. Player Lock: The Pros' Counter-Attack Weapon

**Player lock** has to be turned on in the settings (Player Lock → On). Click both sticks and you can freely move a specific player, no matter where the ball is.

When to use it: mainly on **counter-attacks**, when the opponent's defense is high. You send the player-locked man in behind, then thread the through ball. You need a player with the **Tiki Taka and Trivela** PlayStyles, without those two, the first-time through ball won't fire properly even with 99 passing.

## The 3 Mistakes Almost Everyone Makes

**Mistake 1, Sprinting too much in attack.** A normal sprint knocks the ball off your feet. Walk, use body feints with the left stick, use R1 to pick up pace. Only sprint once you've already beaten your man.

**Mistake 2, Using triangle for normal passes.** Triangle isn't a normal pass, it's a through ball in behind. You only use it after L1, once you've already sent a player on a run.

**Mistake 3, Assisted shooting on.** Assisted shooting hands the CPU control over angle and power. **Turn off assisted shooting**: more control, more goals.`,
    },
  },
  {
    slug: "como-gaming-club-campione-eserie-a-2026",
    title: "Como Gaming Club campione d'Italia: Vejrgang domina la eSerie A 2026",
    description:
      "Al Comicon di Napoli il Como Gaming Club conquista il titolo trascinato da Anders Vejrgang. Finale epica contro il Torino FC Esports: 9-5.",
    category: "eSports",
    date: "2026-04-18",
    dateLabel: "18 Aprile 2026",
    readingTime: "5 min",
    excerpt:
      "Al Comicon di Napoli il Como Gaming Club conquista il titolo trascinato da Anders Vejrgang. Finale epica contro il Torino: 9-5.",
    body: `Al Comicon di Napoli 2026, sotto i riflettori dell'Esports Stage, si è scritta una pagina di storia per il calcio virtuale italiano. Il **Como Gaming Club** si è laureato Campione d'Italia della sesta edizione della eSerie A Goleador, il campionato virtuale ufficiale della Lega Calcio Serie A. Il protagonista assoluto? **Anders Vejrgang**, considerato tra i migliori pro player del mondo su EA Sports FC.

Un torneo che ha coinvolto i team eSports di 16 club della massima serie italiana, concluso con una finale da brividi: **9-5 contro il Torino FC Esports**, campione in carica.

## Una Stagione da Manuale

La sesta edizione della eSerie A Goleador è stata probabilmente la più combattuta di sempre. Una regular season invernale intensa ha selezionato le migliori squadre, sfidatesi poi nella fase finale di Napoli con un format a eliminazione diretta.

Le semifinali hanno regalato spettacolo: **Sassuolo eSports contro Torino FC Esports** da un lato, **Como Gaming Club contro Hellas Verona FC** dall'altro.

> 🎮 **Curiosità tattica:** la finale Como-Torino ha riproposto esattamente lo stesso incrocio con cui le due squadre avevano aperto la Regular Season. Un cerchio perfetto.

## Vejrgang: Quando il Talento Non Ha Spiegazioni

Se il Como Gaming Club ha alzato la coppa, il merito è in larga parte di **Anders Vejrgang**. Dopo un primo tempo equilibrato, il danese ha alzato il livello in maniera devastante nella ripresa. Il risultato finale di **9-5** racconta solo in parte la superiorità: tecnica sopraffina, lettura del gioco avanzata, capacità di sfruttare ogni minima lacuna difensiva.

Per chi studia il gioco come me, da ex pro player e coach, vedere Vejrgang in finale è stato un master class. **Non si tratta solo di skill meccaniche**: è la capacità di mantenere la lucidità tattica sotto pressione che separa i campioni dai buoni giocatori.

## Cosa Significa per l'eSports Italiano

La vittoria va oltre il trofeo. È la dimostrazione che il modello eSports legato ai club di calcio professionistici funziona. Luigi De Siervo, AD della Lega Calcio Serie A, ha sottolineato come portare la finale al Comicon sia stata "la mossa giusta" per raggiungere la Gen Z.

## Proiezione Internazionale

Grazie all'accesso alle semifinali, quattro club, **Sassuolo, Torino, Como e Hellas Verona**, hanno staccato il pass per la **League Phase della eChampions League** (15-16 maggio 2026). Sassuolo e Torino, come finalisti, si sono qualificati anche per il **EA Sports FC Pro World Championship** (22-26 luglio 2026).

> 🇮🇹 **Il punto di vista di un ex pro:** vedere squadre italiane qualificate alla eChampions League e al Mondiale è qualcosa che fino a qualche anno fa sembrava lontano. Il livello del nostro movimento eSports è cresciuto enormemente.

## Il Livello Sale: Cosa Devi Fare Tu

Guardare una finale come questa dovrebbe farti riflettere: **il gap tra un giocatore medio e un pro player non è genetico**. È fatto di ore di studio, di metodo, di analisi degli errori. Vejrgang non è arrivato in finale per fortuna, ci è arrivato perché ogni giorno lavora su aspetti specifici del proprio gioco.`,
    en: {
      title: "Como Gaming Club Crowned Italian Champion: Vejrgang Rules eSerie A 2026",
      description: "At Naples Comicon, Como Gaming Club claims the title, carried by Anders Vejrgang. An epic grand final against Torino FC Esports: 9-5.",
      excerpt: "At Naples Comicon, Como Gaming Club claims the title, carried by Anders Vejrgang. An epic grand final against Torino: 9-5.",
      category: "eSports",
      dateLabel: "18 April 2026",
      body: `At Naples Comicon 2026, under the lights of the Esports Stage, a new page was written in the history of Italian virtual football. The **Como Gaming Club** was crowned Italian Champion of the sixth edition of the eSerie A Goleador, the official virtual league of the Lega Calcio Serie A. The undisputed star of the show? **Anders Vejrgang**, regarded as one of the best pro players in the world on EA Sports FC.

A tournament that brought together the esports teams of 16 clubs from Italy's top flight, capped off by a thrilling grand final: **9-5 against Torino FC Esports**, the defending champions.

## A Textbook Season

The sixth edition of the eSerie A Goleador was arguably the most fiercely contested ever. An intense winter regular season filtered out the best teams, who then faced off in the Naples finals stage with a single-elimination format.

The semifinals delivered drama: **Sassuolo eSports against Torino FC Esports** on one side, **Como Gaming Club against Hellas Verona FC** on the other.

> 🎮 **Tactical trivia:** the Como-Torino final was an exact rematch of the very fixture that opened the Regular Season for both teams. A perfect full circle.

## Vejrgang: When Talent Defies Explanation

If Como Gaming Club lifted the trophy, much of the credit goes to **Anders Vejrgang**. After a balanced first half, the Dane raised his level in devastating fashion in the second. The final scoreline of **9-5** tells only part of the story of his dominance: sublime technique, advanced game reading, and an ability to exploit the slightest defensive gap.

For someone who studies the game like I do, as a former pro player and coach, watching Vejrgang in the final was a masterclass. **It is not just about mechanical skill**: it is the ability to keep tactical composure under pressure that separates champions from good players.

## What It Means for Italian Esports

This win goes beyond the trophy. It is proof that the esports model tied to professional football clubs works. Luigi De Siervo, CEO of the Lega Calcio Serie A, stressed that bringing the final to Comicon was "the right move" to reach Gen Z.

## International Stage

Thanks to their semifinal runs, four clubs, **Sassuolo, Torino, Como and Hellas Verona**, punched their ticket to the **League Phase of the eChampions League** (15-16 May 2026). As finalists, Sassuolo and Torino also qualified for the **EA Sports FC Pro World Championship** (22-26 July 2026).

> 🇮🇹 **A former pro's perspective:** seeing Italian teams qualify for the eChampions League and the World Championship is something that, just a few years ago, felt out of reach. The level of our esports scene has grown enormously.

## The Bar Is Rising: What You Need to Do

Watching a final like this should make you think: **the gap between an average player and a pro is not genetic**. It is built on hours of study, on method, on analyzing your own mistakes. Vejrgang did not reach the final by luck, he got there because every single day he works on specific aspects of his own game.`,
    },
  },
  {
    slug: "fc26-sta-morendo-3-motivi",
    title: "FC 26 sta morendo? Le 3 vere ragioni",
    description:
      "Leak, promo ripetitive e play style sbilanciati: ecco perché l'hype attorno a FC 26 sta crollando e cosa dovrebbe fare EA per invertire la rotta.",
    category: "Opinione",
    date: "2026-04-12",
    dateLabel: "12 Aprile 2026",
    readingTime: "6 min",
    excerpt:
      "Leak, promo ripetitive e play style sbilanciati: perché l'hype attorno a FC 26 sta crollando e cosa dovrebbe fare EA.",
    body: `Se sei un giocatore di EA FC 26, probabilmente lo senti anche tu: **qualcosa non va**. L'hype è ai minimi storici, i creator abbandonano la scena uno dopo l'altro, e persino i più positivi tra noi faticano a nascondere la stanchezza. Ma perché?

Ho analizzato a fondo la situazione, da ex pro player Top 10 Mondiale, e ho individuato **3 ragioni precise** che stanno affossando FC 26.

## 1. I Leak Hanno Ucciso la Sorpresa

Ricordi quando aspettavi il venerdì sera senza sapere cosa sarebbe uscito? Quella sensazione è praticamente sparita. **Oggi sappiamo tutto con 48-72 ore di anticipo.**

Il problema non è solo che "sappiamo già tutto". È psicologico, e ha un nome preciso: **expectation disconfirmation**. Quando un leaker posta un concept con Dembélé a 96 pace e 95 dribbling, il tuo cervello costruisce un'aspettativa. Se la carta reale è diversa, anche solo un po', scatta la delusione automatica, indipendentemente da quanto la carta sia oggettivamente buona.

> 💡 **Il paradosso dei leak:** da un lato aiutano a pianificare investimenti e SBC. Dall'altro, ogni leak anticipato è un'occasione di sorpresa persa per sempre. EA sostiene che i leak non impattano l'engagement, i numeri reali dicono il contrario.

C'è anche un aspetto che va oltre il gioco: alcuni leaker usano queste informazioni per fare **insider trading sul mercato**, comprando carte prima che il leak diventi pubblico per rivenderle a prezzi gonfiati.

## 2. Il Ciclo delle Promo: 7 Anni Dello Stesso Schema

Era il FIFA 19 quando EA annunciò il passaggio a un modello di contenuti giornalieri. All'epoca sembrava rivoluzionario. **Sette anni dopo, quella stessa routine è diventata una prigione.**

Il ciclo è sempre identico: lunedì leak del prossimo promo, martedì-mercoledì stats ufficiali, venerdì sera drop. Ogni settimana. Ogni mese. Ogni anno. La prevedibilità totale ha trasformato l'eccitazione in obbligo. Non giochi per divertirti, giochi per non perdere il treno del contenuto.

> 📊 **Il dato che colpisce:** non è che il contenuto sia brutto. È che la cadenza non lascia mai il tempo di goderselo. Appena ti abitui a una carta, ne esce già una migliore. L'accumulo genera stanchezza, non soddisfazione.

La soluzione: **meno quantità, più qualità e sorpresa**. Contenuti unici, creativi, inaspettati.

## 3. I Play Style Hanno Rotto l'Equilibrio

Introdotti in FC 24, i play style erano un'idea brillante. Il problema è che **nel tempo sono diventati l'unico metro di giudizio** per valutare una carta.

Oggi la prima domanda non è "che stats ha?" ma "che play style plus ha?". Questo crea due distorsioni:

**Prima distorsione:** EA non può più creare giocatori unici. Se un difensore nella realtà è fisico e aggressivo, i suoi play style naturali sarebbero Enforcer e Precision Header. Ma EA sa che con quelli nessuno farebbe l'SBC, quindi gliene mette altri più "meta". Un gioco che tradisce la realtà per inseguire la competitività artificiale.

**Seconda distorsione:** i play style creano tier rigidissimi. Hai il play style giusto? Carta top. Non ce l'hai? Carta spazzatura. **La carta decide tutto, il giocatore conta sempre meno.**

> 🎮 **La speranza:** FC 24 ha dimostrato che i play style possono essere bilanciati. È possibile tornare a quell'equilibrio. EA deve solo volerlo.

## Cosa ci aspettiamo da EA

La community chiede cose semplici: **più comunicazione, più trasparenza, più coraggio nel fare scelte diverse**. "The Club is Yours" era lo slogan di FC 26. Nei primi mesi sembrava funzionare. Poi il silenzio.

FC 26 non è un gioco morto. È un gioco stanco. E un gioco stanco può ancora svegliarsi, se qualcuno decide di scuoterlo davvero.`,
    en: {
      title: "Is FC 26 Dying? The 3 Real Reasons Behind the Decline",
      description: "Leaks, repetitive promos and broken PlayStyles: here's why the hype around FC 26 is collapsing and what EA should do to turn things around.",
      excerpt: "Leaks, repetitive promos and broken PlayStyles: why the hype around FC 26 is collapsing and what EA should do about it.",
      category: "Opinion",
      dateLabel: "12 April 2026",
      body: `If you grind EA FC 26, you can probably feel it too: **something's off**. The hype is at an all-time low, creators are quitting the scene one after another, and even the most positive voices among us are struggling to hide the fatigue. But why?

I've broken down the situation in depth, as a former Top 10 World pro player, and pinned down **3 specific reasons** that are dragging FC 26 down.

## 1. Leaks Killed the Surprise

Remember when you waited for Friday night with no clue what was dropping? That feeling is basically gone. **These days we know everything 48-72 hours in advance.**

The problem isn't just that "we already know everything." It's psychological, and it has a name: **expectation disconfirmation**. When a leaker posts a concept with Dembélé at 96 pace and 95 dribbling, your brain builds an expectation. If the real card is different, even slightly, disappointment kicks in automatically, no matter how objectively good the card actually is.

> 💡 **The leak paradox:** on one hand they help you plan investments and SBCs. On the other, every leaked drop is a moment of surprise lost forever. EA claims leaks don't impact engagement, the real numbers say otherwise.

There's also a side that goes beyond the game: some leakers use this info for **insider trading on the market**, sniping cards before the leak goes public to flip them at inflated prices.

## 2. The Promo Cycle: 7 Years of the Same Pattern

It was FIFA 19 when EA announced the shift to a daily content model. Back then it felt revolutionary. **Seven years later, that same routine has become a prison.**

The cycle is always identical: Monday leak of the next promo, Tuesday-Wednesday official stats, Friday night drop. Every week. Every month. Every year. Total predictability has turned excitement into obligation. You don't play to have fun, you play so you don't miss the content train.

> 📊 **The stat that hits hard:** it's not that the content is bad. It's that the cadence never gives you time to enjoy it. The second you get used to a card, a better one already drops. The pile-up breeds fatigue, not satisfaction.

The fix: **less quantity, more quality and surprise**. Content that's unique, creative, unexpected.

## 3. PlayStyles Broke the Balance

Introduced in FC 24, PlayStyles were a brilliant idea. The problem is that **over time they became the only yardstick** for judging a card.

Today the first question isn't "what are the stats?" but "what's the PlayStyle+?". This creates two distortions:

**First distortion:** EA can no longer build unique players. If a defender is physical and aggressive in real life, his natural PlayStyles would be Enforcer and Precision Header. But EA knows nobody would grind the SBC with those, so they hand him more "meta" ones instead. A game that betrays reality to chase artificial competitiveness.

**Second distortion:** PlayStyles create rigid tiers. Got the right PlayStyle? Top card. Don't have it? Trash card. **The card decides everything, the player matters less and less.**

> 🎮 **The hope:** FC 24 proved PlayStyles can be balanced. Getting back to that balance is possible. EA just has to want it.

## What We Expect From EA

The community is asking for simple things: **more communication, more transparency, more guts to make different choices**. "The Club is Yours" was the FC 26 slogan. In the first few months it seemed to work. Then, silence.

FC 26 isn't a dead game. It's a tired game. And a tired game can still wake up, if someone decides to truly shake it.`,
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** Campi dell'articolo nella lingua richiesta, con fallback all'italiano. */
export function articleView(a: Article, lang: "it" | "en") {
  const en = lang === "en" ? a.en : undefined;
  return {
    title: en?.title ?? a.title,
    description: en?.description ?? a.description,
    excerpt: en?.excerpt ?? a.excerpt,
    body: en?.body ?? a.body,
    category: en?.category ?? a.category,
    dateLabel: en?.dateLabel ?? a.dateLabel,
    heroAlt: en?.heroAlt ?? a.heroAlt,
    hasEn: !!a.en, // esiste la versione inglese? (per hreflang)
  };
}
