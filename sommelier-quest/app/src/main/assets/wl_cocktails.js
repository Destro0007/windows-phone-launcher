/* Classic cocktails for the World Drinks Library and Bar Legend.
   name | family | base | glass | ice | method | ingredients (item:ml or item:text ; ...) | garnish | note
   Measures are common modern specs in millilitres. Notes are short and written for this app. */
(function(){
const T=`Old Fashioned|Old Fashioned|whisky|Rocks|Large cube|Stir|Bourbon or rye:60;Sugar syrup:7.5;Angostura bitters:2 dashes|Orange peel|One of the oldest mixed drinks: spirit, sugar, bitters and water. Stir it slowly so the ice softens the whiskey without drowning it.
Manhattan|Martini|whisky|Coupe|None|Stir|Rye whiskey:50;Sweet vermouth:20;Angostura bitters:1 dash|Cocktail cherry|A New York classic from the late 1800s. Rye gives it spice, sweet vermouth gives it body.
Rob Roy|Martini|whisky|Coupe|None|Stir|Blended Scotch:50;Sweet vermouth:25;Angostura bitters:1 dash|Cocktail cherry|A Manhattan made with Scotch, named after a Broadway show of the 1890s.
Whiskey Sour|Sour|whisky|Rocks|Cubes|Shake|Bourbon:45;Lemon juice:25;Sugar syrup:20;Egg white:optional|Orange slice and cherry|The model sour: strong, sour and sweet in balance. With egg white, shake once without ice first for a silky foam.
Mint Julep|Julep|whisky|Julep cup|Crushed|Build|Bourbon:60;Sugar syrup:10;Mint leaves:8 to 10|Big mint sprig|The drink of the Kentucky Derby. Press the mint gently, pack the cup with crushed ice until it frosts.
Sazerac|Old Fashioned|whisky|Rocks|None|Stir|Rye whiskey:50;Sugar syrup:7.5;Peychaud's bitters:3 dashes;Absinthe:rinse|Lemon peel, discarded|New Orleans' own drink. The chilled glass is rinsed with absinthe, then the stirred rye goes in with no ice.
Vieux Carré|Martini|whisky|Rocks|Large cube|Stir|Rye whiskey:30;Cognac:30;Sweet vermouth:30;Bénédictine:5;Peychaud's bitters:1 dash;Angostura bitters:1 dash|Lemon peel|Named after the French Quarter of New Orleans. Rich, spicy and deep.
Boulevardier|Negroni|whisky|Rocks|Large cube|Stir|Bourbon:45;Campari:30;Sweet vermouth:30|Orange peel|A Negroni that swaps gin for whiskey. Warmer and rounder.
Old Pal|Negroni|whisky|Coupe|None|Stir|Rye whiskey:30;Dry vermouth:30;Campari:30|Lemon peel|A drier cousin of the Boulevardier, with dry vermouth.
Penicillin|Sour|whisky|Rocks|Large cube|Shake|Blended Scotch:50;Lemon juice:22.5;Honey-ginger syrup:22.5;Islay Scotch:7.5 float|Candied ginger|A modern classic from New York in the 2000s. Smoky Islay whisky is floated on top at the end.
Gold Rush|Sour|whisky|Rocks|Large cube|Shake|Bourbon:60;Lemon juice:22.5;Honey syrup:22.5|Lemon peel|A whiskey sour made with honey instead of sugar. Simple and much loved.
Paper Plane|Sour|whisky|Coupe|None|Shake|Bourbon:22.5;Aperol:22.5;Amaro Nonino:22.5;Lemon juice:22.5|None|A modern equal-parts drink: bitter, sour and fruity at once.
Brooklyn|Martini|whisky|Coupe|None|Stir|Rye whiskey:60;Dry vermouth:30;Maraschino liqueur:7.5;Amer Picon or amaro:7.5|Cherry|A drier, more bitter sister of the Manhattan.
Blood and Sand|Sour|whisky|Coupe|None|Shake|Blended Scotch:22.5;Cherry liqueur:22.5;Sweet vermouth:22.5;Orange juice:22.5|Orange peel|One of the few classics with Scotch and orange juice, named after a 1920s film.
Rusty Nail|Duo|whisky|Rocks|Large cube|Build|Blended Scotch:45;Drambuie:25|Lemon peel|Scotch with a honey and herb whisky liqueur. A strong after-dinner sipper.
Godfather|Duo|whisky|Rocks|Large cube|Build|Scotch:45;Amaretto:22.5|None|Whisky softened with almond liqueur.
Bobby Burns|Martini|whisky|Coupe|None|Stir|Blended Scotch:45;Sweet vermouth:30;Bénédictine:7.5|Lemon peel|A Rob Roy with a touch of herbal Bénédictine, named after the Scottish poet.
Ward Eight|Sour|whisky|Coupe|None|Shake|Rye whiskey:60;Lemon juice:20;Orange juice:20;Grenadine:10|Cherry|A Boston classic from the 1890s, pink from grenadine.
Whiskey Smash|Julep|whisky|Rocks|Crushed|Muddle|Bourbon:60;Lemon:half, in pieces;Sugar syrup:20;Mint leaves:6 leaves|Mint sprig|Lemon and mint pressed, shaken with whiskey and served over crushed ice.
Irish Coffee|Hot|whisky|Irish coffee glass|None|Build|Irish whiskey:40;Hot coffee:90;Brown sugar syrup:15;Lightly whipped cream:30 float|Grated nutmeg (optional)|Created at Foynes airport in Ireland for cold travellers. The cream floats on top and is never stirred in.
Hot Toddy|Hot|whisky|Heatproof glass|None|Build|Whisky:45;Honey:15;Lemon juice:10;Hot water:100|Lemon wheel with cloves|A warming old cure for a cold night.
Horse's Neck|Highball|brandy|Highball|Cubes|Build|Brandy or bourbon:45;Ginger ale:120;Angostura bitters:2 dashes|Long spiral of lemon peel|Named for the long lemon peel that hangs over the rim like a horse's neck.
Toronto|Old Fashioned|whisky|Coupe|None|Stir|Canadian whisky:60;Fernet-Branca:7.5;Sugar syrup:7.5;Angostura bitters:2 dashes|Orange peel|A whisky old fashioned with a bitter, minty edge from Fernet.
Martini|Martini|gin|Martini glass|None|Stir|Gin:60;Dry vermouth:10|Lemon peel or olive|The king of cocktails. Stir until very cold. More vermouth makes it wetter, less makes it drier.
Dirty Martini|Martini|gin|Martini glass|None|Stir|Gin or vodka:60;Dry vermouth:10;Olive brine:10|Olives|A Martini with a splash of olive brine for a salty edge.
Gibson|Martini|gin|Martini glass|None|Stir|Gin:60;Dry vermouth:10|Cocktail onion|A Martini garnished with a small pickled onion.
Vesper|Martini|gin|Martini glass|None|Shake|Gin:45;Vodka:15;Lillet Blanc:7.5|Lemon peel|Made famous by a spy novel of 1953. Gin, vodka and an aromatised wine.
Martinez|Martini|gin|Coupe|None|Stir|Old Tom gin:45;Sweet vermouth:45;Maraschino liqueur:5;Orange bitters:2 dashes|Lemon peel|An older, sweeter ancestor of the Martini.
Tuxedo|Martini|gin|Coupe|None|Stir|Gin:45;Dry vermouth:45;Maraschino liqueur:2.5;Absinthe:2.5;Orange bitters:2 dashes|Cherry and lemon peel|A Martini with a trace of absinthe and cherry liqueur.
Hanky Panky|Martini|gin|Coupe|None|Stir|Gin:45;Sweet vermouth:45;Fernet-Branca:7.5|Orange peel|Created by Ada Coleman, head bartender at the Savoy in London in the early 1900s.
Negroni|Negroni|gin|Rocks|Large cube|Stir|Gin:30;Campari:30;Sweet vermouth:30|Orange slice or peel|Equal parts and easy to remember. Credited to Florence around 1919, when a guest asked for a stronger Americano.
Americano|Negroni|liqueur|Highball|Cubes|Build|Campari:30;Sweet vermouth:30;Soda water:top|Orange slice|Bitter, sweet and long. The Negroni's lighter parent.
Negroni Sbagliato|Negroni|wine|Rocks|Cubes|Build|Campari:30;Sweet vermouth:30;Prosecco:30|Orange slice|"Sbagliato" means mistaken: sparkling wine where the gin should be.
Gin and Tonic|Highball|gin|Highball or balloon|Cubes|Build|Gin:50;Tonic water:150|Lime or a botanical twist|Born in the British colonies, where tonic carried bitter quinine. Use lots of ice so it stays cold and lively.
Tom Collins|Collins|gin|Collins|Cubes|Build|Gin:45;Lemon juice:30;Sugar syrup:15;Soda water:60|Lemon slice and cherry|A long, fizzy gin sour. Shake the first three, then top with soda.
Gin Fizz|Collins|gin|Highball|None|Shake|Gin:45;Lemon juice:30;Sugar syrup:15;Soda water:top|Lemon slice|Like a Collins, but shaken hard and served with no ice so it foams.
Ramos Gin Fizz|Collins|gin|Collins|None|Shake|Gin:45;Lemon juice:15;Lime juice:15;Sugar syrup:30;Cream:30;Egg white:1 white;Orange flower water:3 dashes;Soda water:top|None|A New Orleans legend that needs a very long, hard shake. The foam should rise above the glass.
Gin Rickey|Highball|gin|Highball|Cubes|Build|Gin:50;Lime juice:15;Soda water:top|Lime wedge|Gin, lime and soda with no sugar. Dry and very refreshing.
Gimlet|Sour|gin|Coupe|None|Shake|Gin:60;Lime cordial or lime and sugar:15|Lime wheel|A sailor's drink: gin with lime to keep scurvy away.
Southside|Sour|gin|Coupe|None|Shake|Gin:60;Lime juice:25;Sugar syrup:20;Mint leaves:6 leaves|Mint leaf|A minty gin sour, sometimes called the gin Mojito.
Bee's Knees|Sour|gin|Coupe|None|Shake|Gin:50;Lemon juice:22.5;Honey syrup:22.5|Lemon peel|A Prohibition-era sour sweetened with honey.
White Lady|Sour|gin|Coupe|None|Shake|Gin:40;Triple sec:30;Lemon juice:20|None|A gin sidecar, clean and sharp.
Clover Club|Sour|gin|Coupe|None|Shake|Gin:45;Raspberry syrup:15;Lemon juice:15;Egg white:few drops|Raspberries|A pink, foamy pre-Prohibition drink from a Philadelphia gentlemen's club.
Pink Lady|Sour|gin|Coupe|None|Shake|Gin:45;Applejack:15;Lemon juice:20;Grenadine:10;Egg white:1 white|Cherry|A rosy sour with a little apple brandy.
Aviation|Sour|gin|Coupe|None|Shake|Gin:45;Maraschino liqueur:15;Crème de violette:5;Lemon juice:15|Cherry|Pale sky blue from violet liqueur, created in New York before 1920.
Last Word|Sour|gin|Coupe|None|Shake|Gin:22.5;Green Chartreuse:22.5;Maraschino liqueur:22.5;Lime juice:22.5|None|An equal-parts drink from Detroit that came back to fame in the 2000s.
Corpse Reviver No. 2|Sour|gin|Coupe|None|Shake|Gin:22.5;Triple sec:22.5;Lillet Blanc:22.5;Lemon juice:22.5;Absinthe:rinse|Orange peel|An old "morning after" drink. Equal parts, with a whisper of absinthe.
Bramble|Sour|gin|Rocks|Crushed|Build|Gin:40;Lemon juice:15;Sugar syrup:10;Crème de mûre:15 drizzle|Blackberries and lemon slice|Created in London in the 1980s. Blackberry liqueur bleeds through the crushed ice.
French 75|Sparkling|gin|Flute|None|Shake|Gin:30;Lemon juice:15;Sugar syrup:15;Champagne:60 top|Lemon peel|Named after a French field gun of the First World War, because it hits hard.
Singapore Sling|Tiki|gin|Hurricane|Cubes|Shake|Gin:30;Cherry liqueur:15;Triple sec:7.5;Bénédictine:7.5;Pineapple juice:120;Lime juice:15;Grenadine:10;Angostura bitters:1 dash|Pineapple and cherry|A long, fruity drink linked to the Raffles Hotel in Singapore.
Bronx|Martini|gin|Coupe|None|Shake|Gin:30;Sweet vermouth:15;Dry vermouth:15;Orange juice:15|Orange peel|A Perfect Martini with orange juice, from New York's early 1900s.
Monkey Gland|Sour|gin|Coupe|None|Shake|Gin:50;Orange juice:30;Grenadine:2 dashes;Absinthe:2 dashes|Orange peel|A 1920s Paris drink, fruity with a hint of anise.
Casino|Sour|gin|Coupe|None|Shake|Old Tom gin:40;Maraschino liqueur:10;Orange bitters:10;Lemon juice:10|Lemon peel and cherry|A small, sharp classic from the early 1900s.
Breakfast Martini|Sour|gin|Martini glass|None|Shake|Gin:50;Triple sec:15;Lemon juice:15;Orange marmalade:1 bar spoon|Orange peel|A modern London classic made with marmalade.
Gin Basil Smash|Julep|gin|Rocks|Cubes|Muddle|Gin:60;Lemon juice:30;Sugar syrup:20;Basil leaves:a handful|Basil sprig|A bright green drink from Hamburg in 2008.
Tipperary|Martini|whisky|Coupe|None|Stir|Irish whiskey:45;Sweet vermouth:30;Green Chartreuse:15;Angostura bitters:2 dashes|Orange peel|Irish whiskey with herbal Chartreuse.
Daiquiri|Sour|rum|Coupe|None|Shake|White rum:60;Lime juice:20;Sugar syrup:15|Lime wheel|Cuba's simplest great drink: rum, lime and sugar. The test of any bartender.
Hemingway Daiquiri|Sour|rum|Coupe|None|Shake|White rum:60;Grapefruit juice:15;Maraschino liqueur:15;Lime juice:20|Lime wheel|Made dry, with grapefruit and cherry liqueur, for the writer who disliked sugar.
Mojito|Julep|rum|Highball|Crushed|Muddle|White rum:45;Lime juice:20;Sugar:2 bar spoons;Mint leaves:6 leaves;Soda water:top|Mint sprig|Cuba's famous long drink. Press the mint gently: torn leaves turn bitter.
Cuba Libre|Highball|rum|Highball|Cubes|Build|White rum:50;Cola:120;Lime juice:10|Lime wedge|Rum and cola with lime, linked to Cuba around 1900.
Mai Tai|Tiki|rum|Rocks|Crushed|Shake|Aged rum:40;Orange curaçao:15;Orgeat:15;Lime juice:30;Sugar syrup:7.5|Mint sprig and lime shell|A 1940s tiki drink from California. Rich rum with almond and lime.
Piña Colada|Tiki|rum|Hurricane|Crushed|Blend|White rum:50;Coconut cream:30;Pineapple juice:50|Pineapple wedge and cherry|The national drink of Puerto Rico, blended smooth with coconut and pineapple.
Zombie|Tiki|rum|Tiki mug|Crushed|Shake|Gold rum:30;Dark rum:30;Overproof rum:15;Lime juice:20;Grapefruit and cinnamon syrup:15;Falernum:15;Grenadine:5;Angostura bitters:1 dash;Absinthe:6 drops|Mint sprig|A very strong tiki drink with many rums. Old bars served only two per guest.
Jungle Bird|Tiki|rum|Rocks|Cubes|Shake|Dark rum:45;Campari:22.5;Pineapple juice:45;Lime juice:15;Sugar syrup:15|Pineapple wedge|Born in Kuala Lumpur in the 1970s. Bitter Campari meets tropical pineapple.
Painkiller|Tiki|rum|Tiki mug|Crushed|Shake|Dark rum:60;Pineapple juice:120;Orange juice:30;Coconut cream:30|Grated nutmeg|A soft, creamy beach drink from the British Virgin Islands.
Hurricane|Tiki|rum|Hurricane|Cubes|Shake|Dark rum:45;White rum:45;Passion fruit syrup:30;Lime juice:15;Orange juice:30;Grenadine:7.5|Orange slice and cherry|A New Orleans party drink, named after its curvy glass.
Planter's Punch|Punch|rum|Highball|Cubes|Shake|Dark rum:45;Lime juice:30;Sugar syrup:15;Grenadine:5;Angostura bitters:2 dashes;Soda water:splash|Orange slice|A Jamaican punch built on a simple rhyme: one of sour, two of sweet, three of strong, four of weak.
Dark 'n' Stormy|Highball|rum|Highball|Cubes|Build|Dark rum:60;Ginger beer:100;Lime juice:10|Lime wedge|A Bermuda highball. The dark rum is floated on top like a storm cloud.
El Presidente|Martini|rum|Coupe|None|Stir|White rum:45;Blanc vermouth:22.5;Orange curaçao:7.5;Grenadine:1 bar spoon|Orange peel|An elegant stirred rum drink from 1920s Havana.
Mary Pickford|Sour|rum|Coupe|None|Shake|White rum:60;Pineapple juice:60;Maraschino liqueur:7.5;Grenadine:5|Cherry|Named after a silent film star who visited Havana.
Air Mail|Sparkling|rum|Flute|None|Shake|Gold rum:30;Lime juice:15;Honey syrup:15;Champagne:60 top|Lime peel|A rum French 75 with honey, from the 1940s.
Old Cuban|Sparkling|rum|Coupe|None|Shake|Aged rum:45;Lime juice:22.5;Sugar syrup:30;Mint leaves:6 leaves;Angostura bitters:2 dashes;Champagne:60 top|Mint leaf|A modern classic from New York: a Mojito dressed up with Champagne.
Queen's Park Swizzle|Swizzle|rum|Highball|Crushed|Swizzle|Demerara rum:60;Lime juice:22.5;Sugar syrup:15;Mint leaves:8 leaves;Angostura bitters:6 dashes on top|Mint sprig|From a hotel in Trinidad. The bitters sit on top in a red layer.
Ti' Punch|Old Fashioned|rum|Rocks|Cubes|Build|Rhum agricole:50;Cane syrup:5;Lime:a small disc with peel|None|The everyday drink of Martinique. Each guest makes it to taste.
Caipirinha|Old Fashioned|other|Rocks|Crushed|Muddle|Cachaça:60;Lime:half, in wedges;Sugar:2 bar spoons|None|Brazil's national cocktail. Muddle the lime with sugar to release the oils from the peel.
Batida|Sour|other|Rocks|Crushed|Blend|Cachaça:50;Fruit purée or coconut milk:50;Sugar syrup:15|Fruit slice|A creamy Brazilian drink of cachaça and fruit.
Pisco Sour|Sour|other|Coupe|None|Shake|Pisco:60;Lime juice:30;Sugar syrup:20;Egg white:1 white;Angostura bitters:3 drops on top|Bitters on the foam|Peru and Chile both claim pisco. The bitters on the white foam are part of the look.
Chilcano|Highball|other|Highball|Cubes|Build|Pisco:50;Lime juice:15;Ginger ale:120;Angostura bitters:2 dashes|Lime wedge|Peru's easy pisco highball.
Canchánchara|Sour|rum|Clay cup|Cubes|Build|Aguardiente or rum:60;Lime juice:15;Honey:15;Water:30|None|An old Cuban drink of cane spirit, honey and lime, often served in a clay cup.
Margarita|Sour|agave|Coupe or rocks|None or cubes|Shake|Tequila:50;Triple sec:20;Lime juice:15|Salt rim and lime wedge|Mexico's most famous cocktail. Salt only half the rim so the guest can choose.
Tommy's Margarita|Sour|agave|Rocks|Cubes|Shake|Tequila:60;Lime juice:30;Agave syrup:15|Lime wheel|Created in San Francisco. Agave syrup in place of orange liqueur lets the tequila speak.
Paloma|Highball|agave|Highball|Cubes|Build|Tequila:50;Lime juice:15;Pink grapefruit soda:120;Salt:a pinch|Salt rim and grapefruit slice|Mexico's everyday favourite, often more popular there than the Margarita.
Tequila Sunrise|Highball|agave|Highball|Cubes|Build|Tequila:45;Orange juice:90;Grenadine:15|Orange slice|Grenadine sinks to the bottom and rises like a sunrise.
El Diablo|Highball|agave|Highball|Cubes|Build|Tequila:45;Crème de cassis:15;Lime juice:15;Ginger beer:top|Lime wedge|Tequila with blackcurrant and ginger, from the 1940s.
Batanga|Highball|agave|Highball|Cubes|Build|Tequila:50;Lime juice:15;Cola:top|Salt rim and lime|A Mexican rum-and-coke style drink with tequila, stirred with a knife in its home town.
Mezcal Negroni|Negroni|agave|Rocks|Large cube|Stir|Mezcal:30;Campari:30;Sweet vermouth:30|Orange peel|A Negroni with smoky mezcal.
Oaxaca Old Fashioned|Old Fashioned|agave|Rocks|Large cube|Stir|Reposado tequila:45;Mezcal:15;Agave syrup:5;Angostura bitters:2 dashes|Flamed orange peel|A modern New York classic of two agave spirits.
Naked and Famous|Sour|agave|Coupe|None|Shake|Mezcal:22.5;Yellow Chartreuse:22.5;Aperol:22.5;Lime juice:22.5|None|A smoky equal-parts drink in the style of the Last Word.
Sidecar|Sour|brandy|Coupe|None|Shake|Cognac:50;Triple sec:20;Lemon juice:20|Sugar rim (optional)|A Paris or London drink from the end of the First World War. Cognac, orange and lemon.
Between the Sheets|Sour|brandy|Coupe|None|Shake|Cognac:30;White rum:30;Triple sec:30;Lemon juice:20|None|A Sidecar with rum added.
Brandy Alexander|Cream|brandy|Coupe|None|Shake|Cognac:30;Dark crème de cacao:30;Cream:30|Grated nutmeg|A creamy, chocolate after-dinner drink.
Alexander|Cream|gin|Coupe|None|Shake|Gin:30;White crème de cacao:30;Cream:30|Grated nutmeg|The gin original, older than the brandy version.
Stinger|Duo|brandy|Coupe|None|Stir|Cognac:50;White crème de menthe:20|Mint leaf|Brandy and mint: a classic way to end dinner.
Jack Rose|Sour|brandy|Coupe|None|Shake|Applejack or calvados:45;Lemon juice:15;Grenadine:10|Apple slice|A pink American apple brandy sour.
Brandy Crusta|Sour|brandy|Small wine glass|None|Shake|Cognac:50;Triple sec:7.5;Maraschino liqueur:7.5;Lemon juice:15;Sugar syrup:7.5;Angostura bitters:1 dash|Sugar rim and long lemon peel|An 1850s New Orleans drink and ancestor of the Sidecar.
Japanese Cocktail|Old Fashioned|brandy|Coupe|None|Stir|Cognac:60;Orgeat:15;Angostura bitters:2 dashes|Lemon peel|An 1860s drink with almond syrup, named in honour of a Japanese visit to New York.
Champs-Élysées|Sour|brandy|Coupe|None|Shake|Cognac:45;Green Chartreuse:15;Lemon juice:22.5;Sugar syrup:15;Angostura bitters:1 dash|Lemon peel|A Sidecar with herbal Chartreuse.
De La Louisiane|Martini|whisky|Coupe|None|Stir|Rye whiskey:45;Sweet vermouth:22.5;Bénédictine:22.5;Peychaud's bitters:3 dashes;Absinthe:3 dashes|Cherry|A rich New Orleans stirred drink.
Eggnog|Flip|brandy|Punch cup|None|Shake|Brandy or rum:40;Milk:60;Cream:30;Egg:1 whole;Sugar syrup:15|Grated nutmeg|A holiday drink of egg, milk and spirit, served cold or warm.
Tom and Jerry|Hot|brandy|Mug|None|Build|Rum and brandy:45;Spiced egg batter:2 spoons;Hot milk:90|Grated nutmeg|A warm, frothy winter drink from the 1800s.
Moscow Mule|Highball|vodka|Copper mug|Cubes|Build|Vodka:45;Ginger beer:120;Lime juice:10|Lime wedge|Created in 1940s America to sell vodka and ginger beer. The copper mug made it famous.
Cosmopolitan|Sour|vodka|Martini glass|None|Shake|Citrus vodka:40;Triple sec:15;Lime juice:15;Cranberry juice:30|Orange or lemon peel|The pink star of 1990s cocktail bars.
Bloody Mary|Snapper|vodka|Highball|Cubes|Roll|Vodka:45;Tomato juice:90;Lemon juice:15;Worcestershire sauce:3 dashes;Hot sauce:2 dashes;Salt and pepper:a pinch|Celery stick and lemon|The great savoury cocktail. Roll it between two tins rather than shaking it, so the tomato stays smooth.
Bloody Caesar|Snapper|vodka|Highball|Cubes|Build|Vodka:45;Clam and tomato juice:120;Worcestershire sauce:2 dashes;Hot sauce:2 dashes|Celery salt rim and lime|Canada's favourite, made with clam and tomato juice.
Red Snapper|Snapper|gin|Highball|Cubes|Roll|Gin:45;Tomato juice:90;Lemon juice:15;Worcestershire sauce:3 dashes;Hot sauce:2 dashes|Celery stick|A Bloody Mary made with gin.
Espresso Martini|Cream|vodka|Martini glass|None|Shake|Vodka:50;Coffee liqueur:15;Fresh espresso:30;Sugar syrup:5|Three coffee beans|Created in London in the 1980s. Shake hard for a thick coffee foam.
Porn Star Martini|Sour|vodka|Coupe|None|Shake|Vanilla vodka:45;Passion fruit liqueur:15;Passion fruit purée:30;Lime juice:15;Vanilla syrup:7.5;Prosecco:60 on the side|Half a passion fruit|A modern London drink, served with a small glass of sparkling wine alongside.
French Martini|Sour|vodka|Martini glass|None|Shake|Vodka:45;Raspberry liqueur:15;Pineapple juice:15|Lemon peel|A 1980s New York drink with a silky pineapple foam.
Lemon Drop|Sour|vodka|Martini glass|None|Shake|Citrus vodka:40;Triple sec:20;Lemon juice:20;Sugar syrup:10|Sugar rim|Sweet and sour like a lemon sweet.
Kamikaze|Shooter|vodka|Shot glass|None|Shake|Vodka:30;Triple sec:30;Lime juice:30|Lime wedge|A sour shot from the 1970s.
Sea Breeze|Highball|vodka|Highball|Cubes|Build|Vodka:40;Cranberry juice:120;Grapefruit juice:30|Lime wedge|Light, pink and fruity.
Cape Codder|Highball|vodka|Highball|Cubes|Build|Vodka:45;Cranberry juice:120|Lime wedge|Vodka and cranberry, named after Cape Cod.
Greyhound|Highball|vodka|Highball|Cubes|Build|Vodka:45;Grapefruit juice:120|Grapefruit slice|Vodka and grapefruit. With a salt rim it becomes a Salty Dog.
Screwdriver|Highball|vodka|Highball|Cubes|Build|Vodka:50;Orange juice:100|Orange slice|Vodka and orange: simple and famous.
Harvey Wallbanger|Highball|vodka|Highball|Cubes|Build|Vodka:45;Orange juice:90;Galliano:15 float|Orange slice|A Screwdriver with a float of golden herbal Galliano.
Black Russian|Duo|vodka|Rocks|Cubes|Build|Vodka:50;Coffee liqueur:20|None|Created in Brussels around 1950.
White Russian|Cream|vodka|Rocks|Cubes|Build|Vodka:50;Coffee liqueur:20;Cream:30 float|None|A Black Russian with a layer of cream.
Mudslide|Cream|vodka|Rocks|Cubes|Shake|Vodka:30;Coffee liqueur:30;Irish cream liqueur:30|Chocolate shavings|A rich, dessert-like drink.
Long Island Iced Tea|Highball|vodka|Highball|Cubes|Build|Vodka:15;Gin:15;White rum:15;Tequila:15;Triple sec:15;Lemon juice:25;Sugar syrup:15;Cola:splash|Lemon slice|Five spirits and no tea at all. It only looks like iced tea.
Sex on the Beach|Highball|vodka|Highball|Cubes|Build|Vodka:40;Peach schnapps:20;Orange juice:40;Cranberry juice:40|Orange slice|A sweet, fruity 1980s holiday drink.
Russian Spring Punch|Sparkling|vodka|Highball|Cubes|Shake|Vodka:25;Lemon juice:25;Crème de cassis:15;Sugar syrup:10;Champagne:top|Lemon slice and berries|A London classic of the 1980s, topped with Champagne.
Caipiroska|Old Fashioned|vodka|Rocks|Crushed|Muddle|Vodka:60;Lime:half, in wedges;Sugar:2 bar spoons|None|A Caipirinha made with vodka.
Aperol Spritz|Spritz|wine|Wine glass|Cubes|Build|Prosecco:90;Aperol:60;Soda water:30|Orange slice|The orange aperitivo of Venice: three, two, one.
Spritz Veneziano|Spritz|wine|Wine glass|Cubes|Build|Prosecco:60;Select or Campari:40;Soda water:30|Green olive and orange slice|The Venetian original, often with a green olive.
Hugo|Spritz|wine|Wine glass|Cubes|Build|Prosecco:90;Elderflower syrup:20;Soda water:30;Mint leaves:6 leaves|Mint and lime|A light spritz from the Alps of northern Italy.
Bellini|Sparkling|wine|Flute|None|Build|Prosecco:100;White peach purée:50|None|Created at Harry's Bar in Venice. Use ripe white peaches.
Rossini|Sparkling|wine|Flute|None|Build|Prosecco:100;Strawberry purée:50|Strawberry|A Bellini made with strawberries.
Mimosa|Sparkling|wine|Flute|None|Build|Champagne:75;Orange juice:75|Orange peel|Brunch in a glass.
Kir|Duo|wine|Wine glass|None|Build|Dry white wine:90;Crème de cassis:10|None|From Burgundy: white wine with blackcurrant liqueur. With Champagne it becomes a Kir Royale.
Kir Royale|Sparkling|wine|Flute|None|Build|Champagne:90;Crème de cassis:10|None|The sparkling Kir.
Champagne Cocktail|Sparkling|wine|Flute|None|Build|Champagne:90;Cognac:10;Sugar cube:1 cube;Angostura bitters:2 dashes|Orange peel|A sugar cube soaked in bitters fizzes slowly in the glass.
Death in the Afternoon|Sparkling|wine|Flute|None|Build|Absinthe:15;Champagne:120|None|Absinthe topped with Champagne until it turns cloudy.
Sherry Cobbler|Cobbler|wine|Highball|Crushed|Shake|Amontillado sherry:90;Sugar syrup:15;Orange slices:2 slices|Berries and mint|A hugely popular 1800s drink that made the straw common.
Bamboo|Martini|wine|Coupe|None|Stir|Fino sherry:45;Dry vermouth:45;Orange bitters:2 dashes|Lemon peel|A low-strength stirred drink from 1890s Yokohama.
Adonis|Martini|wine|Coupe|None|Stir|Fino sherry:45;Sweet vermouth:45;Orange bitters:2 dashes|Orange peel|A sweet-vermouth twin of the Bamboo.
Sangria|Punch|wine|Wine glass|Cubes|Build|Red wine:120;Brandy:15;Orange juice:30;Sugar syrup:10;Fruit pieces:a handful|Fruit pieces|Spain's red wine punch with fruit.
Garibaldi|Highball|liqueur|Highball|Cubes|Build|Campari:45;Fresh orange juice:120|Orange wedge|Campari and very frothy fresh orange juice.
Amaretto Sour|Sour|liqueur|Rocks|Cubes|Shake|Amaretto:45;Bourbon:15;Lemon juice:30;Sugar syrup:7.5;Egg white:1 white|Lemon peel and cherry|An almond sour. A little bourbon keeps it from being too sweet.
Grasshopper|Cream|liqueur|Coupe|None|Shake|Green crème de menthe:30;White crème de cacao:30;Cream:30|Mint leaf|Mint chocolate in a glass, from New Orleans.
Golden Cadillac|Cream|liqueur|Coupe|None|Shake|Galliano:30;White crème de cacao:30;Cream:30|None|A creamy, golden dessert drink.
B-52|Shooter|liqueur|Shot glass|None|Layer|Coffee liqueur:10;Irish cream liqueur:10;Grand Marnier:10|None|Three liqueurs poured over the back of a spoon so they sit in layers.
Pousse-Café|Shooter|liqueur|Pousse-café glass|None|Layer|Grenadine:10;Crème de menthe:10;Triple sec:10;Brandy:10|None|A rainbow of liqueurs, layered from heaviest to lightest.
Fernet and Cola|Highball|liqueur|Highball|Cubes|Build|Fernet-Branca:50;Cola:150|None|The national drink of Argentina in all but name.
Michelada|Snapper|zero|Pint glass|Cubes|Build|Mexican lager:top;Lime juice:30;Hot sauce:3 dashes;Worcestershire sauce:2 dashes|Salt and chilli rim|A spicy Mexican beer drink. (It contains beer, so it is not alcohol free.)
Shirley Temple|Zero proof|zero|Highball|Cubes|Build|Ginger ale:150;Grenadine:15|Cherry and orange slice|The classic alcohol-free drink for young guests, named after a child film star.
Roy Rogers|Zero proof|zero|Highball|Cubes|Build|Cola:150;Grenadine:15|Cherry|A Shirley Temple made with cola.
Virgin Mary|Zero proof|zero|Highball|Cubes|Roll|Tomato juice:120;Lemon juice:15;Worcestershire sauce:3 dashes;Hot sauce:2 dashes;Salt and pepper:a pinch|Celery stick|A Bloody Mary without the vodka.
Nojito|Zero proof|zero|Highball|Crushed|Muddle|Lime juice:20;Sugar syrup:20;Mint leaves:8 leaves;Soda water:top|Mint sprig|An alcohol-free Mojito.
Arnold Palmer|Zero proof|zero|Highball|Cubes|Build|Iced tea:100;Lemonade:100|Lemon wheel|Half iced tea and half lemonade, named after a golfer.
Fresh Lime Soda|Zero proof|zero|Highball|Cubes|Build|Lime juice:30;Sugar syrup or salt:to taste;Soda water:150|Lime wheel|India's favourite cooler, served sweet, salted or mixed.
Nimbu Pani|Zero proof|zero|Highball|Cubes|Build|Lime juice:30;Sugar:2 bar spoons;Black salt and roasted cumin:a pinch;Water:150|Mint leaf|Indian lemonade, often with black salt and cumin.
Virgin Piña Colada|Zero proof|zero|Hurricane|Crushed|Blend|Coconut cream:45;Pineapple juice:120|Pineapple wedge|Coconut and pineapple, blended, with no rum.`;
const L=T.split('\n').map(r=>r.split('|')),out=[];
const slug=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
for(const r of L){const [name,fam,base,glass,ice,method,ing,garnish,note]=r;out.push({id:slug(name),name,fam,base,glass,ice,method,garnish,note,ing:ing.split(';').map(x=>{const i=x.lastIndexOf(':');const v=x.slice(i+1);const ml=/^\d+(\.\d+)?( (top|float|drizzle|on the side))?$/.test(v)?parseFloat(v):0;return{n:x.slice(0,i),v,ml,amt:ml?ml+' ml'+(/ /.test(v)?' ('+v.split(' ').slice(1).join(' ')+')':''):(v==='top'?'to top':v),_:/^\d+(\.\d+)?( (top|float|drizzle|on the side))?$/.test(v)?parseFloat(v):0}})})}
window.CLASSICS=out;
window.CBASE={whisky:['🥃','Whisky and whiskey'],gin:['🫒','Gin'],rum:['🏝️','Rum'],agave:['🌵','Tequila and mezcal'],vodka:['🧊','Vodka'],brandy:['🍐','Brandy and Cognac'],wine:['🥂','Wine, sherry and sparkling'],liqueur:['🍊','Liqueurs and bitters'],other:['🍋','Pisco and cachaça'],zero:['🍹','Zero proof and beer']};
})();
