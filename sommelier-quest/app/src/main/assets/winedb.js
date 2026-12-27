/* Wine knowledge used by the label scanner. Numbers are 0-100 style guides, not lab data. */
(function(){
// name(s) | colour | body | tannin | acid | sweet | aromas | food | temp | about
const G=`Cabernet Sauvignon,Cabernet|red|88|85|72|5|blackcurrant, cedar, mint|grilled lamb, steak, hard cheese|16–18°C|Deep, firm and age-worthy.
Merlot|red|70|55|55|6|plum, black cherry, chocolate|roast chicken, pasta, burgers|15–17°C|Soft, round and easy to like.
Pinot Noir,Spätburgunder|red|42|30|75|4|red cherry, raspberry, forest floor|duck, mushroom, salmon|13–15°C|Pale, silky and fragrant.
Syrah,Shiraz|red|85|68|60|7|blackberry, black pepper, violet|barbecue, kebabs, spiced lamb|16–18°C|Dark and spicy.
Grenache,Garnacha|red|75|45|48|8|strawberry, dried herbs, white pepper|roast meats, stews|15–17°C|Ripe, warm and generous.
Malbec|red|82|62|58|7|plum, violet, cocoa|steak, tandoori lamb|16–18°C|Deep colour and plush fruit.
Sangiovese|red|65|68|82|4|sour cherry, tomato leaf, herbs|pizza, tomato pasta, lamb|15–17°C|Bright, savoury and food-friendly.
Nebbiolo|red|78|95|88|3|rose, tar, red cherry|truffle, beef, aged cheese|16–18°C|Pale colour, powerful grip.
Tempranillo,Tinta Roriz|red|74|66|58|5|red plum, leather, vanilla|lamb, ham, manchego|16–17°C|Savoury with gentle oak.
Zinfandel,Primitivo|red|82|50|55|14|jammy blackberry, sweet spice|ribs, spicy sausages|15–17°C|Ripe, bold and high in alcohol.
Carmenère,Carmenere|red|72|58|55|6|dark plum, green pepper, spice|grilled meats, peppers|15–17°C|Chile's signature red.
Pinotage|red|76|62|58|7|blackberry, smoke, coffee|barbecue|15–17°C|South Africa's own crossing.
Cabernet Franc|red|58|55|74|4|raspberry, bell pepper, violet|herbed chicken, goat cheese|14–16°C|Fragrant and leafy.
Barbera|red|60|30|88|5|red cherry, plum|tomato pasta, cured meat|14–16°C|Juicy acid, low tannin.
Gamay|red|36|22|74|6|strawberry, violet, banana|charcuterie, roast chicken|12–14°C|Light and joyful.
Mourvèdre,Mourvedre,Monastrell,Mataro|red|86|80|58|5|blackberry, game, herbs|braised beef|16–18°C|Dark, meaty and firm.
Touriga Nacional|red|86|82|62|6|violet, blackcurrant|roast lamb|16–18°C|Portugal's finest red grape.
Corvina|red|60|40|74|7|sour cherry, almond|pasta, risotto|14–16°C|The heart of Valpolicella.
Nero d'Avola|red|75|58|60|7|black cherry, liquorice|aubergine, grilled meat|15–17°C|Sicily's sunny red.
Aglianico|red|86|88|84|4|dark plum, smoke, leather|beef, aged cheese|16–18°C|A southern Italian giant.
Petite Sirah|red|92|90|58|6|blueberry, black pepper|barbecue|16–18°C|Inky and powerful.
Muscat Bailey A|red|38|25|60|10|strawberry, candy|teriyaki chicken|12–14°C|A light Japanese red.
Chardonnay|white|65|0|58|6|apple, peach, butter|creamy chicken, grilled fish, paneer|9–12°C|From crisp to rich, depending on place and oak.
Sauvignon Blanc,Fumé Blanc|white|40|0|85|5|lime, gooseberry, cut grass|goat cheese, salads, tandoori fish|7–10°C|Fresh and zesty.
Riesling|white|35|0|95|25|lime, peach, flowers, petrol with age|spicy food, pork, sushi|7–10°C|Electric acidity; dry to sweet.
Pinot Grigio,Pinot Gris|white|42|0|65|7|pear, lemon, almond|light seafood, salads|7–10°C|Clean and easy; richer when called Pinot Gris.
Chenin Blanc,Steen|white|52|0|86|15|apple, quince, honey|mild curry, roast chicken|8–11°C|Very versatile.
Viognier|white|74|0|35|9|apricot, blossom|korma, rich fish|9–12°C|Full and perfumed.
Gewürztraminer,Gewurztraminer|white|74|0|34|20|lychee, rose, ginger|Thai and Indian food, strong cheese|9–11°C|Exotic and aromatic.
Albariño,Albarino,Alvarinho|white|42|0|84|5|citrus, peach, sea salt|seafood, ceviche|7–10°C|Salty and fresh.
Grüner Veltliner,Gruner Veltliner|white|45|0|80|5|green apple, white pepper|schnitzel, asparagus|8–10°C|Austria's star.
Sémillon,Semillon|white|58|0|60|6|lemon, wax, toast with age|roast chicken, shellfish|8–11°C|Waxy and slow to age.
Moscato,Muscat,Moscatel|white|28|0|48|70|grape, orange blossom, peach|fruit desserts|6–8°C|Fragrant and usually sweet.
Torrontés,Torrontes|white|48|0|55|8|rose, peach, citrus|spicy snacks, empanadas|7–10°C|Smells sweet, tastes dry.
Verdejo|white|45|0|74|5|fennel, lime|tapas, fish|7–10°C|Herbal and crisp.
Garganega|white|42|0|68|5|lemon, almond|risotto, fish|8–10°C|The grape of Soave.
Koshu|white|28|0|66|5|citrus, white peach|sushi, tempura|7–9°C|Japan's delicate white.
Furmint|white|60|0|92|30|apple, honey, smoke|foie gras, blue cheese|9–11°C|The grape of Tokaji.
Glera|sparkling|28|0|62|22|pear, blossom|aperitif, light snacks|6–8°C|The grape of Prosecco.`;
// name(s) | country | grape(s) | type | note
const R=`Pauillac|France|Cabernet Sauvignon|red|Left Bank Bordeaux, home to three First Growths.
Saint-Julien,St Julien|France|Cabernet Sauvignon|red|Left Bank Bordeaux, known for balance.
Saint-Estèphe,St Estephe,Saint-Estephe|France|Cabernet Sauvignon|red|Firm Left Bank Bordeaux.
Margaux|France|Cabernet Sauvignon|red|Perfumed Left Bank Bordeaux.
Haut-Médoc,Haut-Medoc,Médoc|France|Cabernet Sauvignon|red|Left Bank Bordeaux.
Pessac-Léognan,Pessac-Leognan|France|Cabernet Sauvignon|red|Graves; fine reds and whites.
Saint-Émilion,Saint-Emilion,St Emilion|France|Merlot|red|Right Bank Bordeaux.
Pomerol|France|Merlot|red|Plush Right Bank Bordeaux.
Sauternes,Barsac|France|Sémillon|sweet|Sweet wine from noble rot.
Bordeaux|France|Merlot|red|Blends of Merlot and Cabernet Sauvignon.
Chablis|France|Chardonnay|white|Cool northern Burgundy: lean and chalky.
Meursault|France|Chardonnay|white|Rich white Burgundy.
Puligny-Montrachet,Chassagne-Montrachet,Montrachet|France|Chardonnay|white|Some of the finest white Burgundy.
Pouilly-Fuissé,Pouilly-Fuisse,Mâcon,Macon-Villages|France|Chardonnay|white|Southern Burgundy, ripe and friendly.
Gevrey-Chambertin,Chambolle-Musigny,Vosne-Romanée,Vosne-Romanee,Nuits-Saint-Georges,Clos de Vougeot|France|Pinot Noir|red|Côte de Nuits, great red Burgundy.
Pommard,Volnay,Beaune|France|Pinot Noir|red|Côte de Beaune.
Bourgogne,Burgundy|France|Pinot Noir|red|Regional Burgundy. White versions are Chardonnay.
Beaujolais,Morgon,Fleurie,Moulin-à-Vent|France|Gamay|red|Juicy reds from Gamay.
Champagne|France|Chardonnay|sparkling|Traditional-method sparkling wine from northeast France.
Crémant,Cremant|France|Chardonnay|sparkling|French traditional-method sparkling.
Sancerre,Pouilly-Fumé,Pouilly-Fume|France|Sauvignon Blanc|white|Loire Sauvignon Blanc: citrus and flint.
Vouvray|France|Chenin Blanc|white|Loire Chenin, dry to sweet.
Chinon,Bourgueil,Saumur-Champigny|France|Cabernet Franc|red|Fresh Loire red.
Côte-Rôtie,Cote-Rotie,Hermitage,Crozes-Hermitage,Cornas,Saint-Joseph|France|Syrah|red|Northern Rhône Syrah.
Condrieu|France|Viognier|white|Northern Rhône Viognier.
Châteauneuf-du-Pape,Chateauneuf-du-Pape,Gigondas,Vacqueyras|France|Grenache|red|Southern Rhône blend.
Côtes du Rhône,Cotes du Rhone|France|Grenache|red|Everyday Rhône blend.
Côtes de Provence,Cotes de Provence|France|Grenache|rose|Pale, dry Provençal rosé.
Alsace|France|Riesling|white|Aromatic dry whites from a sunny region.
Cahors|France|Malbec|red|The French home of Malbec.
Barolo|Italy|Nebbiolo|red|Great Piedmont red with long ageing.
Barbaresco|Italy|Nebbiolo|red|Barolo's slightly softer neighbour.
Barbera d'Asti,Barbera d'Alba|Italy|Barbera|red|Juicy Piedmont red.
Moscato d'Asti,Asti|Italy|Moscato|sweet|Gently sparkling, sweet and low in alcohol.
Gavi|Italy|Pinot Grigio|white|Crisp Piedmont white made from Cortese.
Chianti Classico,Chianti|Italy|Sangiovese|red|Tuscany's famous red.
Brunello di Montalcino,Rosso di Montalcino|Italy|Sangiovese|red|100% Sangiovese from Montalcino.
Vino Nobile di Montepulciano|Italy|Sangiovese|red|Sangiovese-led Tuscan red.
Bolgheri|Italy|Cabernet Sauvignon|red|Coastal home of the Super Tuscans.
Toscana|Italy|Sangiovese|red|Broad Tuscan IGT.
Amarone|Italy|Corvina|red|Rich, dry red from dried grapes.
Valpolicella,Ripasso|Italy|Corvina|red|Cherry-scented Veneto red.
Soave|Italy|Garganega|white|Almond-scented Veneto white.
Prosecco|Italy|Glera|sparkling|Fresh tank-method sparkling.
Franciacorta|Italy|Chardonnay|sparkling|Italy's top traditional-method sparkling.
Montepulciano d'Abruzzo|Italy|Sangiovese|red|Soft, dark red from the Montepulciano grape.
Taurasi|Italy|Aglianico|red|Powerful southern red.
Etna|Italy|Nebbiolo|red|Volcanic Sicilian red from Nerello Mascalese.
Rioja|Spain|Tempranillo|red|Spain's classic red; look for Crianza or Reserva.
Ribera del Duero|Spain|Tempranillo|red|Powerful high-altitude Tempranillo.
Priorat|Spain|Grenache|red|Dense reds from slate soil.
Rías Baixas,Rias Baixas|Spain|Albariño|white|Atlantic white.
Rueda|Spain|Verdejo|white|Fresh, herbal white.
Cava|Spain|Chardonnay|sparkling|Traditional-method Spanish sparkling.
Jerez,Sherry,Fino,Manzanilla,Oloroso,Amontillado|Spain||fortified|Fortified wine, mostly from Palomino.
Douro|Portugal|Touriga Nacional|red|Dry reds from the Port valley.
Porto,Port,Tawny|Portugal|Touriga Nacional|fortified|Sweet fortified wine.
Madeira|Portugal||fortified|Heated, almost indestructible fortified wine.
Vinho Verde|Portugal|Albariño|white|Light, zesty and low in alcohol.
Mosel|Germany|Riesling|white|Light, steep-slope Riesling.
Rheingau,Pfalz,Rheinhessen,Nahe|Germany|Riesling|white|Riesling with more body.
Wachau,Kamptal,Kremstal|Austria|Grüner Veltliner|white|Danube whites.
Tokaji,Tokaj|Hungary|Furmint|sweet|Historic sweet wine.
Napa Valley,Napa,Oakville,Rutherford,Stags Leap|United States|Cabernet Sauvignon|red|Powerful California Cabernet country.
Sonoma,Russian River Valley|United States|Pinot Noir|red|Varied and cooler than Napa.
Willamette Valley|United States|Pinot Noir|red|Elegant Oregon Pinot Noir.
Columbia Valley|United States|Cabernet Sauvignon|red|Washington's sunny, dry vineyards.
Lodi|United States|Zinfandel|red|Old-vine Zinfandel.
California|United States|Cabernet Sauvignon|red|Broad state-wide origin.
Maipo,Colchagua,Cachapoal|Chile|Cabernet Sauvignon|red|Classic Chilean red country.
Casablanca|Chile|Sauvignon Blanc|white|Cool coastal valley.
Valle Central,Central Valley|Chile|Cabernet Sauvignon|red|Good-value Chilean wine.
Mendoza,Uco Valley,Valle de Uco,Luján de Cuyo|Argentina|Malbec|red|High-altitude Malbec.
Salta,Cafayate|Argentina|Torrontés|white|Very high vineyards.
Stellenbosch,Paarl|South Africa|Cabernet Sauvignon|red|Cape reds.
Swartland|South Africa|Chenin Blanc|white|Old-vine Chenin and Syrah.
Western Cape|South Africa|Chenin Blanc|white|Broad Cape origin.
Barossa,McLaren Vale|Australia|Syrah|red|Rich Shiraz.
Coonawarra|Australia|Cabernet Sauvignon|red|Minty Cabernet on red soil.
Margaret River|Australia|Cabernet Sauvignon|red|Elegant Cabernet and Chardonnay.
Clare Valley,Eden Valley|Australia|Riesling|white|Dry, limey Riesling.
Yarra Valley,Mornington Peninsula|Australia|Pinot Noir|red|Cool-climate Pinot Noir.
Hunter Valley|Australia|Sémillon|white|Long-lived Sémillon.
South Eastern Australia|Australia|Syrah|red|Large multi-region origin.
Marlborough|New Zealand|Sauvignon Blanc|white|Intense passion-fruit Sauvignon.
Central Otago,Martinborough|New Zealand|Pinot Noir|red|Fine New Zealand Pinot Noir.
Hawke's Bay,Hawkes Bay|New Zealand|Merlot|red|Bordeaux blends and Syrah.
Nashik,Nasik,Dindori|India|Syrah|red|India's largest wine region, in Maharashtra.
Nandi Hills|India|Syrah|red|High vineyards near Bengaluru.
Hampi Hills|India|Cabernet Sauvignon|red|Dry, high site in Karnataka.
Akluj|India|Sangiovese|red|Fratelli's home in Maharashtra.
Yamanashi|Japan|Koshu|white|Japan's wine heartland.
Ningxia|China|Cabernet Sauvignon|red|China's high, dry quality region.`;
// producer (aliases) | country | region | note
const P=`Sula|India|Nashik|India's best-known winery, founded in Nashik.
Grover Zampa,Grover|India|Nandi Hills|A pioneer near Bengaluru, known for La Réserve.
La Réserve,La Reserve|India|Nandi Hills|Grover Zampa's flagship Cabernet–Shiraz blend.
Fratelli|India|Akluj|Italian–Indian estate; its top red is Sette.
KRSMA|India|Hampi Hills|Small, high-quality estate in Karnataka.
York|India|Nashik|Family winery by Gangapur lake.
Vallonné,Vallonne|India|Nashik|Boutique French-style estate.
Reveilo|India|Nashik|Estate winery with Italian influence.
Charosa|India|Nashik|Nashik winery with Tempranillo and Viognier.
Big Banyan|India|Karnataka|Karnataka label with an accessible range.
Four Seasons|India|Maharashtra|Large Maharashtra producer.
Soma|India|Nashik|Nashik winery and resort.
Chandon|India / international||Moët Hennessy's sparkling house, with a winery in Nashik.
Moët & Chandon,Moet & Chandon,Moët,Moet|France|Champagne|The largest Champagne house.
Dom Pérignon,Dom Perignon|France|Champagne|Prestige vintage Champagne from the Moët family.
Veuve Clicquot|France|Champagne|Famous yellow label, Pinot Noir-led.
Krug|France|Champagne|Rich, barrel-fermented Champagne.
Bollinger|France|Champagne|Powerful, Pinot Noir-led style.
Pol Roger|France|Champagne|Elegant, family-owned house.
Taittinger|France|Champagne|Chardonnay-led and fine.
Louis Roederer|France|Champagne|The house behind Cristal.
Mumm,Laurent-Perrier,Perrier-Jouët,Perrier-Jouet,Ruinart,Piper-Heidsieck|France|Champagne|A classic Champagne house.
Lafite|France|Pauillac|First Growth of the 1855 classification (Château Lafite Rothschild).
Mouton Rothschild|France|Pauillac|First Growth since 1973, with artist labels.
Mouton Cadet|France|Bordeaux|Widely sold Bordeaux brand from the Mouton family.
Château Latour,Chateau Latour|France|Pauillac|First Growth, very long-lived.
Haut-Brion|France|Pessac-Léognan|The First Growth outside the Médoc.
Pétrus,Petrus|France|Pomerol|Legendary Merlot estate.
Cheval Blanc|France|Saint-Émilion|Famous Cabernet Franc–Merlot blend.
d'Yquem|France|Sauternes|The greatest name in Sauternes.
Louis Jadot,Joseph Drouhin,Bouchard|France|Bourgogne|Well-known Burgundy merchant.
E. Guigal,Guigal,Chapoutier,Paul Jaboulet|France|Côtes du Rhône|Leading Rhône producer.
Whispering Angel|France|Côtes de Provence|The world's best-known Provence rosé.
Trimbach,Hugel|France|Alsace|Historic Alsace family house.
Antinori,Tignanello|Italy|Toscana|Historic Tuscan family; Tignanello is its Super Tuscan.
Sassicaia|Italy|Bolgheri|The original Cabernet-based Super Tuscan.
Ornellaia|Italy|Bolgheri|Top Bolgheri blend.
Gaja|Italy|Barbaresco|A Piedmont icon.
Masi|Italy|Amarone|A Veneto specialist in dried-grape wine.
Santa Margherita|Italy||Popular northern Italian Pinot Grigio.
Ruffino,Frescobaldi,Castello Banfi|Italy|Chianti|Large, respected Tuscan producer.
Torres|Spain||Famous Spanish family winery.
Marqués de Riscal,Marques de Riscal,Marqués de Cáceres,Marques de Caceres,CVNE,Campo Viejo,Muga|Spain|Rioja|Classic Rioja producer.
Vega Sicilia|Spain|Ribera del Duero|One of Spain's most famous estates.
Freixenet,Codorníu,Codorniu|Spain|Cava|Major Cava producer.
Taylor's,Graham's,Sandeman,Fonseca,Cockburn's,Dow's|Portugal|Porto|Historic Port house.
Dr. Loosen,Dr Loosen|Germany|Mosel|Leading Mosel Riesling estate.
Robert Mondavi,Mondavi|United States|Napa Valley|The Napa pioneer.
Opus One|United States|Napa Valley|Mondavi–Rothschild joint venture, a Bordeaux blend.
Caymus,Beringer,Stag's Leap|United States|Napa Valley|Well-known Napa producer.
Kendall-Jackson|United States|California|Known for ripe Chardonnay.
Barefoot|United States|California|Large, easy-drinking brand.
Concha y Toro,Casillero del Diablo,Don Melchor|Chile|Maipo|Chile's largest wine company.
Montes,Santa Rita,Errázuriz,Errazuriz,Cono Sur|Chile|Colchagua|Well-known Chilean producer.
Catena|Argentina|Mendoza|The family that led high-altitude Malbec.
Trapiche,Norton,Trivento|Argentina|Mendoza|Large Mendoza winery.
Penfolds|Australia|Barossa|Maker of Grange.
Jacob's Creek,Jacobs Creek,Wolf Blass,Peter Lehmann|Australia|Barossa|Widely sold South Australian brand.
Yellow Tail,[yellow tail]|Australia|South Eastern Australia|Huge-selling, fruity brand.
Hardys,Lindeman's|Australia|South Eastern Australia|Large, value-focused brand.
Cloudy Bay|New Zealand|Marlborough|The wine that made Marlborough famous.
Oyster Bay,Villa Maria,Brancott,Kim Crawford|New Zealand|Marlborough|Popular New Zealand producer.
Nederburg,KWV,Kanonkop|South Africa|Stellenbosch|Established Cape producer.
Two Oceans|South Africa|Western Cape|Everyday Cape brand.`;
const T=[["grand cru","Grand Cru: a top-ranked site or estate. The meaning changes by region."],["premier cru","Premier Cru: a high classification, just below Grand Cru in Burgundy."],["1er cru","Premier Cru: a high classification, just below Grand Cru in Burgundy."],["gran reserva","Gran Reserva: Spain's longest legal ageing category."],["reserva","Reserva: legal minimum ageing in Spain."],["crianza","Crianza: aged at least 2 years for Rioja reds."],["riserva","Riserva: longer minimum ageing in Italy."],["brut nature","Brut Nature: bone dry, 0–3 g/L sugar."],["extra dry","Extra Dry: slightly sweeter than Brut."],["demi-sec","Demi-Sec: medium-sweet sparkling."],["brut","Brut: dry sparkling wine, up to 12 g/L sugar."],["blanc de blancs","Blanc de Blancs: made only from white grapes."],["blanc de noirs","Blanc de Noirs: white wine from black grapes."],["docg","DOCG: Italy's top quality category."],["trocken","Trocken: dry."],["kabinett","Kabinett: the lightest Prädikat level."],["spätlese","Spätlese: late-harvested, riper grapes."],["auslese","Auslese: selected, very ripe bunches."],["old vines","Old vines: usually more concentrated, but not a legal term."],["vieilles vignes","Vieilles Vignes: old vines, not strictly defined."],["late harvest","Late harvest: riper and usually sweet."],["estate bottled","Estate bottled: grown and bottled by the producer."],["vintage port","Vintage Port: decant before serving."],["rosé","Rosé: pink wine from short skin contact."],["blush","Blush: a light pink, often off-dry wine."]];
const cut=(s,n)=>s.split('\n').map(l=>{const p=l.split('|');return{names:p[0].split(','),f:p.slice(1)}});
window.WINE={
 grapes:cut(G).map(x=>({names:x.names,color:x.f[0],body:+x.f[1],tannin:+x.f[2],acid:+x.f[3],sweet:+x.f[4],aroma:x.f[5],food:x.f[6],temp:x.f[7],note:x.f[8]})),
 regions:cut(R).map(x=>({names:x.names,country:x.f[0],grape:x.f[1],type:x.f[2],note:x.f[3]})),
 producers:cut(P).map(x=>({names:x.names,country:x.f[0],region:x.f[1],note:x.f[2]})),terms:T};
const norm=s=>(' '+s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’`´]/g,"'").replace(/[^a-z0-9%.,']+/g,' ')+' ').replace(/\s+/g,' ');
function lev1(a,b){a=a.replace(/rn/g,'m');b=b.replace(/rn/g,'m');if(a===b)return true;if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
function find(list,txt){const words=txt.trim().split(' ').map(w=>w.replace(/^[.,']+|[.,']+$/g,''));const hits=[];
 for(const it of list)for(const n of it.names){const k=norm(n).trim(),kw=k.split(' ');let at=-1;
  for(let i=0;i<=words.length-kw.length;i++){if(kw.every((w,j)=>words[i+j]===w||(w.length>=7&&lev1(words[i+j],w)))){at=i;break}}
  if(at>=0)hits.push({it,name:n,len:k.length,at,kw:kw.length})}
 // drop hits covered by longer ones
 hits.sort((a,b)=>b.len-a.len);const used=[];return hits.filter(h=>{for(const u of used)if(h.at<u.at+u.kw&&u.at<h.at+h.kw)return false;used.push(h);return true}).filter((h,i,a)=>a.findIndex(x=>x.it===h.it)===i)}
WINE.norm=norm;WINE.find=find;
window.readLabel=function(lines){
 const raw=lines.map(l=>l.t||l).join('\n'),txt=norm(raw);
 const gr=find(WINE.grapes,txt),rg=find(WINE.regions,txt),pr=find(WINE.producers,txt);
 let producer=pr[0]&&pr[0].it,prName=pr[0]&&pr[0].name,region=rg[0]&&rg[0].it,rName=rg[0]&&rg[0].name,guessed=[];
 if(!region&&producer&&producer.region){region=WINE.regions.find(r=>r.names.includes(producer.region));rName=producer.region;if(region)guessed.push('region')}
 let grape=gr[0]&&gr[0].it,gName=gr[0]&&gr[0].name;
 if(!grape&&region&&region.grape){grape=WINE.grapes.find(g=>g.names.includes(region.grape));if(grape){gName=region.grape;guessed.push('grape')}}
 const yr=(new Date).getFullYear();let ys=(raw.match(/\b(19[4-9]\d|20[0-4]\d)\b/g)||[]).map(Number).filter(y=>y<=yr);
 ys=ys.filter(y=>!new RegExp("(since|founded|depuis|established|est\\.?|fondata nel|desde|anno|seit)\\s*(in\\s*)?"+y,'i').test(raw));
 const vintage=ys.length?Math.max(...ys):null;
 const am=raw.match(/(\d{1,2}(?:[.,]\d{1,2})?)\s*%/);let abv=am?parseFloat(am[1].replace(',','.')):null;if(abv!==null&&(abv<4||abv>50))abv=null;
 const vol=raw.match(/\b(\d{2,4}(?:[.,]\d+)?)\s*(ml|cl)\b/i);
 const terms=[];for(const [k,d] of WINE.terms){if(txt.includes(norm(k))&&!terms.some(t=>t.k.includes(k)))terms.push({k,d})}
 let type=region&&!(guessed.includes('region')&&gr[0])?region.type:null;if(gr[0])type=(type==='sparkling'||type==='fortified'||type==='sweet')?type:grape.color;if(!type&&grape)type=grape.color;
 if(/ (rose|rosato|rosado|blush) /.test(txt))type='rose';
 if(/ (sparkling|brut|spumante|cremant|methode traditionnelle|methode champenoise) /.test(txt)||terms.some(t=>/brut|blanc de/.test(t.k)))type='sparkling';
 else if(/ (blanc|white|bianco|blanco) /.test(txt)&&!gr[0]&&type==='red')type='white';
 if(type==='sparkling'&&!gr[0]&&!(region&&region.type==='sparkling')){grape=null;gName=null;guessed=guessed.filter(x=>x!=='grape')}
 if(region&&region.grape&&!gr[0]&&type==='white'&&region.type==='red'){const m={France:'Sauvignon Blanc'}[region.country];if(/bourgogne/i.test(region.names[0]))gName='Chardonnay';else gName=m;grape=WINE.grapes.find(g=>g.names.includes(gName))}
 const big=lines.filter(l=>l.t&&/[a-zA-Z]{3}/.test(l.t)).sort((a,b)=>(b.h||0)-(a.h||0))[0];
 let name=[prName||(big&&big.t),gr[0]&&gName!==prName?gr.slice(0,3).map(g=>g.name).join(' '):(rName&&!guessed.includes('region')?rName:'')].filter((v,i,a)=>v&&!(i&&a[0]&&norm(a[0]).includes(norm(v).trim()))).join(' · ')||'Unknown wine';
 let score=(pr[0]?2:0)+(rg[0]?2:0)+(gr[0]?2:0)+(vintage?1:0)+(abv?1:0);
 return{name,producer:prName||null,producerNote:producer?producer.note:null,country:(region&&region.country)||(producer&&producer.country)||null,region:rName||null,regionNote:region?region.note:null,grapes:gr.length?gr.map(g=>g.name):(gName?[gName]:[]),g:grape||null,type:type||null,vintage,abv,volume:vol?vol[0]:null,terms:terms.slice(0,4),guessed,score,isWine:score>=2,raw}};
})();
