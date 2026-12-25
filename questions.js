// Christmas Overfossmyth Quiz — medium and challenging questions only.
// Keep questions in British English. The Family Photo Round contains 11 bundled questions.
const quizRounds = [
  {
    title: "General Knowledge",
    icon: "✦",
    questions: [
      { type:"choice", question:"Which particle is made of two up quarks and one down quark?", options:["Electron","Proton","Neutron","Photon"], answer:"Proton", explanation:"A proton is a baryon containing two up quarks and one down quark.", difficulty:"medium" },
      { type:"short", question:"What is the SI unit of electrical resistance?", answer:"Ohm", explanation:"Electrical resistance is measured in ohms, symbol Ω.", difficulty:"medium" },
      { type:"choice", question:"Which British author wrote The Remains of the Day?", options:["Kazuo Ishiguro","Ian McEwan","Julian Barnes","Martin Amis"], answer:"Kazuo Ishiguro", explanation:"Ishiguro's Booker Prize-winning novel was published in 1989.", difficulty:"medium" },
      { type:"short", question:"Which food is traditionally used to make a classic ratatouille?", answer:"Aubergine", explanation:"Ratatouille commonly contains aubergine, courgette, peppers and tomato.", difficulty:"medium" },
      { type:"choice", question:"Who holds the men's Olympic record for the 100 metres set in 2009?", options:["Carl Lewis","Usain Bolt","Maurice Greene","Justin Gatlin"], answer:"Usain Bolt", explanation:"Bolt ran 9.58 seconds at the 2009 World Championships; it remains the world record.", difficulty:"medium" },
      { type:"short", question:"What is the name for the boundary where an oceanic plate descends beneath another plate?", answer:"Subduction zone", explanation:"Subduction zones create deep ocean trenches and volcanic activity.", difficulty:"challenging" },
      { type:"choice", question:"Which painter founded Cubism with Georges Braque?", options:["Henri Matisse","Pablo Picasso","Joan Miró","Paul Klee"], answer:"Pablo Picasso", explanation:"Picasso and Braque developed Cubism in the early twentieth century.", difficulty:"medium" },
      { type:"short", question:"What is the only metal that is liquid at standard room temperature?", answer:"Mercury", explanation:"Mercury remains liquid over a broad range around room temperature.", difficulty:"medium" },
      { type:"choice", question:"Which British motorway forms the western arc of London's orbital route?", options:["M25","M1","M4","M6"], answer:"M25", explanation:"The M25 is the motorway encircling much of Greater London.", difficulty:"medium" },
      { type:"short", question:"In typography, what are the small projecting features at the ends of strokes called?", answer:"Serifs", explanation:"Serifs are the finishing strokes found in serif typefaces.", difficulty:"challenging" },
      { type:"choice", question:"Which element is denoted by the symbol W?", options:["Tungsten","Tin","Titanium","Tantalum"], answer:"Tungsten", explanation:"W derives from wolfram, another name for tungsten.", difficulty:"medium" },
      { type:"short", question:"Who composed the ballet The Rite of Spring?", answer:"Igor Stravinsky", explanation:"Its 1913 Paris premiere caused a sensation.", difficulty:"challenging" },
      { type:"choice", question:"Which country won the first FIFA World Cup in 1930?", options:["Argentina","Uruguay","Brazil","Italy"], answer:"Uruguay", explanation:"The host nation defeated Argentina 4–2 in the final.", difficulty:"medium" },
      { type:"short", question:"What is the common name for sodium hydrogen carbonate?", answer:"Bicarbonate of soda", explanation:"It is also known as baking soda and sodium bicarbonate.", difficulty:"medium" },
      { type:"choice", question:"Which novel begins with the line 'Call me Ishmael'?", options:["Moby-Dick","The Old Man and the Sea","Treasure Island","The Shadow-Line"], answer:"Moby-Dick", explanation:"Herman Melville's 1851 novel opens with Ishmael's invitation.", difficulty:"medium" }
    ]
  },
  {
    title:"History",
    icon:"⌛",
    questions:[
      { type:"short", question:"Which battle ended Napoleon's rule in 1815?", answer:"Waterloo", explanation:"The defeat at Waterloo led to Napoleon's second abdication.", difficulty:"medium" },
      { type:"choice", question:"Who was the first Tudor monarch?", options:["Henry VII","Henry VIII","Edward VI","Richard III"], answer:"Henry VII", explanation:"Henry VII seized the throne after the Battle of Bosworth in 1485.", difficulty:"medium" },
      { type:"short", question:"Which ancient city was the capital of the Assyrian Empire under Ashurbanipal?", answer:"Nineveh", explanation:"Nineveh was one of the great cities of ancient Mesopotamia.", difficulty:"challenging" },
      { type:"choice", question:"The Magna Carta was sealed in which year?", options:["1215","1066","1307","1415"], answer:"1215", explanation:"King John sealed the Magna Carta at Runnymede.", difficulty:"medium" },
      { type:"short", question:"Who founded the Mongol Empire?", answer:"Genghis Khan", explanation:"Temüjin was proclaimed Genghis Khan around 1206.", difficulty:"medium" },
      { type:"choice", question:"Which 19th-century treaty formally ended the Crimean War?", options:["Treaty of Paris","Congress of Vienna","Treaty of Utrecht","Treaty of Versailles"], answer:"Treaty of Paris", explanation:"The 1856 Treaty of Paris restored Black Sea neutrality and redrew several arrangements.", difficulty:"challenging" },
      { type:"short", question:"In which country did the 1917 February and October Revolutions occur?", answer:"Russia", explanation:"The revolutions replaced the monarchy and then established Bolshevik rule.", difficulty:"medium" },
      { type:"choice", question:"Who was the British Prime Minister at the start of the Second World War?", options:["Neville Chamberlain","Winston Churchill","Clement Attlee","Stanley Baldwin"], answer:"Neville Chamberlain", explanation:"Churchill replaced Chamberlain in May 1940.", difficulty:"medium" },
      { type:"short", question:"Which civilisation constructed the temple complex of Angkor Wat?", answer:"The Khmer Empire", explanation:"It was built in the 12th century as a Hindu temple, later adapted for Buddhism.", difficulty:"medium" },
      { type:"choice", question:"Which document begins 'We the People'?", options:["US Constitution","Bill of Rights","Magna Carta","Declaration of Independence"], answer:"US Constitution", explanation:"Those are the opening words of the Constitution's preamble.", difficulty:"medium" },
      { type:"short", question:"What was the name of the 14th-century plague that devastated Europe?", answer:"The Black Death", explanation:"The pandemic peaked in Europe between 1347 and 1351.", difficulty:"medium" },
      { type:"choice", question:"Which queen was the last monarch of the Ptolemaic Kingdom of Egypt?", options:["Nefertiti","Cleopatra VII","Hatshepsut","Arsinoe"], answer:"Cleopatra VII", explanation:"Cleopatra allied with Julius Caesar and Mark Antony before Egypt became a Roman province.", difficulty:"medium" },
      { type:"short", question:"Which dynasty ruled China when the Ming dynasty was overthrown in 1644?", answer:"The Qing dynasty", explanation:"The Qing dynasty remained in power until 1912.", difficulty:"challenging" },
      { type:"choice", question:"What name is given to the 1919 peace conference held near Paris?", options:["Paris Peace Conference","Yalta Conference","Tehran Conference","Vienna Congress"], answer:"Paris Peace Conference", explanation:"It produced the Treaty of Versailles and related peace treaties.", difficulty:"medium" },
      { type:"short", question:"Who was the first European to round the Cape of Good Hope?", answer:"Bartolomeu Dias", explanation:"Dias reached the cape in 1488 during a Portuguese expedition.", difficulty:"challenging" }
    ]
  },
  {
    title:"Geography",
    icon:"◎",
    questions:[
      { type:"choice", question:"Which country has the ISO country code CH?", options:["Switzerland","China","Chile","Chad"], answer:"Switzerland", explanation:"CH comes from the Latin name Confoederatio Helvetica.", difficulty:"medium" },
      { type:"short", question:"What is the highest waterfall in Europe by total drop?", answer:"Vinnufossen", explanation:"Vinnufossen in Norway has a total drop of about 860 metres.", difficulty:"challenging" },
      { type:"choice", question:"Which strait separates the island of Borneo from Sulawesi?", options:["Makassar Strait","Strait of Malacca","Sunda Strait","Torres Strait"], answer:"Makassar Strait", explanation:"The Makassar Strait runs between Borneo and Sulawesi in Indonesia.", difficulty:"challenging" },
      { type:"short", question:"What is the capital of Burkina Faso?", answer:"Ouagadougou", explanation:"Ouagadougou is in the centre of Burkina Faso.", difficulty:"medium" },
      { type:"choice", question:"Which mountain range contains Mount Elbrus?", options:["Caucasus","Alps","Pyrenees","Urals"], answer:"Caucasus", explanation:"Elbrus is the highest mountain in the Caucasus and Europe by one widely used definition.", difficulty:"medium" },
      { type:"short", question:"Which sea is connected to the Atlantic by the Strait of Gibraltar?", answer:"The Mediterranean Sea", explanation:"The Mediterranean is almost entirely enclosed by Europe, Africa and Asia.", difficulty:"medium" },
      { type:"choice", question:"Which British Overseas Territory lies east of mainland Florida and includes Hamilton as its capital?", options:["Bermuda","Montserrat","Cayman Islands","Turks and Caicos Islands"], answer:"Bermuda", explanation:"Bermuda is a British Overseas Territory in the North Atlantic, with Hamilton as its capital.", difficulty:"challenging" },
      { type:"short", question:"Which is the longest river flowing wholly within the United Kingdom?", answer:"River Severn", explanation:"The Severn is longer than the Thames and flows across Wales and England.", difficulty:"medium" },
      { type:"choice", question:"Which two countries share the world's longest international land border?", options:["USA and Canada","Russia and Kazakhstan","Argentina and Chile","China and Mongolia"], answer:"USA and Canada", explanation:"The Canada–United States border is about 8,891 kilometres long.", difficulty:"medium" },
      { type:"short", question:"What is the capital city of Kyrgyzstan?", answer:"Bishkek", explanation:"Bishkek lies in the Chüy Valley near Kazakhstan.", difficulty:"challenging" },
      { type:"choice", question:"Which African country is nearly surrounded by South Africa?", options:["Lesotho","Eswatini","Botswana","Zimbabwe"], answer:"Lesotho", explanation:"Lesotho is an enclave entirely surrounded by South Africa.", difficulty:"medium" },
      { type:"short", question:"Which line of latitude passes through the Tropic of Cancer?", answer:"23.5° North", explanation:"The Tropic of Cancer is at roughly 23.5 degrees north of the Equator.", difficulty:"medium" },
      { type:"choice", question:"Which European capital stands where the Danube is joined by the Sava?", options:["Belgrade","Bratislava","Budapest","Ljubljana"], answer:"Belgrade", explanation:"Belgrade is at the confluence of the River Sava and the Danube.", difficulty:"challenging" },
      { type:"short", question:"What is the smallest country in South America by area?", answer:"Suriname", explanation:"Suriname covers about 163,820 square kilometres.", difficulty:"challenging" },
      { type:"choice", question:"Which Japanese island is the largest by area?", options:["Honshu","Hokkaido","Kyushu","Shikoku"], answer:"Honshu", explanation:"Honshu is Japan's largest and most populous island.", difficulty:"medium" }
    ]
  },
  {
    title:"Flag Round",
    subtitle:"Colours · symbols · heraldry · difficult identification",
    icon:"⚑",
    questions:[
      { type:"picture", flag:"assets/flags/ch.png", visualLabel:"The Swiss flag", question:"Which European country has this square flag featuring a white cross?", answer:"Switzerland", explanation:"Switzerland is one of only two sovereign states whose flag is square.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/np.png", visualLabel:"The Nepali flag", question:"Which country has the world's only national flag made of two stacked triangular pennants?", answer:"Nepal", explanation:"Nepal's unusual double-pennant flag is not rectangular or square.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/mz.png", visualLabel:"The Mozambican flag", question:"Which country displays an open book and an AK-47 on its national flag?", answer:"Mozambique", explanation:"The symbols represent education, defence and the country's liberation struggle.", difficulty:"challenging" },
      { type:"picture", flag:"assets/flags/za.png", visualLabel:"The South African flag", question:"Which country adopted this 'Y' shaped national flag in 1994?", answer:"South Africa", explanation:"The converging Y shape is commonly interpreted as unity of diverse elements.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/bt.png", visualLabel:"The Bhutanese flag", question:"Which Himalayan kingdom has a dragon holding jewels on its national flag?", answer:"Bhutan", explanation:"The dragon is Druk, the Thunder Dragon from Bhutanese mythology.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/al.png", visualLabel:"The Albanian flag", question:"Which Balkan country features a silhouetted double-headed eagle?", answer:"Albania", explanation:"The double-headed eagle comes from the Kastrioti family and Byzantine heraldry.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/sc.png", visualLabel:"The Seychelles flag", question:"Which island nation has this distinctive flag of five diagonal coloured bands?", answer:"Seychelles", explanation:"The bands extend from the centre towards each corner.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/lk.png", visualLabel:"The Sri Lankan flag", question:"Which country features a golden lion holding a sword beside a maroon field?", answer:"Sri Lanka", explanation:"The lion is a national symbol and appears on Sri Lanka's Sinhalese heraldry.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/bb.png", visualLabel:"The Barbadian flag", question:"Which Caribbean country uses a broken trident on its national flag?", answer:"Barbados", explanation:"The broken trident represents independence from British rule.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/md.png", visualLabel:"The Moldovan flag", question:"Which country has an eagle holding a shield featuring an aurochs head?", answer:"Moldova", explanation:"The eagle and shield form Moldova's central coat of arms.", difficulty:"challenging" },
      { type:"picture", flag:"assets/flags/kz.png", visualLabel:"The Kazakh flag", question:"Which central Asian country has a golden eagle beneath a rising sun on a blue field?", answer:"Kazakhstan", explanation:"The eagle is shown in flight beneath a 32-ray sun.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/dm.png", visualLabel:"The Dominican flag", question:"Which Caribbean country features a green and purple Sisserou parrot?", answer:"Dominica", explanation:"The Sisserou parrot is an endangered national symbol of Dominica.", difficulty:"challenging" },
      { type:"picture", flag:"assets/flags/vu.png", visualLabel:"The Vanuatuan flag", question:"Which Pacific island nation includes a yellow Y-shaped motif and boar's tusk?", answer:"Vanuatu", explanation:"The Vanuatuan emblem includes a boar's tusk and crossed namele leaves.", difficulty:"challenging" },
      { type:"picture", flag:"assets/flags/ae.png", visualLabel:"The United Arab Emirates flag", question:"Which federation has one red vertical bar and three horizontal coloured bands?", answer:"United Arab Emirates", explanation:"The Emirati flag uses green, white and black horizontal bands beside red.", difficulty:"medium" },
      { type:"picture", flag:"assets/flags/kr.png", visualLabel:"The South Korean flag", question:"Which country's flag combines a central taegeuk with four black trigrams?", answer:"South Korea", explanation:"The trigrams represent natural elements and philosophical concepts.", difficulty:"medium" }
    ]
  },
  {
    title:"Growing Up in the 2010s",
    subtitle:"2012–2022 · music, screens and the internet",
    icon:"▣",
    questions:[
      { type:"choice", question:"Which 2017 album gave Lorde a second UK number-one?", options:["Melodrama","Pure Heroine","Solar Power","Virgin"], answer:"Melodrama", explanation:"Lorde's second studio album reached number one in the UK.", difficulty:"medium" },
      { type:"short", question:"Which video-sharing platform introduced 15-second looping clips before merging with TikTok?", answer:"Musical.ly", explanation:"ByteDance acquired Musical.ly and merged it with TikTok in 2018.", difficulty:"medium" },
      { type:"choice", question:"Which game mode became famous as a streaming and esports phenomenon after Fortnite's 2017 release?", options:["Battle royale","Moba","Open-world racing","Turn-based strategy"], answer:"Battle royale", explanation:"Fortnite's free battle royale mode became a worldwide phenomenon.", difficulty:"medium" },
      { type:"short", question:"Which artist held the UK chart record for 69 consecutive weeks in the top 75 around 2017?", answer:"Ed Sheeran", explanation:"His Divide album's singles and catalogues created an unusually long chart run.", difficulty:"challenging" },
      { type:"choice", question:"Which streaming series finale was watched in 2019 with a large internet backlash over its eighth season?", options:["Stranger Things","Game of Thrones","The Crown","Breaking Bad"], answer:"Game of Thrones", explanation:"The divisive final season aired in 2019.", difficulty:"medium" },
      { type:"short", question:"Which social network launched Stories as a feature copied from Snapchat?", answer:"Instagram", explanation:"Instagram Stories appeared in 2016.", difficulty:"medium" },
      { type:"choice", question:"Which pop artist released the album The 20/20 Experience in 2013?", options:["Justin Timberlake","Bruno Mars","The Weeknd","Drake"], answer:"Justin Timberlake", explanation:"The album was the first part of a pair of 2013 releases.", difficulty:"medium" },
      { type:"short", question:"What viral toy consists of colourful textured bubbles that can be pressed and flipped?", answer:"Pop It", explanation:"Pop It toys became hugely popular on short-video platforms in the early 2020s.", difficulty:"medium" },
      { type:"choice", question:"Which 2016 Pokémon mobile game used real-world maps and location-based encounters?", options:["Pokémon GO","Pokémon Unite","Pokémon Masters","Pokémon Quest"], answer:"Pokémon GO", explanation:"Niantic's augmented-reality game launched internationally in 2016.", difficulty:"medium" },
      { type:"short", question:"Which 2019 TikTok dance trend was set to the song Say So?", answer:"The Say So dance", explanation:"The dance was choreographed by Haley Sharpe and popularised by TikTok creator Keara Wilson.", difficulty:"challenging" },
      { type:"choice", question:"Which show follows teenagers in Hawkins, Indiana as they confront the Upside Down?", options:["Dark","Stranger Things","Riverdale","The OA"], answer:"Stranger Things", explanation:"The Netflix series premiered in 2016.", difficulty:"medium" },
      { type:"short", question:"Which Apple phone, released in 2017, removed the headphone socket and used Face ID?", answer:"iPhone X", explanation:"The iPhone X marked the 10th anniversary of the iPhone.", difficulty:"medium" },
      { type:"choice", question:"Which Marvel film was the first to pass $2 billion worldwide?", options:["Avengers: Endgame","Black Panther","Avengers: Infinity War","Spider-Man: No Way Home"], answer:"Avengers: Endgame", explanation:"Endgame became the highest-grossing film for several years after its 2019 release.", difficulty:"medium" },
      { type:"short", question:"What were people 'Ice Bucket Challenge' videos raising money to research?", answer:"Amyotrophic lateral sclerosis / Motor neurone disease", explanation:"The 2014 challenge raised awareness and funds for ALS/MND charities.", difficulty:"medium" },
      { type:"choice", question:"Which DJ and producer released the 2013 song 'Wake Me Up'?", options:["Avicii","Calvin Harris","David Guetta","Diplo"], answer:"Avicii", explanation:"Avicii released 'Wake Me Up' featuring Aloe Blacc in 2013.", difficulty:"medium" }
    ]
  },
  {
    title:"Christmas Special",
    subtitle:"Tradition, folklore and festive detail",
    icon:"✳",
    questions:[
      { type:"short", question:"Which Saint Nicholas figure traditionally arrives by chimney in Dutch folklore?", answer:"Sinterklaas", explanation:"Sinterklaas is associated with 5 December celebrations in the Netherlands.", difficulty:"medium" },
      { type:"choice", question:"In Charles Dickens's A Christmas Carol, what is the name of Scrooge's nephew?", options:["Fred","Peter","Harry","Edward"], answer:"Fred", explanation:"Fred regularly invites his uncle to Christmas dinner.", difficulty:"medium" },
      { type:"short", question:"Which 1946 film features George Bailey and a guardian angel named Clarence?", answer:"It's a Wonderful Life", explanation:"James Stewart plays George Bailey in Frank Capra's film.", difficulty:"medium" },
      { type:"choice", question:"Which country is credited with the first recorded use of a Christmas cracker?", options:["United Kingdom","Germany","France","United States"], answer:"United Kingdom", explanation:"Tom Smith's London sweet shop popularised crackers in the 1840s.", difficulty:"challenging" },
      { type:"short", question:"What was the name of the Roman festival associated with midwinter feasting that influenced Christmas customs?", answer:"Saturnalia", explanation:"Saturnalia was celebrated in ancient Rome in late December.", difficulty:"medium" },
      { type:"choice", question:"Which Christmas song has been covered by The Pogues and Kirsty MacColl?", options:["Fairytale of New York","2000 Miles","Merry Xmas Everybody","Christmas (Baby Please Come Home)"], answer:"Fairytale of New York", explanation:"Released in 1987, the song became a modern British-Irish standard.", difficulty:"medium" },
      { type:"short", question:"How many ghosts visit Ebenezer Scrooge in A Christmas Carol?", answer:"Four", explanation:"Jacob Marley and the Ghosts of Christmas Past, Present and Yet to Come visit him.", difficulty:"medium" },
      { type:"choice", question:"What is the Scandinavian name for the Christmas Yule log tradition?", answer:"Yule log", explanation:"The tradition predates modern television and dates to midwinter customs.", difficulty:"medium", options:["Yule log","Stollen","Krampusnacht","Festive candle"] },
      { type:"short", question:"Which spice blend is commonly associated with German Christmas Stollen?", answer:"Mixed spice / warming spices such as cinnamon, cardamom and nutmeg", explanation:"Recipes vary, but dried fruit, spices and often marzipan are characteristic of Stollen.", difficulty:"challenging" },
      { type:"choice", question:"In which country is Boxing Day a public holiday alongside Christmas Day?", options:["United Kingdom","United States","Italy","Brazil"], answer:"United Kingdom", explanation:"Boxing Day is observed in the UK and many Commonwealth countries.", difficulty:"medium" },
      { type:"short", question:"What is the name of the red-billed seabird associated with British Christmas cards?", answer:"Robin", explanation:"The robin became a familiar symbol on Victorian and modern Christmas cards.", difficulty:"medium" },
      { type:"choice", question:"Which plant is traditionally used to make the headgear for a Wassail carol procession?", options:["Holly","Oak","Yew","Ash"], answer:"Holly", explanation:"Holly is often part of winter greenery and wassailing traditions.", difficulty:"challenging" },
      { type:"short", question:"Which ballet did Tchaikovsky compose in 1892?", answer:"The Nutcracker", explanation:"The Nutcracker ballet is based on a story adapted from E. T. A. Hoffmann.", difficulty:"medium" },
      { type:"choice", question:"What is the main traditional fruit in a Lancashire-style Eccles cake?", options:["Currants","Dates","Figs","Prunes"], answer:"Currants", explanation:"Eccles cakes are filled with currants and flaky pastry.", difficulty:"medium" },
      { type:"short", question:"Which hymn begins 'Silent night, holy night'?", answer:"Silent Night", explanation:"The carol was written in Austria in 1818.", difficulty:"medium" }
    ]
  },
  {
    title:"Animals & Wildlife",
    icon:"❋",
    questions:[
      { type:"choice", question:"Which animal has the densest bone of any living mammal?", options:["Hippopotamus","Manatee","Sea otter","Walrus"], answer:"Manatee", explanation:"Sirenians have unusually dense, heavy bones called pachyosteosclerosis.", difficulty:"challenging" },
      { type:"short", question:"What is the scientific order containing the octopus and squid?", answer:"Cephalopoda", explanation:"Cephalopods include octopuses, squids, cuttlefish and nautiluses.", difficulty:"challenging" },
      { type:"choice", question:"Which bird has the longest migration measured by a complete annual journey?", options:["Arctic tern","Sooty shearwater","Bar-tailed godwit","Albatross"], answer:"Arctic tern", explanation:"Arctic terns travel between Arctic and Antarctic waters each year.", difficulty:"medium" },
      { type:"short", question:"What is the name of the reflective layer behind a cat's retina?", answer:"Tapetum lucidum", explanation:"It reflects light through the retina and produces eyeshine.", difficulty:"challenging" },
      { type:"choice", question:"Which species communicates through signature whistles that function like names?", options:["Bottlenose dolphin","Blue whale","Orca","Sea lion"], answer:"Bottlenose dolphin", explanation:"Bottlenose dolphins develop individually distinctive whistles.", difficulty:"medium" },
      { type:"short", question:"Which mammal is best known for entering a multi-day state of torpor to conserve energy?", answer:"A hedgehog", explanation:"Hibernation and torpor allow hedgehogs to survive scarce winter food.", difficulty:"medium" },
      { type:"choice", question:"What is the largest species of penguin?", options:["Emperor penguin","King penguin","Gentoo penguin","Adélie penguin"], answer:"Emperor penguin", explanation:"Emperor penguins can reach roughly 1.2 metres tall.", difficulty:"medium" },
      { type:"short", question:"Which reptile can change sex in response to social conditions?", answer:"The blue-headed wrasse", explanation:"Some reef fish, including wrasses, change sex as part of their social structure.", difficulty:"challenging" },
      { type:"choice", question:"Which nocturnal primate is found only in Madagascar?", options:["Aye-aye","Tarsier","Bushbaby","Slow loris"], answer:"Aye-aye", explanation:"The aye-aye is a highly specialised lemur that uses percussive foraging.", difficulty:"medium" },
      { type:"short", question:"What is the only bird known to have external nostrils at the tip of its beak?", answer:"A kiwi", explanation:"Kiwis use nostrils near the tip to sniff for prey in soil.", difficulty:"medium" },
      { type:"choice", question:"Which animal produces cube-shaped droppings?", options:["Wombat","Capybara","Badger","Beaver"], answer:"Wombat", explanation:"Wombat intestines form distinctively cubic scat.", difficulty:"medium" },
      { type:"short", question:"What pigment gives flamingos their pink colour?", answer:"Carotenoids", explanation:"Pigments in crustaceans and algae enter flamingo tissues through their diet.", difficulty:"medium" },
      { type:"choice", question:"Which of these animals is a monotreme?", options:["Echidna","Sloth","Wolverine","Dugong"], answer:"Echidna", explanation:"Echidnas and platypuses are egg-laying mammals.", difficulty:"medium" },
      { type:"short", question:"What collective noun describes a group of crows?", answer:"A murder", explanation:"Murder is the traditional literary collective noun for crows.", difficulty:"medium" },
      { type:"choice", question:"Which shark can reproduce through a process called parthenogenesis in some captive cases?", options:["Zebra shark","Great white shark","Hammerhead shark","Tiger shark"], answer:"Zebra shark", explanation:"Several shark species have been recorded reproducing without fertilisation.", difficulty:"challenging" }
    ]
  },
  {
    title:"Family Photo Round",
    subtitle:"People · places · objects · costumes · family mysteries",
    icon:"♡",
    familyPhotoRound:true,
    questions:[
      { type:"familyPhoto", question:"Who is missing from this photograph?", answer:"", explanation:"Set the exact answer in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/01-one.jpg", revealImage:"assets/family-photos/01-two.jpg" },
      { type:"familyPhoto", question:"What am I dressed as?", answer:"", explanation:"Set the exact answer in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/02-one.jpg", revealImage:"assets/family-photos/02-two.jpg" },
      { type:"familyPhoto", question:"What year was this photograph taken?", answer:"", explanation:"Set the exact year in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/03-one.jpg" },
      { type:"familyPhoto", question:"Where are they?", answer:"", explanation:"Set the exact location in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/04-one.jpg", revealImage:"assets/family-photos/04-two.jpg" },
      { type:"familyPhoto", question:"Who is missing from this photograph?", answer:"", explanation:"Set the exact answer in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/05-one.jpg", revealImage:"assets/family-photos/05-two.jpg" },
      { type:"familyPhoto", question:"Where are we?", answer:"", explanation:"Set the exact location in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/06-one.jpg" },
      { type:"familyPhoto", question:"Who is this?", answer:"", explanation:"Set the exact person in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/07-one.jpg", revealImage:"assets/family-photos/07-two.jpg" },
      { type:"familyPhoto", question:"How many Ruperts are in this photograph?", answer:"", explanation:"Set the exact number in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/08-one.jpg", revealImage:"assets/family-photos/08-two.jpg" },
      { type:"familyPhoto", question:"Where am I?", answer:"", explanation:"Set the exact location in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/09-one.jpg" },
      { type:"familyPhoto", question:"What am I holding?", answer:"", explanation:"Set the exact answer in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/10-one.jpg", revealImage:"assets/family-photos/10-two.jpg" },
      { type:"familyPhoto", question:"Who is in this boat?", answer:"", explanation:"Set the exact people in Photo Manager.", difficulty:"challenging", image:"assets/family-photos/11-one.jpg", revealImage:"assets/family-photos/11-two.jpg" }
    ]
  },
  {
    title:"Picture Round",
    subtitle:"Close-ups, logos and visual deduction",
    icon:"▧",
    questions:[
      { type:"picture", visual:"🧬", visualLabel:"A double-helical DNA model", question:"Which British scientist's X-ray work was central to revealing DNA's structure?", answer:"Rosalind Franklin", explanation:"Franklin's Photograph 51 helped reveal the double helix.", difficulty:"challenging" },
      { type:"picture", visual:"🗺️", visualLabel:"A map of the Indian Ocean", question:"Which island nation lies south-west of India and was formerly called Ceylon?", answer:"Sri Lanka", explanation:"Sri Lanka is an island nation in the Indian Ocean.", difficulty:"medium" },
      { type:"picture", visual:"👑", visualLabel:"A crown from a royal coat of arms", question:"Which British order of chivalry is associated with the motto 'Ich dien'?", answer:"The Order of the Garter", explanation:"Though the Prince of Wales also uses the motto, it is associated with the Garter.", difficulty:"challenging" },
      { type:"picture", visual:"🎞️", visualLabel:"A frame from a 1968 science-fiction film", question:"Who directed 2001: A Space Odyssey?", answer:"Stanley Kubrick", explanation:"Kubrick co-wrote and directed the 1968 film.", difficulty:"medium" },
      { type:"picture", visual:"📱", visualLabel:"A fruit-themed technology logo", question:"Which British designer co-founded Apple with Steve Jobs and Steve Wozniak?", answer:"Ronald Wayne", explanation:"Wayne was the third co-founder and left the partnership shortly after formation.", difficulty:"challenging" },
      { type:"picture", visual:"🏛️", visualLabel:"A classical building with a pediment", question:"Which ancient Greek deity was worshipped at the Parthenon?", answer:"Athena", explanation:"The Parthenon was dedicated to Athena Parthenos.", difficulty:"medium" },
      { type:"picture", visual:"🚆", visualLabel:"A high-speed train", question:"Which Japanese train network introduced the Shinkansen in 1964?", answer:"Japanese National Railways", explanation:"The Tokaido Shinkansen began service ahead of the Tokyo Olympics.", difficulty:"challenging" },
      { type:"picture", visual:"🪙", visualLabel:"An ancient silver coin", question:"Which ancient civilisation used the silver drachma?", answer:"Ancient Greece", explanation:"Drachmas were issued in many Greek city-states.", difficulty:"medium" },
      { type:"picture", visual:"🎨", visualLabel:"A painting of a café at night", question:"Who painted the Night Café in 1888?", answer:"Vincent van Gogh", explanation:"Van Gogh painted The Night Café in Arles.", difficulty:"medium" },
      { type:"picture", visual:"⚗️", visualLabel:"A flask and periodic table", question:"Which element was named from the Greek word for green, chloros?", answer:"Chlorine", explanation:"Chlorine compounds are associated with the green-yellow element name.", difficulty:"medium" },
      { type:"picture", visual:"🧭", visualLabel:"A compass dial", question:"On a standard compass, which angle is west?", answer:"270 degrees", explanation:"North is 0°, east 90°, south 180° and west 270°.", difficulty:"medium" },
      { type:"picture", visual:"🎬", visualLabel:"A red curtain and clapperboard", question:"Which director made the 2014 film Boyhood over a 12-year period?", answer:"Richard Linklater", explanation:"Linklater filmed the actors intermittently as they aged.", difficulty:"medium" },
      { type:"picture", visual:"🏺", visualLabel:"A terracotta amphora", question:"Which ancient civilisation commonly used amphorae for wine and olive oil?", answer:"Ancient Greece", explanation:"Greek amphorae were standard storage and transport vessels.", difficulty:"medium" },
      { type:"picture", visual:"🧊", visualLabel:"An iceberg at sea", question:"What percentage of an iceberg is generally below water?", answer:"About 90 percent", explanation:"Ice is only slightly less dense than seawater, leaving most of an iceberg below the surface.", difficulty:"challenging" },
      { type:"picture", visual:"🏁", visualLabel:"A chequered racing flag", question:"At which circuit is the British Grand Prix traditionally held?", answer:"Silverstone", explanation:"Silverstone has hosted the British Grand Prix since 1948.", difficulty:"medium" }
    ]
  },
  {
    title:"The Final Challenge",
    subtitle:"Fourteen hard questions — then one bonus wager",
    icon:"♛",
    questions:[
      { type:"short", question:"Which philosopher wrote The Republic?", answer:"Plato", explanation:"The Republic is a Socratic dialogue attributed to Plato.", difficulty:"challenging" },
      { type:"choice", question:"Which particle carries the electromagnetic force?", options:["Photon","Gluon","W boson","Neutrino"], answer:"Photon", explanation:"Photons are the force carriers of electromagnetism.", difficulty:"challenging" },
      { type:"short", question:"Which is the largest moon of Neptune?", answer:"Triton", explanation:"Triton is Neptune's largest moon and is in a retrograde orbit.", difficulty:"challenging" },
      { type:"choice", question:"Who wrote the 17th-century play The Duchess of Malfi?", options:["John Webster","Christopher Marlowe","Ben Jonson","Thomas Middleton"], answer:"John Webster", explanation:"Webster's tragedy was first performed around 1613.", difficulty:"challenging" },
      { type:"short", question:"What is the capital of the sovereign base Akrotiri and Dhekelia?", answer:"Episkopi Cantonment", explanation:"Episkopi Cantonment is the administrative centre of the British territory.", difficulty:"challenging" },
      { type:"choice", question:"Which scientist formulated the uncertainty principle?", options:["Werner Heisenberg","Niels Bohr","Max Planck","Erwin Schrödinger"], answer:"Werner Heisenberg", explanation:"Heisenberg published his uncertainty principle in 1927.", difficulty:"medium" },
      { type:"short", question:"Which battle in 1066 preceded the Norman conquest of England?", answer:"The Battle of Hastings", explanation:"William of Normandy defeated Harold II at Hastings.", difficulty:"medium" },
      { type:"choice", question:"Which 1997 treaty led to the formation of the Kyoto Protocol framework?", options:["Kyoto Protocol","Montreal Protocol","Rio Convention","Paris Agreement"], answer:"Kyoto Protocol", explanation:"The Kyoto Protocol was adopted in 1997 and entered into force in 2005.", difficulty:"challenging" },
      { type:"short", question:"What is the term for a word formed from the initial letters of a phrase and pronounced as a word?", answer:"An acronym", explanation:"NASA and NATO are examples of acronyms.", difficulty:"medium" },
      { type:"choice", question:"Which African country has the currency cedi?", options:["Ghana","Nigeria","Kenya","Uganda"], answer:"Ghana", explanation:"The Ghanaian cedi is subdivided into 100 pesewas.", difficulty:"medium" },
      { type:"short", question:"Who created the fictional detective Sam Spade?", answer:"Dashiell Hammett", explanation:"Spade appeared in The Maltese Falcon.", difficulty:"challenging" },
      { type:"choice", question:"Which tectonic plate is the smallest of the seven recognised major plates?", options:["Arabian Plate","South American Plate","African Plate","Australian Plate"], answer:"Arabian Plate", explanation:"The Arabian Plate is generally treated as the smallest of the conventional seven major tectonic plates.", difficulty:"challenging" },
      { type:"short", question:"What is the name for the point in Earth's orbit closest to the Sun?", answer:"Perihelion", explanation:"Earth reaches perihelion in early January each year.", difficulty:"challenging" },
      { type:"choice", question:"Which composer wrote the opera Dido and Aeneas?", options:["Henry Purcell","George Frideric Handel","Claudio Monteverdi","Johann Sebastian Bach"], answer:"Henry Purcell", explanation:"Purcell's opera dates to the 1680s.", difficulty:"challenging" },
      { type:"bonus", question:"FINAL BONUS · Which treaty, signed in 1648, ended the Thirty Years' War?", answer:"The Peace of Westphalia", explanation:"The treaties of Münster and Osnabrück are collectively known as the Peace of Westphalia.", difficulty:"challenging", maxPoints:5 }
    ]
  }
];
