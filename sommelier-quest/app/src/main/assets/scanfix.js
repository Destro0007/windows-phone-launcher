'use strict';
/* Label scanner, version 4: a much larger wine list on the phone, then a free online look-up
   (Wikipedia and Open Food Facts, no key needed), so a scan shows what the wine is even without
   an AI key. Loaded after learn.js and before start.js. */
(function(){
/* more grapes: name(s) | colour | body | tannin | acid | sweet | aromas | food | serve at | about */
const G2=`Tannat|red|90|95|70|4|blackberry, plum, smoke|grilled steak, cassoulet|16–18°C|Very tannic; Madiran and Uruguay.
Mencía|red|60|50|70|4|red cherry, violet, herbs|roast pork, mushrooms|15–17°C|Fresh, floral red of Bierzo and Ribeira Sacra.
Dolcetto|red|60|55|50|4|black cherry, almond|pasta, salami|15–16°C|Soft Piedmont everyday red.
Montepulciano|red|72|60|55|5|black cherry, plum, herbs|pizza, roast meat|16–17°C|Juicy red of Abruzzo.
Primitivo|red|82|50|55|12|jammy plum, spice|barbecue, lasagne|16–17°C|Ripe Puglian red, the same grape as Zinfandel.
Negroamaro|red|75|60|55|6|plum, tobacco, earth|grilled meat, stews|16–17°C|Dark red of the Salento.
Nerello Mascalese|red|55|65|75|4|red cherry, herbs, volcanic smoke|tuna, lamb|15–16°C|Pale, fine red of Mount Etna.
Sagrantino|red|90|98|70|4|blackberry, cinnamon|game, hard cheese|17–18°C|One of the most tannic grapes.
Lagrein|red|72|60|60|4|dark plum, cocoa|speck, roast pork|16°C|Deep red of Alto Adige.
Blaufränkisch,Lemberger,Kékfrankos|red|65|60|75|4|blackberry, pepper|duck, goulash|15–17°C|Spicy Austrian red.
Zweigelt|red|55|40|65|4|cherry, raspberry|schnitzel, pizza|14–16°C|Austria's most planted red.
Xinomavro|red|65|85|85|3|tomato, olive, red cherry|lamb, moussaka|16–17°C|Greek red often compared with Nebbiolo.
Agiorgitiko|red|65|55|55|5|red plum, sweet spice|lamb, pasta|16°C|Soft red of Nemea.
Saperavi|red|85|75|75|5|blackberry, liquorice|kebab, khachapuri|16–18°C|Inky Georgian red with red flesh.
Petit Verdot|red|85|85|65|4|violet, blackberry|steak|16–18°C|Late-ripening Bordeaux blending grape.
Cinsault|red|45|30|55|5|strawberry, flowers|charcuterie, salads|13–15°C|Light red, common in rosé.
Carignan,Cariñena,Mazuelo|red|75|70|75|4|black fruit, spice|stews, lamb|16–17°C|High-acid, high-tannin red of old vines.
Baga|red|60|85|85|3|sour cherry, plum|suckling pig|16°C|Firm red of Bairrada.
Plavac Mali|red|80|70|55|6|dried fig, black cherry|grilled meat|16–17°C|Croatian coastal red.
Frappato|red|40|25|65|4|strawberry, pomegranate|tuna, pizza|13–14°C|Light Sicilian red.
Schiava,Vernatsch|red|35|20|60|5|strawberry, almond|speck, cheese|12–14°C|Pale Alto Adige red.
Pinot Blanc,Pinot Bianco,Weissburgunder|white|50|0|60|5|apple, almond|quiche, white fish|8–10°C|Gentle white of Alsace and Alto Adige.
Melon,Melon de Bourgogne,Muscadet|white|35|0|78|2|lemon, green apple, sea salt|oysters, mussels|7–9°C|The grape of Muscadet.
Marsanne|white|75|0|45|5|pear, almond, honeysuckle|roast chicken|10–12°C|Rich northern Rhône white.
Roussanne|white|70|0|55|5|herbal tea, pear|creamy fish|10–12°C|Partner of Marsanne.
Vermentino,Rolle|white|55|0|65|4|citrus, herbs, almond|seafood, pesto|8–10°C|Mediterranean white.
Fiano|white|65|0|65|4|pear, hazelnut, honey|fish, pasta|9–11°C|Textured Campanian white.
Greco|white|60|0|70|4|peach, almond|seafood|8–10°C|Firm white of Greco di Tufo.
Cortese|white|45|0|75|3|lemon, apple|seafood, salads|8–10°C|The grape of Gavi.
Verdicchio|white|55|0|75|3|lemon, almond|fish|8–10°C|Marche white with a bitter-almond finish.
Friulano|white|60|0|60|4|pear, almond, herbs|prosciutto, risotto|9–11°C|Friuli's classic white.
Ribolla Gialla,Rebula|white|55|0|70|3|apple, citrus|fish|9–11°C|Also made as orange wine.
Assyrtiko|white|60|0|90|3|lemon, flint, salt|grilled fish|8–10°C|Santorini's searing white.
Malagousia|white|60|0|55|5|peach, jasmine|salads, fish|8–10°C|Aromatic Greek white.
Godello|white|60|0|65|4|pear, apple, minerals|fish, chicken|9–11°C|Galician white of Valdeorras.
Macabeo,Viura|white|50|0|60|4|apple, blossom|tapas|8–10°C|White Rioja and Cava grape.
Xarel·lo,Xarello|white|55|0|65|4|apple, fennel|seafood|8–10°C|Cava's fuller grape.
Palomino|white|45|0|35|2|almond, apple|tapas|7–9°C|The Sherry grape.
Pedro Ximénez|sweet|95|0|30|98|raisin, fig, molasses|ice cream, blue cheese|12–14°C|Sweet Sherry grape.
Alvarinho|white|55|0|80|4|peach, citrus|seafood|8–10°C|Vinho Verde name for Albariño.
Loureiro|white|40|0|75|5|lemon, bay leaf, flowers|seafood|7–9°C|Floral Vinho Verde grape.
Silvaner,Sylvaner|white|45|0|65|4|green apple, herbs|asparagus|8–10°C|Franken's speciality.
Müller-Thurgau,Rivaner|white|40|0|50|8|peach, flowers|light dishes|7–9°C|Gentle German cross.
Hárslevelű|white|60|0|75|10|linden, honey|foie gras|9–11°C|Tokaji's second grape.
Rkatsiteli|white|55|0|75|4|apple, quince|cheese, bread|9–11°C|Georgian white, often made in qvevri.
Chasselas,Fendant|white|40|0|45|4|apple, flowers|fondue, raclette|8–10°C|The Swiss white.
Aligoté|white|40|0|80|3|lemon, apple|snails, cheese|8–10°C|Burgundy's other white; Bouzeron.
Savagnin|white|65|0|75|3|walnut, apple, spice|Comté cheese|12–14°C|The grape of vin jaune.
Muscat,Muscat Blanc à Petits Grains,Moscatel,Zibibbo|sweet|55|0|50|60|grape, orange blossom|fruit desserts|7–9°C|Grapey and aromatic.
Pinot Meunier,Meunier|red|45|25|70|5|red apple, red berries|Champagne food|8–10°C|The fruity Champagne grape.`;
const cut2=s=>s.split('\n').map(l=>{const p=l.split('|');return{names:p[0].split(','),color:p[1],body:+p[2],tannin:+p[3],acid:+p[4],sweet:+p[5],aroma:p[6],food:p[7],temp:p[8],note:p[9]}});
const have=new Set(WINE.grapes.flatMap(g=>g.names.map(n=>WINE.norm(n).trim())));
for(const g of cut2(G2))if(!g.names.some(n=>have.has(WINE.norm(n).trim())))WINE.grapes.push(g);
/* every place in the certificate atlas becomes a region the scanner knows */
const TY={red:'red',white:'white',rose:'rose',spark:'sparkling',sweet:'sweet',fort:'fortified'};
const rHave=new Set(WINE.regions.flatMap(r=>r.names.map(n=>WINE.norm(n).trim())));
for(const a of (window.APPS||[])){const k=WINE.norm(a[0]).trim();if(rHave.has(k))continue;rHave.add(k);const alt=[a[0]];const plainName=a[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(plainName!==a[0])alt.push(plainName);
 WINE.regions.push({names:alt,country:a[1],grape:a[3].split('/')[0],type:TY[a[4]]||'red',note:`${a[0]} is in ${a[2]===a[0]?a[1]:a[2]+', '+a[1]}. Main grape${a[3].includes('/')?'s':''}: ${a[3].split('/').join(', ')}.`})}
/* more producers that you will often see on wine lists */
const P2=`Château Margaux,Chateau Margaux|France|Margaux|First Growth of Margaux.
Château Lafite Rothschild,Lafite Rothschild|France|Pauillac|First Growth of Pauillac.
Château Palmer|France|Margaux|Third Growth, often priced like a Second.
Château Lynch-Bages,Lynch Bages|France|Pauillac|Fifth Growth with a big following.
Château Pichon,Pichon Longueville,Pichon Baron,Pichon Comtesse|France|Pauillac|Two famous Second Growths.
Château Cos d'Estournel,Cos d'Estournel|France|Saint-Estèphe|Second Growth with an exotic style.
Château Léoville,Leoville Las Cases,Léoville Barton,Léoville Poyferré|France|Saint-Julien|Second Growths of Saint-Julien.
Château Ducru-Beaucaillou,Ducru Beaucaillou|France|Saint-Julien|Second Growth of Saint-Julien.
Château Ausone,Ausone|France|Saint-Émilion|Tiny, famous Saint-Émilion estate.
Château Angélus,Angelus|France|Saint-Émilion|Famous Saint-Émilion estate with bells on its label.
Château Figeac,Figeac|France|Saint-Émilion|Premier Grand Cru Classé A from 2022.
Château Pavie,Pavie|France|Saint-Émilion|Premier Grand Cru Classé A.
Le Pin|France|Pomerol|Tiny, very rare Merlot estate.
Château Lafleur,Lafleur|France|Pomerol|Small, prized Pomerol estate.
Château Smith Haut Lafitte,Smith Haut Lafitte|France|Pessac-Léognan|Leading Graves estate.
Domaine de la Romanée-Conti,Romanée-Conti,Romanee-Conti,DRC|France|Bourgogne|The most famous Burgundy domaine.
Domaine Leflaive,Leflaive|France|Puligny-Montrachet|Great white Burgundy estate.
Domaine Leroy,Leroy|France|Bourgogne|Biodynamic Burgundy legend.
Armand Rousseau,Rousseau|France|Gevrey-Chambertin|Top Gevrey-Chambertin estate.
Comte Georges de Vogüé,de Vogue|France|Chambolle-Musigny|Biggest owner of Musigny.
Faiveley,Albert Bichot,Louis Latour,Bouchard Père,Maison Champy|France|Bourgogne|Well-known Burgundy house.
William Fèvre,William Fevre,Jean-Marc Brocard,Domaine Laroche,Raveneau,Dauvissat|France|Chablis|Chablis producer.
Georges Duboeuf,Duboeuf|France|Beaujolais|The biggest name in Beaujolais.
Marcel Lapierre,Jean Foillard|France|Morgon|Natural-style Morgon producers.
Domaine Huet,Huet|France|Vouvray|Great Vouvray estate.
Henri Bourgeois,Pascal Jolivet,Alphonse Mellot,Domaine Vacheron|France|Sancerre|Sancerre producer.
Didier Dagueneau,Dagueneau|France|Pouilly-Fumé|Cult Pouilly-Fumé producer.
Château de Beaucastel,Beaucastel|France|Châteauneuf-du-Pape|Famous Châteauneuf estate using all 13 grapes.
Château Rayas,Rayas|France|Châteauneuf-du-Pape|Grenache icon.
Jean-Louis Chave,Chave|France|Hermitage|Top Hermitage producer.
Domaine Zind-Humbrecht,Zind Humbrecht,Domaine Weinbach,Marcel Deiss|France|Alsace|Leading Alsace producer.
Château Minuty,Minuty,Domaines Ott,Miraval|France|Côtes de Provence|Famous Provence rosé.
Gérard Bertrand,Gerard Bertrand|France|Languedoc|Large Languedoc producer.
Salon,Jacques Selosse,Selosse,Billecart-Salmon,Billecart,Charles Heidsieck,Gosset,Henriot,Philipponnat,Deutz,Lanson,Nicolas Feuillatte,G.H. Mumm,Ayala,Jacquesson,Pommery|France|Champagne|Champagne house.
Cristal|France|Champagne|Louis Roederer's prestige cuvée.
Giacomo Conterno,Bruno Giacosa,Bartolo Mascarello,Giuseppe Rinaldi,Vietti,Pio Cesare,Paolo Scavino,Elio Altare,Fontanafredda,Prunotto,Ceretto|Italy|Barolo|Barolo producer.
Bruno Rocca,Produttori del Barbaresco,Marchesi di Grésy|Italy|Barbaresco|Barbaresco producer.
Biondi-Santi,Biondi Santi,Casanova di Neri,Poggio di Sotto,Il Poggione,Col d'Orcia,Argiano|Italy|Brunello di Montalcino|Brunello producer.
Castello di Ama,Fontodi,Isole e Olena,Felsina,Castello di Volpaia,Badia a Passignano,Castellare|Italy|Chianti Classico|Chianti Classico producer.
Solaia,Tenuta San Guido,Masseto,Guado al Tasso,Le Macchiole,Tua Rita|Italy|Bolgheri|Super Tuscan.
Dal Forno,Quintarelli,Allegrini,Tommasi,Zenato,Tedeschi,Bertani|Italy|Amarone|Amarone producer.
Pieropan,Inama|Italy|Soave|Soave producer.
Bisol,Nino Franco,Mionetto,La Marca,Zonin,Bottega,Ruggeri|Italy|Prosecco|Prosecco producer.
Ca' del Bosco,Ca del Bosco,Bellavista,Berlucchi|Italy|Franciacorta|Franciacorta house.
Feudi di San Gregorio,Mastroberardino|Italy|Taurasi|Campania producer.
Planeta,Donnafugata,Tasca d'Almerita,Benanti,Passopisciaro,Tenuta delle Terre Nere,Cos|Italy|Sicily|Sicilian producer.
Jermann,Livio Felluga,Gravner,Radikon|Italy|Friuli|Friuli producer.
Alois Lageder,Cantina Terlano,San Michele Appiano|Italy|Alto Adige|Alto Adige producer.
La Rioja Alta,López de Heredia,Lopez de Heredia,Viña Tondonia,Remírez de Ganuza,Roda,Contino,Ramón Bilbao,Faustino,Beronia,Marqués de Murrieta,Bodegas Montecillo,Artadi,Baron de Ley|Spain|Rioja|Rioja producer.
Pingus,Dominio de Pingus,Pesquera,Emilio Moro,Aalto,Protos,Arzuaga,Viña Sastre,Abadía Retuerta|Spain|Ribera del Duero|Ribera del Duero producer.
Álvaro Palacios,Alvaro Palacios,L'Ermita,Clos Mogador,Mas Doix,Scala Dei|Spain|Priorat|Priorat producer.
Martín Códax,Martin Codax,Pazo de Señoráns,Terras Gauda,Do Ferreiro|Spain|Rías Baixas|Albariño producer.
Raventós i Blanc,Gramona,Recaredo,Juvé & Camps,Segura Viudas|Spain|Cava|Traditional-method Spanish sparkling producer.
Bodegas Tradición,Lustau,González Byass,Tio Pepe,Valdespino,Barbadillo,Hidalgo,La Gitana,Osborne,Williams & Humbert|Spain|Jerez|Sherry house.
Quinta do Noval,Niepoort,Quinta do Crasto,Ramos Pinto,Warre's,Croft,Churchill's,Kopke|Portugal|Porto|Port house.
Blandy's,Blandy,Henriques & Henriques,Barbeito,D'Oliveiras|Portugal|Madeira|Madeira house.
Egon Müller,Egon Muller,J.J. Prüm,JJ Prum,Joh. Jos. Prüm,Fritz Haag,Markus Molitor,Clemens Busch,Selbach-Oster|Germany|Mosel|Mosel Riesling estate.
Robert Weil,Schloss Johannisberg,Georg Breuer,Künstler|Germany|Rheingau|Rheingau estate.
Dönnhoff,Donnhoff,Emrich-Schönleber|Germany|Nahe|Nahe estate.
Keller,Wittmann|Germany|Rheinhessen|Rheinhessen estate.
Bürklin-Wolf,Burklin Wolf,von Winning,Dr. Bürklin-Wolf|Germany|Pfalz|Pfalz estate.
F.X. Pichler,FX Pichler,Prager,Hirtzberger,Domäne Wachau,Knoll|Austria|Wachau|Wachau estate.
Bründlmayer,Brundlmayer,Hiedler|Austria|Kamptal|Kamptal estate.
Royal Tokaji,Disznókő,Oremus,Királyudvar|Hungary|Tokaj|Tokaji producer.
Château Musar,Musar,Château Ksara,Ksara|Lebanon|Bekaa Valley|Lebanese estate.
Ridge,Ridge Vineyards|United States|California|Famous for Zinfandel and Monte Bello Cabernet.
Screaming Eagle,Harlan,Shafer,Heitz,Silver Oak,Joseph Phelps,Duckhorn,Spottswoode,Dominus,Chateau Montelena,Cakebread,Far Niente,Jordan,Frog's Leap,Stag's Leap Wine Cellars,Inglenook,Quintessa,Silverado|United States|Napa Valley|Napa Valley producer.
Kistler,Williams Selyem,Kosta Browne,La Crema,Sonoma-Cutrer,Flowers|United States|Sonoma Coast|Sonoma producer.
Domaine Drouhin Oregon,Domaine Serene,Eyrie,Adelsheim,Beaux Frères|United States|Willamette Valley|Oregon Pinot Noir producer.
Chateau Ste. Michelle,Chateau Ste Michelle,Quilceda Creek,L'Ecole No 41,Leonetti|United States|Columbia Valley|Washington producer.
Bonny Doon,Tablas Creek,Daou,Justin|United States|Paso Robles|Central Coast producer.
Inniskillin,Peller Estates|Canada|Niagara Peninsula|Famous icewine producer.
Zuccardi,Achaval Ferrer,Luigi Bosca,Bodega Norton,Bodega Colomé,Colomé,Susana Balbo,El Esteco,Alamos,Terrazas de los Andes,Cheval des Andes,Kaiken|Argentina|Mendoza|Argentine producer.
Almaviva,Seña,Sena,Viña Errázuriz,Lapostolle,Clos Apalta,Viña Montes,Montes Alpha,Santa Carolina,Undurraga,Viu Manent,Casa Lapostolle,Emiliana|Chile|Colchagua Valley|Chilean producer.
Grange,Penfolds Grange,Henschke,Hill of Grace,Torbreck,Two Hands,St Hugo,Yalumba,Seppeltsfield,Rockford|Australia|Barossa Valley|Barossa producer.
d'Arenberg,Darenberg,Wirra Wirra,Chapel Hill|Australia|McLaren Vale|McLaren Vale producer.
Leeuwin Estate,Cullen,Vasse Felix,Cape Mentelle,Moss Wood|Australia|Margaret River|Margaret River producer.
Grosset,Jim Barry,Pewsey Vale|Australia|Clare Valley|Australian Riesling producer.
Tyrrell's,Tyrrells,Brokenwood|Australia|Hunter Valley|Hunter Valley producer.
Wynns,Wynns Coonawarra|Australia|Coonawarra|Coonawarra producer.
Felton Road,Rippon,Mt Difficulty,Amisfield|New Zealand|Central Otago|Central Otago producer.
Dog Point,Greywacke,Saint Clair,Whitehaven,Giesen,Babich,Matua,Nautilus|New Zealand|Marlborough|Marlborough producer.
Craggy Range,Te Mata|New Zealand|Hawke's Bay|Hawke's Bay producer.
Meerlust,Rustenberg,Rust en Vrede,Warwick,Delheim,Thelema,Vergelegen,Waterford,Ernie Els,DeMorgenzon|South Africa|Stellenbosch|Stellenbosch producer.
Sadie Family,Mullineux,AA Badenhorst|South Africa|Swartland|Swartland producer.
Klein Constantia,Groot Constantia|South Africa|Constantia|Constantia producer.
Hamilton Russell|South Africa|Walker Bay|Hemel-en-Aarde Pinot Noir producer.
Fratelli Wines|India|Akluj|Italian–Indian estate.
Sula Vineyards,Rasa,Dindori Reserve|India|Nashik|India's largest winery.
Grover Zampa,Zampa,Vijay Amritraj|India|Nandi Hills|Grover Zampa wines.
Chandon India|India|Nashik|Indian sparkling wine.
Château Mercian,Grace Wine,Suntory|Japan|Yamanashi|Japanese producer.
Changyu,Great Wall,Silver Heights,Ao Yun|China|Ningxia|Chinese producer.`;
const pHave=new Set(WINE.producers.flatMap(p=>p.names.map(n=>WINE.norm(n).trim())));
for(const l of P2.split('\n')){const p=l.split('|'),names=p[0].split(',').filter(n=>!pHave.has(WINE.norm(n).trim()));if(names.length)WINE.producers.push({names,country:p[1],region:p[2],note:p[3]})}

/* OCR often splits or joins words ("M.CHAPOUTIER", "CHÂTEAUN EUF - DU- PAPE"), so also look for
   names with spaces and punctuation removed, then read the label again with the names found. */
const RL=readLabel,sq=s=>WINE.norm(s).replace(/[^a-z0-9]/g,'');
function squashHit(list,text,min){let best=null;for(const it of list)for(const n of it.names){const k=sq(n);if(k.length>=min&&text.includes(k)&&(!best||k.length>best.k.length))best={n,k}}return best&&best.n}
window.readLabel=readLabel=function(lines){const pre=(lines||[]).map(l=>({...(typeof l==='object'?l:{}),t:String(l.t??l).replace(/([A-Za-z])\.(?=[A-Za-z]{3})/g,'$1 ')}));let R=RL(pre);const raw=R.raw,S2=sq(raw),add=[];
 const gs=R.guessed||[];if(!R.region||gs.includes('region')){const n=squashHit(WINE.regions,S2,8);if(n)add.push(n)}if(!R.producer){const n=squashHit(WINE.producers,S2,6);if(n)add.push(n)}if(!R.grapes.length||gs.includes('grape')){const n=squashHit(WINE.grapes,S2,6);if(n)add.push(n)}
 if(add.length){R=RL([...pre,...add.map(t=>({t,h:0}))]);R.raw=raw}return R};
/* ---------- free online look-up ---------- */
const STOPW=new Set('wine wines vin vino red white rose rosé the and de du la le les des di del della of estate estates domaine chateau château bodega bodegas cantina tenuta quinta weingut winery vineyard vineyards cellars reserve reserva riserva gran grand cru premier classe classé appellation controlee contrôlée protegee denominazione origine controllata garantita docg doc aoc aop igp product produce produced bottled mis en bouteille au par imported by ml cl alc vol contains sulfites sulphites year years old vintage brut sec dry sweet'.split(' '));
const words=s=>WINE.norm(s).split(' ').filter(w=>w.length>2&&!STOPW.has(w)&&!/^\d+$/.test(w));
async function get(u,ms=9000){const ab=new AbortController,t=setTimeout(()=>ab.abort(),ms);try{const r=await fetch(u,{signal:ab.signal});if(!r.ok)throw Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}}
const WIKI='https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&action=query&redirects=1&prop=extracts%7Cpageprops&ppprop=disambiguation&exintro=1&explaintext=1&exlimit=8&generator=search&gsrlimit=8&gsrsearch=';
const WINEWORD=/\b(wines?|winery|wineries|vineyards?|winemak\w+|champagne|cognac|sherry|port wine|estate|château|domaine|bodega|appellation|grapes?)\b/i;
/* how well an online page matches the label: share of the page title's words that are on the label */
function score(title,labelW){const t=words(title);if(!t.length)return 0;const L=new Set(labelW);const hit=t.filter(x=>L.has(x)||[...L].some(y=>y.length>5&&x.length>5&&(y.startsWith(x.slice(0,5))))).length;return hit/t.length}
function queries(R,lines){const big=lines.filter(l=>l.t&&/[a-z]{3}/i.test(l.t)).sort((a,b)=>(b.h||0)-(a.h||0)).map(l=>l.t.trim()).filter(t=>words(t).length);const q=[];if(R.producer)q.push(R.producer);big.slice(0,3).forEach(t=>q.push(t));if(big[0]&&big[1])q.push(big[0]+' '+big[1]);return[...new Set(q.map(x=>x.slice(0,80)))].slice(0,4)}
async function wiki(R,lines){const labelW=words(R.raw);let best=null;for(const q of queries(R,lines)){let j;try{j=await get(WIKI+encodeURIComponent(q+' wine'))}catch(e){continue}
  for(const p of (j.query?.pages||[])){if(!p.extract||p.pageprops?.disambiguation!=null||!WINEWORD.test(p.extract))continue;const s=score(p.title,labelW);if(s>=.5&&(!best||s>best.s||(s===best.s&&p.index<best.p.index)))best={s,p}}
  if(best&&best.s>=.99)break}
 if(!best)return null;const x=best.p.extract.replace(/\s+/g,' ').trim(),first=x.split(/(?<=\.)\s/).slice(0,3).join(' ');return{title:best.p.title,text:first.length>480?first.slice(0,first.lastIndexOf(' ',470))+'…':first,url:'https://en.wikipedia.org/wiki/'+encodeURIComponent(best.p.title.replace(/ /g,'_'))}}
async function off(R,lines){const labelW=words(R.raw);for(const q of queries(R,lines).slice(0,2)){let j;try{j=await get('https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=10&fields=product_name,brands,countries,origins,categories_tags,nutriments,quantity&search_terms='+encodeURIComponent(q))}catch(e){continue}
  const hits=(j.products||[]).filter(p=>(p.categories_tags||[]).some(c=>/wine|vin|vino|wein|champagne|sparkling/.test(c))).map(p=>({p,s:score([p.product_name,p.brands].filter(Boolean).join(' '),labelW)})).filter(h=>h.s>=.5).sort((a,b)=>b.s-a.s);
  if(hits[0]){const p=hits[0].p;return{name:p.product_name,brand:(p.brands||'').split(',')[0].trim(),country:(p.countries||'').split(',')[0].trim(),origin:p.origins||'',abv:p.nutriments?.alcohol_100g||p.nutriments?.alcohol||null}}}
 return null}
/* fill what the label alone did not give, from the online text */
function fill(w,t){const R2=readLabel([{t,h:1}]);if(!w.region&&R2.region){w.region=R2.region;w.regionNote=w.regionNote||R2.regionNote}if(!w.country&&R2.country)w.country=R2.country;if(!(w.grapes||[]).length&&R2.grapes.length)w.grapes=R2.grapes.slice(0,3);if(!w.type&&R2.type)w.type=R2.type;if(!w.p&&R2.g)w.p={body:R2.g.body,tannin:R2.g.tannin,acid:R2.g.acid,sweet:R2.g.sweet,aroma:R2.g.aroma,food:R2.g.food,temp:R2.g.temp}}
const old=showScan;let no=0;
window.showScan=showScan=async function(d,noAI){if(S.key&&d.img&&!noAI&&navigator.onLine)return old(d,noAI);
 const me=++no;if(stack.length>1&&/scan|nowine/.test(stack[stack.length-1][0]))stack.pop();go('scanning',[d.img],'Scan a wine label');
 const lines=d.lines||[],R=readLabel(lines),hasText=words(R.raw).length>0;let w=null,src=[];
 if(R.isWine){w={...R,p:null};const g=R.g;if(g)w.p={body:g.body,tannin:g.tannin,acid:g.acid,sweet:g.sweet,aroma:g.aroma,food:g.food,temp:g.temp};delete w.g}
 if(hasText&&navigator.onLine){const el=view.querySelector('.score p');if(el)el.textContent='Looking the wine up in free online sources…';
  const [wk,of]=await Promise.all([wiki(R,lines).catch(()=>null),off(R,lines).catch(()=>null)]);
  if(me!==no||stack[stack.length-1][0]!=='scanning')return;
  if(wk||of){w=w||{...R,p:null,name:R.name,guessed:[]};delete w.g;
   if(wk){w.about=wk.text+' (Wikipedia, CC BY-SA)';fill(w,wk.text);if(w.name==='Unknown wine'||!R.isWine)w.name=wk.title;src.push('Wikipedia')}
   if(of){if(!w.producer&&of.brand)w.producer=of.brand;if(!w.country&&of.country)w.country=of.country.replace(/^en:/,'');if(!w.abv&&of.abv)w.abv=+of.abv;if((!R.isWine||w.name==='Unknown wine')&&of.name&&!wk)w.name=of.name;if(of.origin&&!w.region)w.region=of.origin;src.push('Open Food Facts')}
   const ty=w.type;if(!w.p&&ty==='sparkling')w.p={body:38,tannin:0,acid:85,sweet:8,aroma:'citrus, apple, toast',food:'salty snacks, fried food, oysters',temp:'6–9°C'}}}
 if(me!==no||stack[stack.length-1][0]!=='scanning')return;
 if(!w){console.info('SCANRESULT '+JSON.stringify({found:false,text:R.raw.slice(0,200)}));return go('nowine',[d.img,R.raw,''],'Scan a wine label',1)}
 if(src.length)w.terms=[{k:'src',d:'Matched online with '+src.join(' and ')+'. Check it against the label.'},...(w.terms||[])];
 w.img=d.img;console.info('SCANRESULT '+JSON.stringify({found:true,name:w.name,producer:w.producer,region:w.region,country:w.country,grapes:w.grapes,type:w.type,src}));go('wine',[w],'Your wine',1)};
/* a clearer screen when nothing matched, with more ways forward */
const NW=SCREENS.nowine;SCREENS.nowine=function(img,raw,err){NW(img,raw,err);if(raw&&raw.trim()){const h=view.querySelector('.hero');if(h&&!err)h.querySelector('p').textContent=navigator.onLine?'I read the words below but could not match them to a wine, even online. Check the words, fix any that are wrong, and try again.':'I read the words below but could not match them. Connect to the internet and try again: the free online look-up finds many more wines.';
  const pre=document.createElement('details');pre.open=true;pre.innerHTML=`<summary>Words found on the label</summary><pre>${esc(raw)}</pre>`;view.appendChild(pre);
  const v=document.createElement('button');v.className='btn alt';v.textContent='Search for it on Vivino';v.onclick=()=>{const q=words(raw).slice(0,6).join(' ');window.App?App.open('https://www.vivino.com/search/wines?q='+encodeURIComponent(q)):open('https://www.vivino.com/search/wines?q='+encodeURIComponent(q))};view.appendChild(v)}};
/* the scan screen now explains the free look-up */
const SC=SCREENS.scan;SCREENS.scan=function(){SC();const b=view.querySelector('.why');if(b&&!S.key)b.innerHTML='<b>Works without an AI key</b>The phone reads the label, matches it to more than 400 regions, 90 grapes and 500 producers, and then looks it up in free online sources (Wikipedia and Open Food Facts). An AI key in Settings is optional.'};
})();
