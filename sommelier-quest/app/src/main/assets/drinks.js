/* Drinks knowledge and the menu reader for My Learning. Loaded after winedb.js. */
(function(){
// id | label | kind | words on a menu | what it is | how it is served | class in the course
const T=`maltscotch|Single malt Scotch whisky|spirit|single malt scotch,scotch single malt,single malt,single malts|Scotch made at one distillery from malted barley only, and aged at least three years in oak.|Neat in a tulip glass with a little water on the side.|whisky
scotch|Blended Scotch whisky|spirit|blended scotch,scotch whisky,scotch|Malt and grain whiskies from several Scottish distilleries, blended for a steady house taste.|Neat, on ice, or long with soda.|whisky
irish|Irish whiskey|spirit|irish whiskey,irish whisky,irish|Whiskey from Ireland, aged at least three years. It is often distilled three times.|Neat, on ice, or in an Irish Coffee.|whisky
bourbon|Bourbon whiskey|spirit|bourbon,bourbons|American whiskey from at least 51% corn, aged in new charred oak.|Neat, on ice, or in an Old Fashioned.|whisky
tennessee|Tennessee whiskey|spirit|tennessee whiskey,tennessee|American whiskey from Tennessee, normally filtered through maple charcoal before ageing.|Neat, on ice, or with cola.|whisky
canadian|Canadian whisky|spirit|canadian whisky,canadian|Usually a light blended whisky, aged at least three years in Canada.|On ice or long with ginger ale.|whisky
japwhisky|Japanese whisky|spirit|japanese whisky,japanese whiskey|Whisky from Japan, made in a style that grew out of Scotch.|Neat, or as a highball with cold soda.|whisky
indmalt|Indian single malt whisky|spirit|indian single malt,indian single malts|Malt whisky from one Indian distillery. The heat makes it mature much faster than in Scotland.|Neat in a tulip glass with a little water on the side.|whisky
indwhisky|Indian whisky|spirit|indian whisky,indian whiskies,premium indian whisky|Usually a blend. Many brands mix grain or molasses spirit with malt whisky.|On ice, with soda or with water.|whisky
whisky|Whisky|spirit|whisky,whiskey,whiskies,whiskeys,rye whiskey,rye|A spirit distilled from fermented grain and aged in wood.|Neat, on ice, or long with soda.|whisky
gin|Gin|spirit|gin,gins,london dry gin,london dry|A neutral spirit flavoured with juniper and other botanicals.|With tonic and a garnish, or in a Martini.|ginvodka
vodka|Vodka|spirit|vodka,vodkas|A clean, neutral spirit, often made from grain or potatoes.|Ice cold, or in long drinks and cocktails.|ginvodka
rum|Rum|spirit|rum,rums,white rum,dark rum,spiced rum,rhum|A spirit distilled from sugar cane juice or molasses.|Aged rum neat, white rum in cocktails.|rumteq
cachaca|Cachaça|spirit|cachaca|A Brazilian spirit from fresh sugar cane juice.|In a Caipirinha.|rumteq
tequila|Tequila|spirit|tequila,tequilas|A Mexican spirit from blue agave.|Aged styles neat, blanco in a Margarita.|rumteq
mezcal|Mezcal|spirit|mezcal,mescal|A Mexican agave spirit. The agave is often roasted in earth pits, which gives smoke.|Neat in small sips.|rumteq
cognac|Cognac|spirit|cognac,cognacs|French brandy from the Cognac area, distilled twice in copper pot stills and aged in oak.|Neat in a tulip glass after dinner.|brandy
armagnac|Armagnac|spirit|armagnac|French brandy from Gascony, usually distilled once in a column still.|Neat after dinner.|brandy
calvados|Calvados|spirit|calvados|Apple brandy from Normandy, sometimes with pears.|Neat after dinner, or between courses.|brandy
grappa|Grappa|spirit|grappa|An Italian spirit from the grape skins left after winemaking.|A small glass after dinner.|brandy
pisco|Pisco|spirit|pisco|A grape brandy from Peru and Chile.|In a Pisco Sour.|brandy
brandy|Brandy|spirit|brandy,brandies|A spirit distilled from wine or fermented fruit.|Neat after dinner, or in cocktails.|brandy
feni|Feni|spirit|feni,fenny,cashew feni|A Goan spirit from cashew apples or coconut palm sap.|With lime soda and salt, or neat.|lowalc
vermouth|Vermouth|liqueur|vermouth,vermouths|Wine made stronger with spirit and flavoured with herbs, including wormwood.|Chilled over ice, or in a Martini or Negroni.|liqueur
bitter|Bitter aperitif|liqueur|aperitif,aperitifs,amaro,bitters|A bittersweet drink flavoured with herbs, roots and peel, made to wake up the appetite.|Over ice with soda, before the meal.|liqueur
cream|Cream liqueur|liqueur|irish cream,cream liqueur|A sweet liqueur that mixes cream with spirit.|Over ice after dinner.|liqueur
coffeeliq|Coffee liqueur|liqueur|coffee liqueur|A sweet liqueur flavoured with coffee.|Over ice, or in an Espresso Martini.|liqueur
orangeliq|Orange liqueur|liqueur|triple sec,orange liqueur,curacao|A sweet liqueur flavoured with orange peel.|In a Margarita or Cosmopolitan.|liqueur
herbliq|Herbal liqueur|liqueur|herbal liqueur|A sweet liqueur flavoured with herbs and spices.|Ice cold in a small glass after dinner.|liqueur
nutliq|Almond or nut liqueur|liqueur|amaretto,hazelnut liqueur|A sweet liqueur that tastes of almond or nuts.|Over ice, or in an Amaretto Sour.|liqueur
fruitliq|Fruit liqueur|liqueur|limoncello,peach schnapps,schnapps,creme de cassis,melon liqueur|A sweet liqueur flavoured with fruit.|Chilled after dinner, or in cocktails.|liqueur
anise|Anise spirit or liqueur|liqueur|sambuca,ouzo,pastis,absinthe,arak|A drink that tastes of aniseed. Many turn cloudy when water is added.|With cold water, or as a small glass after dinner.|liqueur
liqueur|Liqueur|liqueur|liqueur,liqueurs,digestif,digestifs|A spirit that has been sweetened and flavoured.|Over ice after dinner, or in cocktails.|liqueur
lager|Lager|beer|lager,pilsner,pilsener,pils,draught beer,draft beer|Beer made with bottom-fermenting yeast at cool temperatures. Clean and crisp.|Very cold, at about 3–7°C.|beerstyle
wheat|Wheat beer|beer|wheat beer,witbier,wit,weissbier,hefeweizen,weizen|Cloudy beer with a large share of wheat, often with banana, clove or citrus notes.|Cold, in a tall glass with a big foam.|beerstyle
stout|Stout|beer|stout,porter|Dark beer from roasted grain, with coffee and cocoa notes.|Cool, at about 6–10°C.|beerstyle
ale|Ale|beer|pale ale,ipa,india pale ale,amber ale,blonde ale,ale,belgian ale|Beer made with top-fermenting yeast at warmer temperatures. Fruity and fuller.|Cool, at about 7–12°C.|beerstyle
beer|Beer|beer|beer,beers,craft beer,craft beers,strong beer,pint,pitcher|A fermented drink from malted grain, hops, yeast and water.|Cold, in a clean glass with foam.|beerstyle
cider|Cider|beer|cider,ciders|A drink fermented from apples.|Cold, over ice if the guest likes.|cider
sake|Sake|sake|sake,junmai,daiginjo,ginjo,honjozo,nigori|A Japanese drink fermented from rice, koji, yeast and water.|Chilled for fine styles, warm for simple ones.|sake
soju|Soju|spirit|soju|A clear Korean spirit, traditionally from rice.|Ice cold in small glasses.|sake
cocktail|Cocktail|cocktail|cocktail,cocktails|A mixed drink that balances spirit, sour, sweet or bitter.|In the glass that suits its style, very cold.|families
mocktail|Mocktail|mocktail|mocktail,mocktails,virgin,zero proof|A mixed drink without alcohol.|Fresh and cold, with a good garnish.|lowalc
tea|Tea|tea|tea,teas,chai,assam,darjeeling,nilgiri,earl grey,english breakfast,green tea,jasmine tea,oolong,white tea,matcha,sencha,masala chai,iced tea|An infusion of the leaves of Camellia sinensis.|In a warm cup. Black tea takes near-boiling water, green tea cooler water.|teabrew
tisane|Herbal infusion|tea|chamomile,camomile,peppermint tea,hibiscus,rooibos,herbal tea|An infusion of herbs or flowers. It has no real tea in it.|Hot, brewed for about five minutes.|teatypes
coffee|Coffee|coffee|coffee,coffees,espresso,cappuccino,latte,americano,macchiato,mocha,flat white,filter coffee,cold brew,ristretto,cortado,affogato,doppio,cafe latte|A drink brewed from roasted and ground coffee seeds.|Fresh, in a warm cup.|espresso
still|Still water|soft|still water,mineral water,packaged water,water|Water without added gas.|Chilled, without ice unless the guest asks.|waterserv
sparkwater|Sparkling water|soft|sparkling water,soda water,club soda,soda|Water with natural or added carbon dioxide.|Well chilled, without ice unless the guest asks.|waterserv
tonic|Tonic water|soft|tonic,tonic water,ginger ale,ginger beer,bitter lemon|A fizzy mixer. Tonic gets its bitter taste from quinine.|Very cold, poured gently over ice.|soft
softdrink|Soft drink|soft|soft drink,soft drinks,aerated beverages,aerated,cola,energy drink,fresh juice,juice,juices,milkshake,milk shake,shake,smoothie,lassi,lemonade,fresh lime soda,fresh lime|A drink without alcohol, such as a soda, juice or shake.|Cold and fresh.|soft`.split('\n').map(l=>{const p=l.split('|');return{id:p[0],label:p[1],kind:p[2],names:p[3].split(','),what:p[4],serve:p[5],les:p[6]}});
const TY=Object.fromEntries(T.map(t=>[t.id,t]));
// names | type | country | place or fact
const B=`Glenfiddich,Glenlivet,The Glenlivet,Macallan,The Macallan,Balvenie,Aberlour,Cardhu,Glenfarclas,Cragganmore,Glen Grant|maltscotch|Scotland|Speyside
Glenmorangie,Dalmore,Oban,Dalwhinnie,Clynelish,Aberfeldy,Glendronach|maltscotch|Scotland|Highlands
Ardbeg,Laphroaig,Lagavulin,Bowmore,Bruichladdich,Caol Ila,Bunnahabhain|maltscotch|Scotland|Islay
Talisker|maltscotch|Scotland|Isle of Skye
Highland Park|maltscotch|Scotland|Orkney
Springbank|maltscotch|Scotland|Campbeltown
Auchentoshan,Glenkinchie|maltscotch|Scotland|Lowlands
Singleton,The Singleton|maltscotch|Scotland|
Johnnie Walker,Chivas Regal,Chivas,Ballantine's,Ballantines,Dewar's,Dewars,Teacher's,Teachers,Black & White,Black Dog,100 Pipers,Vat 69,J&B,Famous Grouse,Cutty Sark,Royal Salute,Grant's,Whyte & Mackay,Monkey Shoulder|scotch|Scotland|
Jameson,Bushmills,Tullamore,Tullamore Dew,Redbreast,Teeling|irish|Ireland|
Jim Beam,Maker's Mark,Makers Mark,Woodford Reserve,Bulleit,Buffalo Trace,Wild Turkey,Four Roses,Knob Creek|bourbon|United States|Kentucky
Jack Daniel's,Jack Daniels,Gentleman Jack,George Dickel|tennessee|United States|Tennessee
Canadian Club,Crown Royal|canadian|Canada|
Yamazaki,Hibiki,Hakushu,Nikka,Toki,Chita|japwhisky|Japan|
Amrut|indmalt|India|Bengaluru
Paul John|indmalt|India|Goa
Rampur|indmalt|India|Uttar Pradesh
Indri|indmalt|India|Haryana
Gianchand|indmalt|India|Jammu
Blenders Pride,Blender's Pride,Royal Stag,Antiquity,Signature,McDowell's,Mcdowells,Royal Challenge,Officer's Choice,Imperial Blue,Rockford|indwhisky|India|
Bombay Sapphire,Beefeater,Gordon's,Gordons,Plymouth,Sipsmith,Bulldog|gin|England|
Tanqueray,Hendrick's,Hendricks|gin|Scotland|
The Botanist,Botanist|gin|Scotland|Islay
Monkey 47|gin|Germany|Black Forest
Roku|gin|Japan|
Greater Than,Hapusa,Stranger & Sons,Pumori,Samsara|gin|India|Goa
Jaisalmer|gin|India|
Malfy|gin|Italy|
Gin Mare|gin|Spain|
Absolut|vodka|Sweden|
Grey Goose,Ciroc|vodka|France|
Belvedere,Chopin,Zubrowka|vodka|Poland|
Ketel One|vodka|Netherlands|
Tito's,Titos,Skyy|vodka|United States|
Finlandia|vodka|Finland|
Reyka|vodka|Iceland|
Haku|vodka|Japan|
Magic Moments|vodka|India|
Smirnoff,Stolichnaya,Stoli,Beluga|vodka||
Bacardi,Captain Morgan,Kraken|rum||
Old Monk,Camikara,Maka Zai|rum|India|
Segredo Aldeia|rum|India|Goa
Havana Club|rum|Cuba|
Mount Gay|rum|Barbados|
Appleton,Appleton Estate,Myers's|rum|Jamaica|
Diplomatico|rum|Venezuela|
Zacapa,Ron Zacapa|rum|Guatemala|
El Dorado|rum|Guyana|
Flor de Cana|rum|Nicaragua|
Goslings|rum|Bermuda|
Patron,Don Julio,Jose Cuervo,Sauza,Herradura,Casamigos,Olmeca,1800,Espolon,El Jimador,Clase Azul,Cazadores|tequila|Mexico|
Del Maguey,Montelobos,Ilegal|mezcal|Mexico|
Hennessy,Remy Martin,Martell,Courvoisier,Camus,Hine|cognac|France|Cognac
Janneau|armagnac|France|Gascony
Boulard,Pere Magloire|calvados|France|Normandy
Honey Bee,Morpheus,Mansion House|brandy|India|
Metaxa|brandy|Greece|
Martini Rosso,Martini Bianco,Martini Extra Dry,Cinzano,Carpano|vermouth|Italy|
Noilly Prat,Dolin|vermouth|France|
Campari,Aperol,Cynar,Fernet Branca,Fernet-Branca|bitter|Italy|
Baileys,Bailey's|cream|Ireland|
Amarula|cream|South Africa|marula fruit
Kahlua|coffeeliq|Mexico|
Tia Maria|coffeeliq||
Cointreau,Grand Marnier|orangeliq|France|
Jagermeister|herbliq|Germany|56 herbs, roots and fruits
Drambuie|herbliq|Scotland|Scotch, honey and herbs
Benedictine,Chartreuse|herbliq|France|
Galliano|herbliq|Italy|
Disaronno|nutliq|Italy|
Frangelico|nutliq|Italy|hazelnut
Chambord|fruitliq|France|black raspberry
Midori|fruitliq|Japan|melon
Malibu|liqueur||coconut
Pernod,Ricard|anise|France|
Kingfisher|lager|India|
Budweiser,Miller,Coors|lager|United States|
Heineken,Amstel|lager|Netherlands|
Corona|lager|Mexico|
Stella Artois|lager|Belgium|
Carlsberg,Tuborg|lager|Denmark|
Peroni|lager|Italy|
Asahi,Kirin,Sapporo|lager|Japan|
Beck's,Becks|lager|Germany|
Tiger|lager|Singapore|
Singha,Chang|lager|Thailand|
Foster's,Fosters|lager|Australia|
Hoegaarden|wheat|Belgium|
Erdinger,Paulaner,Weihenstephaner,Weihenstephan|wheat|Germany|
Guinness|stout|Ireland|
Chimay,Leffe,Duvel|ale|Belgium|
Bira 91,Bira,Simba,White Owl|beer|India|
Geist|beer|India|Bengaluru
Evian|still|France|
Acqua Panna|still|Italy|
Himalayan|still|India|
Fiji|still|Fiji|
Voss|still|Norway|
Perrier,Badoit|sparkwater|France|
San Pellegrino,S.Pellegrino,S. Pellegrino|sparkwater|Italy|
Fever-Tree,Fever Tree|tonic|England|
Svami|tonic|India|
Schweppes|tonic||
Coca-Cola,Coca Cola,Coke,Pepsi,Sprite,7 Up,7up,Fanta,Thums Up,Limca|softdrink||
Red Bull|softdrink|Austria|
Dewazakura,Dassai,Hakutsuru,Gekkeikan,Ozeki|sake|Japan|`.split('\n').flatMap(l=>{const p=l.split('|');return p[0].split(',').map(n=>({names:[n],type:p[1],country:p[2],place:p[3]||''}))});
// name(s) | base | ingredients | method | glass
const C=`Old Fashioned|whiskey|Whiskey, Sugar, Bitters|Build over ice and stir|Rocks glass
Manhattan|whiskey|Rye whiskey, Sweet vermouth, Bitters|Stir and strain|Cocktail glass
Whiskey Sour,Whisky Sour|whiskey|Whiskey, Lemon juice, Sugar syrup|Shake|Rocks glass
Mint Julep|whiskey|Bourbon, Mint, Sugar|Build over crushed ice|Julep cup
Penicillin|whiskey|Scotch, Lemon juice, Honey and ginger syrup|Shake|Rocks glass
Rob Roy|whiskey|Scotch, Sweet vermouth, Bitters|Stir and strain|Cocktail glass
Irish Coffee|whiskey|Irish whiskey, Hot coffee, Sugar, Cream|Build|Warm stemmed glass
Boulevardier|whiskey|Bourbon, Campari, Sweet vermouth|Stir|Rocks glass
Negroni|gin|Gin, Campari, Sweet vermouth|Build over ice and stir|Rocks glass
Dry Martini,Gin Martini,Classic Martini|gin|Gin, Dry vermouth|Stir and strain|Martini glass
Tom Collins,John Collins|gin|Gin, Lemon juice, Sugar syrup, Soda|Build over ice|Highball glass
Gin Fizz|gin|Gin, Lemon juice, Sugar syrup, Soda|Shake, then top with soda|Highball glass
Gimlet|gin|Gin, Lime cordial|Stir or shake|Cocktail glass
Singapore Sling|gin|Gin, Cherry liqueur, Pineapple juice, Lime juice|Shake|Highball glass
Clover Club|gin|Gin, Raspberry syrup, Lemon juice, Egg white|Shake|Cocktail glass
Aviation|gin|Gin, Maraschino liqueur, Lemon juice, Violet liqueur|Shake|Cocktail glass
White Lady|gin|Gin, Orange liqueur, Lemon juice|Shake|Cocktail glass
Bramble|gin|Gin, Lemon juice, Sugar syrup, Blackberry liqueur|Shake, then drizzle the liqueur|Rocks glass
French 75|gin|Gin, Lemon juice, Sugar syrup, Champagne|Shake, then top with Champagne|Flute
Gin and Tonic,Gin & Tonic,G&T|gin|Gin, Tonic water|Build over ice|Highball or balloon glass
Bee's Knees,Bees Knees|gin|Gin, Lemon juice, Honey syrup|Shake|Cocktail glass
Daiquiri|rum|White rum, Lime juice, Sugar syrup|Shake|Cocktail glass
Mojito|rum|White rum, Lime, Mint, Sugar, Soda|Build and churn|Highball glass
Pina Colada|rum|White rum, Coconut cream, Pineapple juice|Blend or shake|Tall glass
Mai Tai|rum|Rum, Orange liqueur, Almond syrup, Lime juice|Shake|Rocks glass
Cuba Libre|rum|Rum, Cola, Lime juice|Build over ice|Highball glass
Dark and Stormy,Dark 'n' Stormy,Dark & Stormy|rum|Dark rum, Ginger beer, Lime|Build over ice|Highball glass
Caipirinha|cachaça|Cachaça, Lime, Sugar|Muddle and build|Rocks glass
Margarita|tequila|Tequila, Orange liqueur, Lime juice|Shake|Margarita or cocktail glass
Paloma|tequila|Tequila, Grapefruit soda, Lime juice|Build over ice|Highball glass
Tequila Sunrise|tequila|Tequila, Orange juice, Grenadine|Build, then sink the grenadine|Highball glass
Cosmopolitan|vodka|Citrus vodka, Orange liqueur, Lime juice, Cranberry juice|Shake|Cocktail glass
Moscow Mule|vodka|Vodka, Ginger beer, Lime juice|Build over ice|Copper mug
Bloody Mary|vodka|Vodka, Tomato juice, Lemon juice, Spices|Stir or roll|Highball glass
Espresso Martini|vodka|Vodka, Coffee liqueur, Espresso, Sugar syrup|Shake|Cocktail glass
Screwdriver|vodka|Vodka, Orange juice|Build over ice|Highball glass
Black Russian|vodka|Vodka, Coffee liqueur|Build over ice|Rocks glass
White Russian|vodka|Vodka, Coffee liqueur, Cream|Build over ice|Rocks glass
Sex on the Beach|vodka|Vodka, Peach schnapps, Orange juice, Cranberry juice|Build over ice|Highball glass
Vodka Martini|vodka|Vodka, Dry vermouth|Stir and strain|Martini glass
Long Island Iced Tea,Long Island|several spirits|Vodka, Tequila, White rum, Gin, Orange liqueur, Lemon juice, Cola|Build over ice|Highball glass
Sidecar|cognac|Cognac, Orange liqueur, Lemon juice|Shake|Cocktail glass
Brandy Alexander|cognac|Cognac, Chocolate liqueur, Cream|Shake|Cocktail glass
Pisco Sour|pisco|Pisco, Lemon or lime juice, Sugar syrup, Egg white|Shake|Rocks glass
Aperol Spritz|sparkling wine|Prosecco, Aperol, Soda|Build over ice|Wine glass
Bellini|sparkling wine|Prosecco, Peach purée|Pour gently|Flute
Mimosa|sparkling wine|Sparkling wine, Orange juice|Pour gently|Flute
Kir Royale|sparkling wine|Champagne, Blackcurrant liqueur|Pour gently|Flute
Champagne Cocktail|sparkling wine|Champagne, Cognac, Sugar cube, Bitters|Build|Flute
Americano Cocktail|Campari|Campari, Sweet vermouth, Soda|Build over ice|Rocks glass
Sangria|wine|Wine, Fruit, Sugar, Juice|Mix and chill|Wine glass
Amaretto Sour|amaretto|Amaretto, Lemon juice, Sugar syrup|Shake|Rocks glass
Grasshopper|liqueur|Mint liqueur, Chocolate liqueur, Cream|Shake|Cocktail glass
Virgin Mojito,Nojito|no alcohol|Lime, Mint, Sugar, Soda|Build and churn|Highball glass
Virgin Mary|no alcohol|Tomato juice, Lemon juice, Spices|Stir|Highball glass
Virgin Pina Colada,Virgin Colada|no alcohol|Coconut cream, Pineapple juice|Blend|Tall glass
Shirley Temple|no alcohol|Ginger ale, Grenadine|Build over ice|Highball glass
Fruit Punch|no alcohol|Mixed fruit juices, Grenadine|Shake or build|Tall glass`.split('\n').map(l=>{const p=l.split('|');return{names:p[0].split(','),base:p[1],ing:p[2].split(', '),how:p[3],glass:p[4]}});
// house drinks | what they are
const H=[['Espresso','A short, strong coffee pushed through fine grounds under pressure.'],['Cappuccino','Espresso with steamed milk and a thick cap of foam.'],['Latte','Espresso with plenty of steamed milk and a thin layer of foam.'],['Americano','Espresso made longer with hot water.'],['Macchiato','Espresso marked with a spoon of milk foam.'],['Mocha','Espresso with chocolate and steamed milk.'],['Flat White','Espresso with silky steamed milk and very little foam.'],['Ristretto','An espresso stopped early, with less water.'],['Cortado','Espresso cut with a similar amount of warm milk.'],['Affogato','Vanilla ice cream with hot espresso poured over it.'],['Cold Brew','Coffee steeped in cold water for many hours.'],['Filter Coffee','In South India: strong drip coffee, often with chicory, mixed with hot milk.'],['Darjeeling','Light, fragrant tea from the hills of West Bengal, with muscatel notes.'],['Assam','Strong, malty black tea from north-east India.'],['Nilgiri','Bright, fragrant black tea from the hills of South India.'],['Earl Grey','Black tea scented with bergamot, a citrus fruit.'],['English Breakfast','A strong black tea blend that takes milk well.'],['Green Tea','Tea that is heated soon after picking, so it stays green and unoxidised.'],['Jasmine Tea','Green tea scented with jasmine flowers.'],['Oolong','Tea that is partly oxidised, between green and black.'],['Masala Chai','Black tea boiled with milk, sugar and spices such as cardamom and ginger.'],['Matcha','Japanese green tea ground to a fine powder and whisked with water.'],['Chamomile','A calming infusion of chamomile flowers, with no real tea in it.']];
const norm=WINE.norm,find=WINE.find,tl=T.map(t=>({names:t.names,t})).filter(x=>x.names[0]),hs=H.map(h=>({names:[h[0]],what:h[1]}));
const COUNTRY=[['Scotland',/\bscot(land|tish|ch)\b/i],['Ireland',/\b(ireland|irish)\b/i],['England',/\b(england|english|british)\b/i],['United States',/\b(united states|american|u\.s\.|kentucky|tennessee|california)\b/i],['India',/\bindian?\b/i],['France',/\b(france|french)\b/i],['Italy',/\b(italy|italian)\b/i],['Spain',/\b(spain|spanish)\b/i],['Portugal',/\b(portugal|portuguese)\b/i],['Germany',/\b(germany|german)\b/i],['Austria',/\b(austria|austrian)\b/i],['Belgium',/\b(belgium|belgian)\b/i],['Netherlands',/\b(netherlands|dutch)\b/i],['Denmark',/\b(denmark|danish)\b/i],['Sweden',/\b(sweden|swedish)\b/i],['Poland',/\b(poland|polish)\b/i],['Russia',/\brussian?\b/i],['Japan',/\b(japan|japanese)\b/i],['Mexico',/\b(mexico|mexican)\b/i],['Australia',/\baustralian?\b/i],['New Zealand',/\bnew zealand\b/i],['South Africa',/\bsouth african?\b/i],['Chile',/\b(chile|chilean)\b/i],['Argentina',/\b(argentina|argentine|argentinian)\b/i],['Canada',/\b(canada|canadian)\b/i],['Jamaica',/\bjamaican?\b/i],['Cuba',/\bcuban?\b/i],['Sri Lanka',/\bsri lankan?\b/i],['Thailand',/\b(thailand|thai)\b/i],['Greece',/\b(greece|greek)\b/i],['Hungary',/\b(hungary|hungarian)\b/i],['Georgia',/\bgeorgian?\b/i],['China',/\b(china|chinese)\b/i]];
/* words that can make up a heading */
const HEAD=new Set('the our a and of by in with to from on or for at de la glass bottle bottles pint draught draft selection selections list menu house premium deluxe luxury reserve super imported international domestic indian local world new old signature classic classics craft crafted special specials specialty bar beverage beverages drinks alcoholic non cellar collection corner favourites favorites variety assorted hot cold iced fresh freshly served pour measure ml large small peg single double red white rose rosé sparkling sweet dessert fortified wine wines champagne champagnes prosecco port sherry malt malts blended scotch whisky whiskey whiskies whiskeys bourbon american irish japanese canadian tennessee gin gins vodka vodkas rum rums tequila tequilas mezcal cognac cognacs brandy brandies armagnac liqueur liqueurs aperitif aperitifs digestif digestifs vermouth bitters spirit spirits beer beers lager ale ales cider ciders sake cocktail cocktails mocktail mocktails shooters shots martinis spritz tea teas coffee coffees infusions herbal water waters mineral soft aerated juice juices shakes milkshakes smoothies mixers energy soda sodas zero proof'.split(' '));
const FOOD=/\b(starters?|appeti[sz]ers?|soups?|salads?|mains?|main course|entrees?|desserts?|breads?|rice|biryani|kebabs?|tandoor|curr(?:y|ies)|pizzas?|pastas?|burgers?|sandwich(?:es)?|small plates|bar bites|bites|snacks|nibbles|sides|grills?|breakfast|platters?|vegetarian|seafood|sushi|dim sum|food)\b/i;
const HK=[['mocktail',/mocktail|non.?alcoholic|zero proof|virgin/],['cocktail',/cocktail|martinis|spritz|shooters|shots/],['wine:sparkling',/champagne|sparkling wine|prosecco|^ ?sparkling ?$/],['wine:red',/\bred\b.*wines?|^ ?reds? ?$/],['wine:white',/\bwhite\b.*wines?|^ ?whites? ?$/],['wine:rose',/\brose\b/],['wine:sweet',/dessert wine|sweet wine/],['wine:fortified',/\bport\b|sherry|fortified/],['wine',/wine/],['indmalt',/indian single malt/],['maltscotch',/single malt|malts/],['japwhisky',/japanese whisk/],['irish',/irish/],['bourbon',/bourbon|american whisk/],['tennessee',/tennessee/],['scotch',/scotch/],['indwhisky',/indian whisk|domestic whisk/],['canadian',/canadian/],['whisky',/whisk/],['gin',/\bgins?\b/],['vodka',/vodka/],['rum',/\brums?\b/],['tequila',/tequila/],['mezcal',/mezcal/],['cognac',/cognac/],['armagnac',/armagnac/],['brandy',/brand(y|ies)/],['vermouth',/vermouth/],['bitter',/aperitif/],['liqueur',/liqueur|digestif/],['cider',/^ ?ciders? ?$/],['beer',/beer|lager|\bales?\b|draught|draft/],['sake',/\bsake\b/],['coffee',/coffee/],['tea',/\bteas?\b|infusion/],['sparkwater',/sparkling water/],['still',/water/],['softdrink',/soft|aerated|juice|shake|smoothie|mixer|energy|soda/],['spirit',/spirits?/]];
const headKind=t=>{const n=norm(t);for(const [k,r] of HK)if(r.test(n.trim()))return k;return null};
const PRICE=/(?:₹|\brs\.?|\binr|\busd|\$|€|£|\baed)?\s*\b\d{1,3}(?:,\d{2,3})+(?:\.\d{1,2})?(?:\s*\/-)?|(?:₹|\brs\.?|\binr|\busd|\$|€|£|\baed)\s*\d+(?:[.,]\d{1,2})?(?:\s*\/-)?|\b\d{3,6}(?:\.\d{2})?(?:\s*\/-)?|\b\d+\.\d{2}\b/gi;
const onlyPrice=t=>/\d/.test(t)&&!t.replace(PRICE,'').replace(/\b(\d+\s*(ml|cl|l)|glass|bottle|btl|gls|peg|pint)\b|[\d\s\/|.,:;₹$€£()\-–—]+/gi,'').trim();
const nice=t=>{const L=t.replace(/[^\p{L}]/gu,'');return L.length>3&&L===L.toUpperCase()?t.toLowerCase().replace(/(^|[\s\-\/(&.])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/\b(Ipa|Vsop|Vs|Xo|Nv|Aoc|Docg|Doc|Vdp|Lbv)\b/g,m=>m.toUpperCase()).replace(/\b(De|Du|Des|La|Le|Di|Del|And|Of|The|On)\b(?!^)/g,(m,a,i)=>i?m.toLowerCase():m):t};
/* takes the price, size and list number off a line, and keeps a wine's year */
function clean(t,wine){let s=' '+t.replace(/[•●▪■*~_|]+/g,' ').replace(/\.{3,}|…|-{3,}|–{2,}/g,'  ').replace(/\s*[+(]?\s*(plus |excl\w*\.? |incl\w*\.? )?(all )?(taxes|tax|gst)\)?\s*$/i,'')+' ',priced=false,vint=null;
 const y=s.match(/\b(19[6-9]\d|20[0-3]\d)\b/);if(y&&+y[1]<=new Date().getFullYear()){const after=s.slice(y.index+4);if(wine||/\d{3}/.test(after)){vint=+y[1];s=s.replace(y[0],' ')}}
 s=s.replace(/^\s*(?:no\.?\s*)?\d{1,3}[.)]\s+/i,' ');
 let bin='';s=s.replace(/\b(bin|cuv[eé]e|lot|batch|route|monkey|bira|vat)\s*(no\.?\s*)?\d{2,4}\b/i,m=>{bin=m;return'\u0003'});
 s=s.replace(/\b1800\b(?=\s*(tequila|silver|blanco|reposado|anejo|añejo|coconut))/i,'\u0001').replace(/\b100(?=\s*pipers)/i,'\u0002');
 s=s.replace(/\(?\b\d{2,4}\s*(ml|cl)\b\)?/gi,' ').replace(/\(?\b\d(?:\.\d+)?\s*(l|ltr|litre)\b\)?/gi,' ');const b=s;s=s.replace(PRICE,' ');priced=s!==b||/\d{2,}\s*(\/|\s)\s*\d{2,}\s*$/.test(b);s=s.replace(/\u0001/g,'1800').replace(/\u0002/g,'100').replace(/\u0003/g,()=>bin);
 s=s.replace(/\(?\b\d{2,4}\s*(ml|cl)\b\)?/gi,' ').replace(/\(?\b\d(?:\.\d+)?\s*(l|ltr|litre)\b\)?/gi,' ').replace(/(₹|\binr\b|\brs\.?(?=\s|$)|\$|€|£)/gi,' ').replace(/\s\/-?(?=\s)/g,' ').replace(/\(\s*\)/g,' ').replace(/\b\d{1,2}(\.\d)?\s*%(\s*(abv|vol))?/gi,' ');
 return{t:s.replace(/\s+/g,' ').replace(/ ,/g,',').replace(/^[\s,.;:\-–—\/]+|[\s,;:\-–—\/]+$/g,'').trim(),priced,vint}}
/* what do we already know about this drink, without the internet? */
function know(name,desc,hint){const full=norm(name+' '+(desc||'')),nm=norm(name),f={},has=(l,t)=>find(l,t||nm);let ty=null,wk=null;
 if(/^wine/.test(hint||'')){wk=hint.split(':')[1]||null}
 const br=wk||hint==='wine'?[]:has(B),ck=has(C),sp=hint&&TY[hint];
 const ckOk=ck[0]&&(!br[0]||ck[0].len>=br[0].len)&&(['cocktail','mocktail'].includes(hint)||!hint&&(ck[0].len>=nm.trim().length*.45)||hint==='spirit'&&ck[0].len>=nm.trim().length*.8);
 if(ckOk){const c=ck[0].it,no=c.base==='no alcohol'||hint==='mocktail';Object.assign(f,{base:no?'no alcohol':c.base,ing:c.ing,how:c.how,glass:c.glass});return{kind:no?'mocktail':'cocktail',type:no?'mocktail':'cocktail',f,known:1}}
 if(hint==='cocktail'||hint==='mocktail'){if(desc){const ing=desc.split(/,|\||\+|•| and /).map(x=>x.trim()).filter(x=>x.length>2&&x.length<40);if(ing.length>1){f.ing=ing.slice(0,8).map(x=>x[0].toUpperCase()+x.slice(1));f.own=1}}return{kind:hint,type:hint,f}}
 const isW=/^wine/.test(hint||'');
 if(!isW&&br[0]){const b=br[0].it,t=TY[b.type];ty=b.type;if(t.kind==='spirit'||!sp||sp.kind===t.kind||sp.id==='spirit'){f.country=b.country;f.place=b.place;f.brand=br[0].name;const w=has(tl.map(x=>({names:x.names,t:x.t})),nm);const gen=['beer','whisky'];if(gen.includes(ty)&&w[0]&&w[0].it.t.kind===t.kind)ty=w[0].it.t.id;return{kind:TY[ty].kind,type:ty,f,known:1}}}
 const g=has(WINE.grapes,full),r=has(WINE.regions,full),p=has(WINE.producers,full),wine=isW||(!sp||sp.kind==='wine')&&(g[0]||p[0]||r[0])&&!/\b(cask|barrel|finish|whisky|whiskey|gin|vodka|brandy|beer)\b/.test(full);
 if(wine){const L=readLabel([{t:name+(desc?'\n'+desc:''),h:20}]);let c=wk||L.type;if(!wk&&/ (rose|rosato) /.test(full))c='rose';
  const okG=!L.g||!wk||wk==='sparkling'||wk==='fortified'||wk==='sweet'||(wk==='rose'&&g[0])||g[0]||L.g.color===wk;
  Object.assign(f,{grapes:okG?L.grapes:[],region:L.region||'',country:L.country||'',producer:L.producer||'',color:c||'',usual:(L.guessed||[]).filter(x=>okG||x!=='grape')});
  if(/\//.test(f.country))f.country='';if(f.usual.includes('grape')&&(f.usual.includes('region')||c==='sparkling'&&!/champ|prosecco|cava|cr[eé]mant|franciacorta|asti/i.test(f.region)))f.grapes=[];
  if(!f.country){const ct=COUNTRY.find(x=>x[1].test(name+' '+(desc||'')));if(ct)f.country=ct[0]}
  return{kind:'wine',type:'wine',f,known:!!(g[0]||r[0]||p[0])}}
 const h=has(hs);if(h[0]&&(!sp||['tea','coffee'].includes(sp.kind))){const kind=/Tea|Assam|Darj|Nilg|Earl|English|Oolong|Chai|Matcha|Chamo/.test(h[0].it.names[0])?'tea':'coffee';f.what=h[0].it.what;return{kind,type:kind==='tea'&&/Chamo/.test(h[0].it.names[0])?'tisane':kind,f,known:1}}
 const w=has(tl.map(x=>({names:x.names,t:x.t})),nm).filter(x=>!sp||x.it.t.kind===sp.kind);if(w[0]){ty=w[0].it.t.id;if(sp&&['whisky','beer','liqueur','softdrink','tea','coffee'].includes(ty))ty=sp.id}else if(sp)ty=sp.id;
 if(ty)return{kind:TY[ty].kind,type:ty,f};
 if(/ (wine|vin|vino) /.test(nm)){const m=nm.match(/ (red|white|rose|sparkling) /);return{kind:'wine',type:'wine',f:{grapes:[],region:'',country:'',producer:'',color:m?m[1]:'',usual:[]}}}
 if(hint==='spirit')return{kind:'spirit',type:'',f};return{kind:'',type:'',f}}
/* pages: [[{t,h,x,y,w}]] from the phone's text reader, or plain lines */
function readMenu(pages){const out=[],skipped=[],seen=new Set;let food=0;
 pages.forEach((L,pg)=>{L=L.map((l,i)=>typeof l==='string'?{t:l,h:20,x:0,y:i*30,w:900}:{...l}).filter(l=>l.t&&l.t.trim());
  if(!L.length)return;const hs2=L.map(l=>l.h||20).sort((a,b)=>a-b),mid=hs2[hs2.length>>1]||20;
  // a price that stands alone belongs to the text on the same row
  const row=(a,b)=>Math.abs((a.y+(a.h||20)/2)-(b.y+(b.h||20)/2))<Math.max(a.h||20,b.h||20)*.7;
  L.forEach(l=>{l.op=onlyPrice(l.t)});L.filter(l=>l.op).forEach(p=>{const m=L.filter(l=>!l.op&&l.x<p.x&&row(l,p)).sort((a,b)=>b.x-a.x)[0];if(m)m.pr=1});
  L=L.filter(l=>!l.op);
  L.forEach(l=>{const c=clean(l.t),w=norm(c.t).trim().split(' ').map(x=>x.replace(/[.,']/g,'')).filter(Boolean);l.c=c;
   const foodH=FOOD.test(c.t)&&w.length<=5&&!c.priced&&!l.pr&&!/wine|sherry|cocktail/i.test(c.t)&&(l.h>=mid*1.12||l.t===l.t.toUpperCase()||/:$/.test(l.t.trim()));
   const drinkH=w.length&&w.length<=9&&!c.priced&&!l.pr&&w.every(x=>HEAD.has(x)||/^\d+$/.test(x))&&headKind(c.t);
   l.hd=foodH?'food':drinkH||null});
  const H2=L.filter(l=>l.hd),over=(a,b)=>Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>0;
  let last=null;
  L.forEach(l=>{if(l.hd){last=null;return}
   const up=H2.filter(h=>h.y<l.y+4),h=up.filter(q=>over(q,l)).sort((a,b)=>b.y-a.y)[0]||up.sort((a,b)=>b.y-a.y)[0],k=h?h.hd:(out.pageKind||null);
   if(k==='food'){food++;last=null;return}
   const wine=/^wine/.test(k||''),c=clean(l.t,wine),s=c.t,words=s.split(' ').length;if((s.match(/\p{L}/gu)||[]).length<3){return}
   if(!c.priced&&/\b(taxes?|gst|vat|service charge|prices?|rupees|allerg|please|kindly|legal drinking|years of age|www\.|@|\.com|tel|phone|applicable|discretion|open from|happy hours?)\b/i.test(s)){last=null;return}
   const priced=c.priced||l.pr,low=/^\p{Ll}/u.test(s),near=last&&last.pg===pg&&l.y-last.ly<Math.max(last.h,l.h||20)*3.2&&Math.abs(l.x-last.x)<Math.max(260,last.w);
   const kn=know(s,'',k),desc=near&&!priced&&!(kn.known&&kn.kind!=='wine'&&words<=5)&&(low||words>=8||/\.$/.test(s)||(/,|\|| \+ /.test(s)&&(['cocktail','mocktail'].includes(k)||(l.h||20)<last.h*.95||wine))||((l.h||20)<last.h*.82));
   if(desc){last.d=(last.d?last.d+' ':'')+s;last.ly=l.y;return}
   if(words>14||s.length>110){skipped.push(s);return}
   if(!k&&!kn.kind&&!priced){skipped.push(s);return}
   const seg=s.split(','),isP=x=>find(WINE.regions,norm(x))[0]||COUNTRY.some(c=>c[0].toLowerCase()===x.trim().toLowerCase());let nm=s,ex='';if((wine||kn.kind==='wine')&&seg.length>1&&seg.slice(1).every(isP)){nm=seg[0];ex=seg.slice(1).join(',').trim()}
   last={n:nice(nm),d:ex&&nice(ex),hint:k||'',v:c.vint,priced,h:l.h||20,x:l.x||0,w:l.w||300,ly:l.y,pg};out.push(last)});
  if(H2.length){const z=H2[H2.length-1].hd;out.pageKind=z==='food'?null:z}});
 const items=[];out.forEach(o=>{const key=norm(o.n).trim()+(o.v||'');if(seen.has(key))return;seen.add(key);const k=know(o.n,o.d,o.hint);
  if(!k.kind&&!o.priced)return skipped.push(o.n);
  items.push({n:o.n.slice(0,80),d:o.d.slice(0,220),v:o.v||0,k:k.kind,t:k.type,f:k.f,hint:o.hint})});
 return{items,skipped,food}}
window.DRINK={types:TY,list:T,brands:B,cocktails:C,COUNTRY,know,readMenu,clean,nice,headKind};
})();
