// Czytelnia, pytania do quizów i ciekawostki ogólne.
// Opracowane na podstawie artykułów polskiej Wikipedii (wymienione w polu wiki), stan na 1.12.2026.
var WIEDZA = [
{ id: 'kot-domowy', t: 'Kot domowy – skąd się wziął?', img: 'art-kot', wiki: ['Kot domowy', 'Kotowate'],
  lead: 'Koty żyją obok ludzi od tysięcy lat i są dziś najpopularniejszymi zwierzętami domowymi na świecie. Jak do tego doszło?',
  sek: [
    { h: 'Gatunek i przodek', p: ['Kot domowy (Felis catus) to ssak z rzędu drapieżnych i rodziny kotowatych. Jego przodkiem jest kot nubijski – różnice między nimi są tak niewielkie, że wielu naukowców uważa je za jeden gatunek. W Europie koty domowe krzyżowały się także ze żbikiem.'] },
    { h: 'Udomowienie', p: ['Najczęściej podaje się, że koty udomowiono w latach 4000–3700 p.n.e. w Nubii. Są jednak dowody na znacznie wcześniejszy początek: na Cyprze odkryto grób mężczyzny pochowanego z kotem sprzed około 7500 lat p.n.e. Udomowienie trwało więc prawdopodobnie kilka tysięcy lat, a jego kolebką był Żyzny Półksiężyc w Azji Zachodniej.', 'Ludzie i koty skorzystali na tym razem: koty znalazły pożywienie w pobliżu osad, a ludzie – sprzymierzeńców w walce z gryzoniami w spichlerzach.'],
      tip: 'Kot jest jednym z niewielu zwierząt domowych, które w dużej mierze „udomowiły się same” – przyszły do ludzi, bo było im to na rękę.' },
    { h: 'Kot w starożytnym Egipcie', p: ['Około 2000 r. p.n.e. koty były w Egipcie powszechnie hodowane. Uważano je za zwierzęta święte, utożsamiane z boginią Bastet, a ich ciała mumifikowano. Także Germanie łączyli koty ze swoją boginią Freją, która jeździła powozem zaprzężonym w koty.'] },
    { h: 'Kotowate – wielka rodzina', p: ['Kot domowy należy do rodziny kotowatych, która obejmuje także lwy, tygrysy i rysie. Wszystkie kotowate mają krótki pysk, silne kły i – z wyjątkiem geparda – chowane pazury. Żyją na wszystkich kontynentach poza Australią i Antarktydą (nie licząc kotów przywiezionych przez ludzi).', 'Wielkie koty, np. lew i tygrys, potrafią ryczeć, ale nie mruczą. Małe koty – w tym kot domowy – mruczą, za to nie ryczą. Różnica wynika z budowy kości gnykowych u nasady języka. Małe koty mają też zwykle pionowe źrenice, a wielkie – okrągłe.'] },
    { h: 'Najstarszy kot', p: ['Najstarszym znanym kotowatym jest Proailurus, niewielki drapieżnik, który żył w oligocenie na terenie dzisiejszej Europy i spędzał dużo czasu na drzewach. Ostatni wspólny przodek żyjących dziś kotowatych żył około 10,8 miliona lat temu.'] }
  ] },
{ id: 'zmysly', t: 'Ciało i zmysły kota', img: 'art-oczy', wiki: ['Kot domowy', 'Kotowate'],
  lead: 'Kot jest wyposażony jak doskonały nocny łowca: ostre zmysły, chowane pazury i niezwykle zwinny język.',
  sek: [
    { h: 'Wzrok, słuch i węch', p: ['Duże oczy kota są przystosowane do widzenia przy słabym świetle. Siatkówka kotowatych ma odblaskową warstwę, dzięki której oczy „świecą” w ciemności, gdy padnie na nie światło. Kot ma też bardzo dobry słuch, a jego węch jest mniej więcej cztery razy silniejszy od ludzkiego.'] },
    { h: 'Wąsy, czyli wibrysy', p: ['Długie włosy czuciowe – wibrysy – rosną nad górną wargą, nad oczami, na policzkach, a nawet na wewnętrznej stronie przednich łap. Pomagają kotu wyczuwać otoczenie, także w ciemności.'] },
    { h: 'Pazury', p: ['Pazury kota są ostre, zakrzywione i chowane dzięki specjalnemu mechanizmowi. Rosną przez całe życie, dlatego kot musi je ścierać, drapiąc. Drapanie to także sposób znaczenia terenu – na drapaku zostaje zapach z gruczołów na łapach.'],
      tip: 'Kot ma pięć palców na przednich łapach i cztery na tylnych – tak samo jak inne kotowate.' },
    { h: 'Niezwykły język', p: ['Język kota pokrywają drobne, zrogowaciałe „haczyki”. Działa jak szczotka: wygładza sierść i usuwa brud oraz martwe włosy. Służy też do picia – kot wciąga językiem słupek wody do pyska szybciej, niż zdąży go ściągnąć grawitacja.'] },
    { h: 'Zęby i liczby', p: ['Kocię ma 26 zębów mlecznych, dorosły kot – 30 zębów stałych, które pojawiają się około 5. miesiąca życia. Domowy kot waży zwykle 2,5–7 kg, choć niektóre maine coony i koty norweskie leśne dochodzą do około 15 kg.'],
      li: ['Normalna temperatura ciała: 38–39 °C (gorączka powyżej 39,5 °C).', 'Serce: 80–160 uderzeń na minutę, w stresie u weterynarza nawet 220.', 'Sen: zwykle 12–16 godzin na dobę, niektóre koty śpią do 20 godzin.'] }
  ] },
{ id: 'mowa-ciala', t: 'Mowa ciała i mruczenie', img: 'art-mruczenie', wiki: ['Kot domowy', 'Mruczenie'],
  lead: 'Kot „mówi” ogonem, uszami i całym ciałem. Wystarczy wiedzieć, na co patrzeć.',
  sek: [
    { h: 'Co mówi ogon?', p: ['Ogon pomaga kotu utrzymać równowagę, ale jest też barometrem nastroju.'],
      li: ['Ogon trzymany prosto – kot jest spokojny.', 'Ogon uniesiony pionowo do góry – chęć do zabawy i przywitania.', 'Machanie całym ogonem – zdenerwowanie (odwrotnie niż u psa!).', 'Drganie samym końcem ogona – zainteresowanie; na ugiętych łapach – podekscytowanie.', 'Napuszony ogon i zjeżona sierść na karku – poważny niepokój, kot może zaatakować.'] },
    { h: 'Ocieranie się', p: ['Kot ocierający się o meble czy nogi człowieka zostawia na nich swój zapach – w ten sposób znaczy teren. Ludzie często odbierają to jako czułość, i trochę słusznie: kot oznacza w ten sposób to, co uważa za „swoje”.'] },
    { h: 'Mruczenie', p: ['Mruczenie to niski dźwięk o częstotliwości od 25 do 150 Hz. Kot mruczy zarówno przy wdechu, jak i przy wydechu – lis, który wydaje podobny dźwięk, tylko przy wydechu. Mechanizm mruczenia wciąż nie jest do końca poznany; najlepiej udokumentowana hipoteza mówi, że mięśnie krtani szybko rozszerzają i zwężają głośnię.', 'Koty mruczą od pierwszych dni życia – to sposób porozumiewania się kociąt z matką podczas karmienia. Dorosły kot mruczy z zadowolenia, ale także, by uspokoić się w stresie albo gdy odczuwa ból.'],
      tip: 'Głodny kot potrafi mruczeć „nagabująco” – takie mruczenie ma wyższy ton i ludzie potrafią je odróżnić od zwykłego.' },
    { h: 'Kot i człowiek', p: ['Koty uchodzą za samotników, ale z natury są zwierzętami towarzyskimi. Wiedzą, że ludzie nie są kotami – do nas używają innej mowy ciała niż do innych kotów. Niektórzy zoolodzy uważają, że kot traktuje opiekuna jak zastępczą matkę i pozostaje w stanie „przedłużonego dzieciństwa”.', 'Koty są pamiętliwe – źle traktowane długo tego nie zapominają. Dobrze traktowane wybiegają na powitanie, towarzyszą przy pracy i domagają się głaskania.'] }
  ] },
{ id: 'zycie', t: 'Od kocięcia do seniora', img: 'art-kocieta', wiki: ['Kot domowy'],
  lead: 'Jak szybko rośnie kot, ile żyje i czego potrzebuje na różnych etapach życia?',
  sek: [
    { h: 'Narodziny', p: ['Ciąża kotki trwa zwykle 65–66 dni. W miocie rodzi się od 1 do 8 kociąt, najczęściej 3–5. Ponieważ kotka może w czasie rui spotkać kilku kocurów, kocięta z jednego miotu mogą mieć różnych ojców.', 'Kocięta przez pierwsze 7–14 dni są zupełnie ślepe. Oczy otwierają się stopniowo – czasem jedno kilka dni po drugim.'] },
    { h: 'Dorastanie', p: ['Kocięta piją mleko matki przez około 13 tygodni. Samodzielne stają się w wieku 8–12 tygodni, ale powinny zostać z matką i rodzeństwem co najmniej 12 tygodni, a najlepiej 14–16. Zbyt wczesne rozdzielenie może powodować problemy ze zdrowiem i zachowaniem, np. z korzystaniem z kuwety czy kontaktami z innymi zwierzętami.'],
      tip: 'Około 5. miesiąca życia kocię wymienia zęby mleczne na stałe.' },
    { h: 'Ile żyje kot?', p: ['Koty żyjące na wolności dożywają średnio do 8 lat, natomiast koty domowe – około 14–17 lat. Wyraźne oznaki starzenia pojawiają się zwykle po 7. roku życia: kamień nazębny, słabszy wzrok, słuch i węch. Starsze koty są bardzo wrażliwe na stres i zmiany.', 'Rekordzistką według Księgi rekordów Guinnessa była kotka Creme Puff z Teksasu (1967–2005), która przeżyła 38 lat i 3 dni.'] }
  ] },
{ id: 'opieka', t: 'Opieka nad kotem', img: 'art-zabawa', wiki: ['Kot domowy'],
  lead: 'Jedzenie, mycie, zabawa i kuweta – najważniejsze rzeczy, które warto wiedzieć o codziennym życiu z kotem.',
  sek: [
    { h: 'Mięsożerca z wyboru natury', p: ['Kot jest bezwzględnym mięsożercą – jego organizm czerpie energię przede wszystkim z białka i tłuszczu zwierzęcego. Węglowodany nie są mu do życia potrzebne, a enzymy do ich trawienia ma słabo rozwinięte. Karmę dobiera się do wieku, stanu zdrowia i aktywności kota.'] },
    { h: 'Mycie bez wody', p: ['Koty nie kąpią się w wodzie – kilka razy dziennie wylizują futro szorstkim językiem, a tam, gdzie nie sięgają, myją się zwilżoną łapą. Połykane przy tym włosy mogą tworzyć w żołądku kule – tzw. kłaczki. Pomaga je usuwać jedzenie trawy.'] },
    { h: 'Zabawa to polowanie', p: ['Zabawa pozwala kotu realizować instynkt łowiecki i buduje więź z opiekunem. Najlepsze są zabawki naśladujące ruch ofiary: wędki, piłki, myszki, czasem z dodatkiem kocimiętki.'],
      li: ['Nie bawmy się z kotem gołymi rękami – uczy go to drapania i gryzienia ludzi.', 'Wskaźnik laserowy nie jest polecany: kot nigdy nie „łapie” zdobyczy, co może go frustrować.', 'Zabawki nie mogą mieć drobnych elementów, które kot mógłby połknąć.'] },
    { h: 'Kuweta', p: ['Koty szybko uczą się korzystać z kuwety, pod warunkiem że jest czysta, a żwirek świeży – kuweta pachnąca moczem zniechęca kota. Żwirek bentonitowy najbardziej przypomina naturalną glebę, drewniany i roślinny są biodegradowalne, a silikonowy może wysuszać łapy i jest groźny po połknięciu.'] },
    { h: 'Kot a przyroda', p: ['Kot wypuszczany bez nadzoru poluje na dzikie zwierzęta. Badania z 2013 roku oszacowały, że w samych Stanach Zjednoczonych koty zabijają rocznie od 1,3 do 4 miliardów ptaków. Dlatego – również dla bezpieczeństwa samego kota – nie zaleca się wypuszczania go bez opieki.'],
      tip: 'Wbrew obiegowej opinii koty słabo radzą sobie z plagą gryzoni – ich obecność głównie zmienia trasy myszy i szczurów.' }
  ] },
{ id: 'rasy', t: 'Rasy kotów i felinologia', img: 'art-wystawa', wiki: ['Rasy kota', 'Felinologia', 'Fédération Internationale Féline'],
  lead: 'Na świecie jest około stu ras kotów, ale tylko niewielka część kotów ma rodowód. Kto decyduje, co jest rasą?',
  sek: [
    { h: 'Czym jest rasa?', p: ['Kot należy do danej rasy, jeśli spełnia wszystkie cechy opisane w jej wzorcu. Rodowód potwierdza co najmniej cztery pokolenia przodków. Zaledwie około 3% kotów na świecie to koty rasowe.', 'Sama idea ras kotów jest młoda – jeszcze dwieście lat temu kotów w ogóle nie klasyfikowano. Pierwszą nowożytną wystawę kotów rasowych zorganizował w 1871 roku Harrison Weir w londyńskim Crystal Palace.'] },
    { h: 'Felinologia', p: ['Felinologia (od łac. felinus – koci) to dział zoologii zajmujący się kotami: ich anatomią, genetyką, fizjologią i różnorodnością – zarówno dzikich gatunków, jak i ras kota domowego.'] },
    { h: 'Organizacje', p: ['Rasy uznają organizacje felinologiczne, a każda ma własne wzorce. Największa na świecie jest FIFe (Fédération Internationale Féline), założona w 1949 roku przez Marguerite Ravel. W Polsce reprezentuje ją Polska Federacja Felinologiczna Felis Polonia. Inne ważne organizacje to amerykańskie CFA i TICA oraz WCF.'] },
    { h: 'Kategorie według FIFe', li: ['Kategoria I – koty perskie i egzotyczne (np. perski).', 'Kategoria II – koty półdługowłose (np. maine coon).', 'Kategoria III – koty krótkowłose i somalijskie (np. bengalski).', 'Kategoria IV – koty syjamskie i orientalne (np. syjamski, peterbald).'],
      tip: 'TICA dzieli rasy inaczej – na wyhodowane, naturalne, powstałe z mutacji (np. sfinks) i hybrydy.' },
    { h: 'Rasy naturalne, mutacje, hybrydy', p: ['Rasy naturalne powstały bez udziału człowieka – jak kot norweski leśny, syberyjski czy turecki van. Inne zaczęły się od jednego kota z przypadkową mutacją: łysego sfinksa, kędzierzawego cornish reksa czy zwisłouchego Szkota. Hybrydy, jak kot bengalski czy savannah, powstały z krzyżówek kota domowego z dzikimi kotami.'] }
  ] },
{ id: 'umaszczenie', t: 'Jak czytać kocie futro?', img: 'art-futro', wiki: ['Kot abisyński', 'Kot syjamski', 'Kot europejski krótkowłosy', 'Turecki van'],
  lead: 'Pręgi, ticking, point, szylkret… Kilka słów o umaszczeniu, które pomogą rozpoznawać rasy.',
  sek: [
    { h: 'Pręgowanie (tabby)', p: ['Najbardziej pierwotny wzór kociego futra to pręgowanie. U kota europejskiego występuje w trzech wariantach: tygrysim (pionowe pręgi), cętkowanym i marmurkowym (szerokie zawijasy). Wiele pręgowanych kotów ma na czole znak przypominający literę „M”.'] },
    { h: 'Ticking', p: ['Każdy włos ma kilka naprzemiennych jaśniejszych i ciemniejszych pasków. Z daleka futro wygląda na jednolite, ale „przyprószone”. To znak rozpoznawczy kota abisyńskiego, somalijskiego i singapurskiego.'] },
    { h: 'Point (colourpoint)', p: ['Jasne ciało i ciemne „końcówki”: pysk (maska), uszy, łapy i ogon. Tak wygląda kot syjamski, balijski, birmański, ragdoll czy himalajski. Kolor zależy od temperatury – chłodniejsze części ciała ciemnieją. Dlatego kocięta tych ras rodzą się białe i wybarwiają się dopiero z czasem.'],
      tip: 'Kot birmański ma point, ale jego łapy kończą się białymi „rękawiczkami” – to najprostszy sposób, by odróżnić go od ragdolla bez białych łap.' },
    { h: 'Cętki i rozety', p: ['Wyraźne, oddzielne plamy mają egipski mau, ocicat, bengal i savannah. Bengal często ma rozety – plamy z jaśniejszym środkiem, jak u lamparta.'] },
    { h: 'Van i biel', p: ['Umaszczenie „van” to białe ciało z kolorowymi plamami tylko na głowie i kolorowym ogonem – nazwa pochodzi od rasy turecki van. Białe koty z niebieskimi oczami bywają głuche.'] },
    { h: 'Długość sierści', li: ['Krótkowłose – np. brytyjski, syjamski, bengalski.', 'Półdługowłose – np. maine coon, syberyjski, ragdoll, norweski leśny.', 'Długowłose – kot perski i jego krewni.', 'Bezwłose – sfinks, doński sfinks, peterbald.', 'Kręcone (reksy) – cornish rex, devon rex, selkirk rex, LaPerm.'] }
  ] },
{ id: 'kultura', t: 'Koty w kulturze i literaturze', img: 'art-kultura', wiki: ['Kot domowy'],
  lead: 'Od egipskiej bogini po Kota w butach i wiersz Szymborskiej – koty od zawsze inspirowały ludzi.',
  sek: [
    { h: 'Wierzenia i przesądy', p: ['W Egipcie koty były święte i kojarzone z boginią Bastet. W Japonii uważano je niekiedy za wcielenia demonów (bakeneko), ale jednocześnie popularną maskotką jest tam maneki-neko – figurka kota z uniesioną łapką, która ma przynosić powodzenie w interesach. W średniowiecznej Europie czarne koty łączono z czarownicami – stąd przesąd, że czarny kot przynosi pecha.'] },
    { h: 'Literatura', li: ['„Kot w butach” (1697) Charles’a Perraulta – sprytny kocur zdobywa dla pana majątek i rękę księżniczki.', '„Kota Mruczysława poglądy na życie” E.T.A. Hoffmanna – satyryczna powieść z kotem w roli głównej.', '„Alicja w Krainie Czarów” (1865) Lewisa Carrolla – znikający Kot z Cheshire.', '„O kocie, który chadzał własnymi drogami” Rudyarda Kiplinga (1902).', '„Mistrz i Małgorzata” Michaiła Bułhakowa – demoniczny kocur Behemot.', '„Kot w pustym mieszkaniu” – wiersz Wisławy Szymborskiej.', '„Kot Bob i ja” Jamesa Bowena – prawdziwa historia ulicznego muzyka i rudego kota.'] },
    { h: 'Scena i święto', p: ['Musical „Koty” Andrew Lloyda Webbera powstał na podstawie wierszy T.S. Eliota o kotach. 17 lutego to Światowy Dzień Kota – w Polsce obchodzony od 2006 roku.'],
      tip: 'W XIX wieku o swoich kotach pisali m.in. Victor Hugo, Balzac i Baudelaire.' }
  ] },
{ id: 'zbik', t: 'Żbik – dziki krewny z polskich lasów', img: 'art-zbik', wiki: ['Żbik europejski', 'Kot domowy'],
  lead: 'Wygląda jak duży, pręgowany kot domowy, ale jest dzikim gatunkiem, który żyje także w polskich Karpatach.',
  sek: [
    { h: 'Kim jest żbik?', p: ['Żbik europejski (Felis silvestris) to dziki kot z podrodziny kotów. Nazwa łacińska znaczy „kot leśny”. Gatunek opisał w 1775 roku niemiecki przyrodnik Johann Christian Daniel von Schreber.', 'Kot domowy nie pochodzi od żbika europejskiego, lecz od afrykańskiego kota nubijskiego. W Europie koty domowe mogą się jednak krzyżować ze żbikami – to jedno z zagrożeń dla dzikiej populacji.'] },
    { h: 'Wygląd', p: ['Samce ważą 3,8–7,3 kg, samice 2,4–4,7 kg. Sierść jest gęsta, żółtawoszara w ciemne pręgi. Od kota domowego żbik różni się m.in. grubym, puszystym ogonem z kilkoma czarnymi pierścieniami i tępym, czarnym końcem.'] },
    { h: 'Tryb życia', p: ['Zamieszkuje gęste lasy, najchętniej górskie, i ich skraje. Kryje się wśród drzew, a poluje na łąkach i polanach – na gryzonie, ptaki, ryby i żaby. Rozwścieczony żbik kładzie uszy płasko, prycha, jeży sierść i wygina grzbiet, przez co wydaje się dużo większy.', 'Ciąża trwa 65–69 dni, a samica rodzi od jednego do czterech młodych.'] }
  ] }
];

// Pytania wielokrotnego wyboru: q – pytanie, a – dobra odpowiedź, z – błędne, e – wyjaśnienie, art – artykuł w czytelni.
var PYTANIA = [
  { q: 'Od jakiego dzikiego kota pochodzi kot domowy?', a: 'od kota nubijskiego', z: ['od żbika europejskiego', 'od rysia', 'od kota błotnego'], e: 'Przodkiem kota domowego jest kot nubijski. W Europie koty krzyżowały się też ze żbikiem.', art: 'kot-domowy' },
  { q: 'Z którą egipską boginią utożsamiano koty?', a: 'z Bastet', z: ['z Izydą', 'z Hathor', 'z Nut'], e: 'W starożytnym Egipcie koty były święte i kojarzone z boginią Bastet; ich ciała mumifikowano.', art: 'kot-domowy' },
  { q: 'Gdzie znaleziono grób człowieka pochowanego z kotem sprzed ok. 7500 lat p.n.e.?', a: 'na Cyprze', z: ['w Egipcie', 'w Chinach', 'na Krecie'], e: 'Grób z Cypru dowodzi, że udomowienie kota zaczęło się znacznie wcześniej, niż sądzono.', art: 'kot-domowy' },
  { q: 'Która germańska bogini jeździła powozem zaprzężonym w koty?', a: 'Freja', z: ['Frigg', 'Hel', 'Idun'], e: 'Germanie łączyli koty z boginią płodności Freją.', art: 'kot-domowy' },
  { q: 'Ile razy silniejszy od ludzkiego jest węch kota?', a: 'około 4 razy', z: ['około 2 razy', 'około 40 razy', 'tyle samo co ludzki'], e: 'Węch kota jest około czterokrotnie silniejszy od ludzkiego.', art: 'zmysly' },
  { q: 'Ile zębów ma dorosły kot?', a: '30', z: ['26', '32', '42'], e: 'Kocię ma 26 zębów mlecznych, dorosły kot – 30 stałych.', art: 'zmysly' },
  { q: 'Ile godzin na dobę śpi zwykle kot?', a: '12–16 godzin', z: ['6–8 godzin', '8–10 godzin', '20–22 godziny'], e: 'Koty śpią zwykle 12–16 godzin, średnio 13–14; niektóre nawet 20.', art: 'zmysly' },
  { q: 'Jaka jest prawidłowa temperatura ciała kota?', a: '38–39 °C', z: ['36–37 °C', '35–36 °C', '40–41 °C'], e: 'U kota gorączka zaczyna się powyżej 39,5 °C.', art: 'zmysly' },
  { q: 'Które kotowate NIE mają chowanych pazurów?', a: 'gepard', z: ['lew', 'ryś', 'kot domowy'], e: 'Wszystkie kotowate poza gepardem mogą chować pazury.', art: 'kot-domowy' },
  { q: 'Dlaczego lew nie mruczy jak kot domowy?', a: 'przez inną budowę kości gnykowych', z: ['bo ma za duże płuca', 'bo nie ma strun głosowych', 'bo mruczą tylko samice'], e: 'U wielkich kotów jedna z kości gnykowych zastąpiona jest więzadłem – dzięki temu ryczą, ale nie mruczą.', art: 'kot-domowy' },
  { q: 'W jakim zakresie częstotliwości mieści się kocie mruczenie?', a: '25–150 Hz', z: ['1–5 Hz', '500–1000 Hz', '5–10 kHz'], e: 'Mruczenie to niski dźwięk o częstotliwości od 25 do 150 Hz.', art: 'mowa-ciala' },
  { q: 'Co zwykle oznacza ogon kota uniesiony pionowo do góry?', a: 'chęć do zabawy i przywitania', z: ['złość', 'strach', 'ból'], e: 'Ogon pionowo w górę to przyjazny sygnał – kot jest nastawiony na kontakt.', art: 'mowa-ciala' },
  { q: 'Co oznacza machanie całym ogonem u kota?', a: 'zdenerwowanie', z: ['radość jak u psa', 'senność', 'głód'], e: 'U kota machanie ogonem to sygnał zdenerwowania – odwrotnie niż u psa.', art: 'mowa-ciala' },
  { q: 'Po co kot ociera się o meble i nogi ludzi?', a: 'znaczy teren swoim zapachem', z: ['czyści futro', 'drapie się, bo ma pchły', 'ogrzewa się'], e: 'Ocieranie to znaczenie terenu zapachem – kot oznacza to, co uważa za swoje.', art: 'mowa-ciala' },
  { q: 'Ile dni trwa zwykle ciąża kotki?', a: 'około 65 dni', z: ['około 30 dni', 'około 120 dni', 'około 9 miesięcy'], e: 'Ciąża kotki trwa zwykle 65–66 dni.', art: 'zycie' },
  { q: 'Kiedy kocięta otwierają oczy?', a: 'po 7–14 dniach', z: ['zaraz po urodzeniu', 'po miesiącu', 'po trzech miesiącach'], e: 'Kocięta przez 7–14 dni są ślepe; oczy otwierają się czasem w różnych dniach.', art: 'zycie' },
  { q: 'Jak długo kocię powinno co najmniej zostać z matką?', a: '12 tygodni', z: ['2 tygodnie', '4 tygodnie', '6 tygodni'], e: 'Minimum to 12 tygodni, a najlepiej 14–16.', art: 'zycie' },
  { q: 'Ile lat przeżyła rekordzistka Creme Puff?', a: '38 lat', z: ['24 lata', '29 lat', '45 lat'], e: 'Kotka Creme Puff z Teksasu żyła 38 lat i 3 dni (1967–2005).', art: 'zycie' },
  { q: 'Ile średnio żyje kot domowy?', a: 'około 14–17 lat', z: ['około 5–7 lat', 'około 25–30 lat', 'około 3–4 lata'], e: 'Koty domowe żyją zwykle 14–17 lat, koty wolno żyjące średnio do 8.', art: 'zycie' },
  { q: 'Kot jest…', a: 'bezwzględnym mięsożercą', z: ['roślinożercą', 'wszystkożercą jak człowiek', 'owadożercą'], e: 'Kot czerpie energię głównie z białka i tłuszczu zwierzęcego; węglowodany nie są mu niezbędne.', art: 'opieka' },
  { q: 'Dlaczego nie poleca się zabawy z kotem wskaźnikiem laserowym?', a: 'kot nigdy nie „łapie” zdobyczy i się frustruje', z: ['laser parzy futro', 'koty nie widzą czerwonego światła', 'to nudzi kota po minucie'], e: 'Brak fizycznego upolowania obiektu może frustrować kota.', art: 'opieka' },
  { q: 'Co pomaga kotu pozbyć się połkniętych przy myciu kłaczków?', a: 'jedzenie trawy', z: ['picie mleka', 'kąpiel', 'jedzenie chleba'], e: 'Trawa wspomaga usuwanie kłaczków (pilobezoarów) z przewodu pokarmowego.', art: 'opieka' },
  { q: 'Jaki odsetek kotów na świecie to koty rasowe?', a: 'około 3%', z: ['około 30%', 'około 50%', 'około 80%'], e: 'Tylko około trzech procent kotów ma rodowód.', art: 'rasy' },
  { q: 'Jak nazywa się nauka o kotach?', a: 'felinologia', z: ['kynologia', 'ornitologia', 'hipologia'], e: 'Felinologia – od łac. felinus, „koci”. Kynologia to nauka o psach.', art: 'rasy' },
  { q: 'Jak nazywa się największa na świecie federacja felinologiczna?', a: 'FIFe', z: ['FIFA', 'FCI', 'WWF'], e: 'FIFe (Fédération Internationale Féline) założono w 1949 roku.', art: 'rasy' },
  { q: 'Ile mniej więcej ras kotów istnieje na świecie?', a: 'około 100', z: ['około 10', 'około 400', 'około 1000'], e: 'Zna się około stu ras kota domowego.', art: 'rasy' },
  { q: 'Gdzie odbyła się pierwsza nowożytna wystawa kotów rasowych?', a: 'w Crystal Palace w Londynie', z: ['w Madison Square Garden', 'w Paryżu', 'w Wiedniu'], e: 'Zorganizował ją Harrison Weir w Crystal Palace w Londynie.', art: 'rasy' },
  { q: 'Jak nazywa się wzór, w którym każdy włos ma kilka jasnych i ciemnych pasków?', a: 'ticking', z: ['point', 'szylkret', 'van'], e: 'Ticking to znak rozpoznawczy m.in. kota abisyńskiego.', art: 'umaszczenie' },
  { q: 'Dlaczego kocięta syjamskie rodzą się białe?', a: 'bo kolor zależy od temperatury ciała', z: ['bo są chore', 'bo matka je wylizuje', 'bo jeszcze nie widzą'], e: 'W cieple brzucha matki futro jest jasne; chłodniejsze części ciała ciemnieją później.', art: 'umaszczenie' },
  { q: 'Umaszczenie „van” to…', a: 'białe ciało, kolor tylko na głowie i ogonie', z: ['ciemne łapy, uszy i pysk', 'czarne cętki na złotym tle', 'futro w trzech kolorach'], e: 'Nazwa pochodzi od rasy turecki van.', art: 'umaszczenie' },
  { q: 'Kiedy obchodzi się Światowy Dzień Kota?', a: '17 lutego', z: ['1 kwietnia', '4 października', '8 sierpnia'], e: 'W Polsce Dzień Kota obchodzimy 17 lutego od 2006 roku.', art: 'kultura' },
  { q: 'Kto napisał baśń „Kot w butach”?', a: 'Charles Perrault', z: ['Bracia Grimm', 'Hans Christian Andersen', 'Lewis Carroll'], e: 'Perrault wydał „Kota w butach” w 1697 roku.', art: 'kultura' },
  { q: 'Jak nazywa się kocur-demon z „Mistrza i Małgorzaty”?', a: 'Behemot', z: ['Mruczysław', 'Garfield', 'Filemon'], e: 'Behemot to wielki czarny kocur ze świty szatana w powieści Bułhakowa.', art: 'kultura' },
  { q: 'Kto napisał wiersz „Kot w pustym mieszkaniu”?', a: 'Wisława Szymborska', z: ['Julian Tuwim', 'Czesław Miłosz', 'Jan Brzechwa'], e: 'Szymborska napisała go po śmierci Kornela Filipowicza.', art: 'kultura' },
  { q: 'Na podstawie czyich wierszy powstał musical „Koty”?', a: 'T.S. Eliota', z: ['Szekspira', 'Kiplinga', 'Carrolla'], e: 'Andrew Lloyd Webber oparł musical na wierszach T.S. Eliota.', art: 'kultura' },
  { q: 'Jak nazywa się japońska figurka kota z uniesioną łapką?', a: 'maneki-neko', z: ['bakeneko', 'tamagotchi', 'hello-neko'], e: 'Maneki-neko ma przynosić powodzenie w interesach. Bakeneko to kot-demon z wierzeń.', art: 'kultura' },
  { q: 'Co znaczy łacińska nazwa żbika „silvestris”?', a: '„z lasu”, leśny', z: ['„srebrny”', '„dziki i groźny”', '„nocny”'], e: 'Silva po łacinie to las; Felis silvestris – kot leśny.', art: 'zbik' },
  { q: 'Czym różni się ogon żbika od ogona kota domowego?', a: 'jest gruby, z czarnymi pierścieniami i tępym końcem', z: ['jest całkiem łysy', 'jest dwa razy dłuższy', 'zawsze jest biały'], e: 'Gruby, puszysty ogon z pierścieniami i tępym, czarnym końcem to cecha żbika.', art: 'zbik' },
  { q: 'Która rasa zawdzięcza nazwę legendzie o krzyżówce z szopem praczem?', a: 'Maine Coon', z: ['Ragdoll', 'Pixie-bob', 'Toyger'], e: '„Coon” to skrót od „raccoon”, czyli szopa pracza – ale taka krzyżówka jest niemożliwa.' },
  { q: 'Która rasa ma białe „rękawiczki” na wszystkich łapach i niebieskie oczy?', a: 'kot birmański', z: ['kot syjamski', 'kot burmski', 'kot rosyjski niebieski'], e: 'Birman to jedyna rasa z obowiązkowymi białymi skarpetkami przy umaszczeniu point.' },
  { q: 'Którą rasę wykorzystał Lewis Carroll jako wzór Kota z Cheshire?', a: 'kota brytyjskiego krótkowłosego', z: ['kota perskiego', 'kota syjamskiego', 'sfinksa'], e: 'Carroll wybrał kota brytyjskiego ze względu na jego „uśmiechniętą” mordkę.' },
  { q: 'Jakiej rasy jest Garfield?', a: 'kot egzotyczny', z: ['kot perski', 'Maine Coon', 'kot brytyjski'], e: 'Według polskiej Wikipedii Garfield jest fikcyjnym przedstawicielem kota egzotycznego.' },
  { q: 'Z jakim dzikim kotem skrzyżowano kota domowego, by uzyskać rasę savannah?', a: 'z serwalem', z: ['z rysiem', 'z ocelotem', 'z kotem błotnym'], e: 'Savannah to hybryda kota domowego z afrykańskim serwalem.' },
  { q: 'Z jakim dzikim kotem skrzyżowano kota domowego, by uzyskać kota bengalskiego?', a: 'z kotkiem bengalskim', z: ['z tygrysem bengalskim', 'z serwalem', 'z żbikiem'], e: 'Bengal pochodzi od azjatyckiego kotka bengalskiego (Prionailurus bengalensis).' },
  { q: 'Skąd pochodzi nazwa rasy angora turecka?', a: 'od dawnej nazwy Ankary', z: ['od wełny angorskiej', 'od nazwiska hodowcy', 'od góry Ararat'], e: 'Ankara w starożytności nazywała się Angora.' },
  { q: 'Która rasa lubi pływać i ma między pazurami fałd skóry jak błonę pławną?', a: 'turecki van', z: ['kot perski', 'sfinks', 'kot syjamski'], e: 'Koty znad jeziora Wan uwielbiają wodę, a ich futro szybko schnie.' },
  { q: 'Jak nazywał się kocurek z falistą sierścią, od którego wywodzi się cornish rex?', a: 'Kallibunker', z: ['Kirlee', 'Curly', 'Siegfried'], e: 'Kirlee to założyciel rasy devon rex, a Curly – LaPerma.' },
  { q: 'W którym mieście urodził się pierwszy sfinks kanadyjski?', a: 'w Toronto', z: ['w Montrealu', 'w Nowym Jorku', 'w Rostowie nad Donem'], e: 'W 1966 roku w Toronto kotka Prune urodziła łyse młode. Rostów nad Donem to ojczyzna sfinksa dońskiego.' },
  { q: 'Która rasa została tak nazwana, bo wzięta na ręce rozluźnia się jak szmaciana lalka?', a: 'Ragdoll', z: ['Ragamuffin', 'LaPerm', 'Munchkin'], e: 'Ragdoll po angielsku znaczy „szmaciana lalka”.' },
  { q: 'Dlaczego hodowla kotów szkockich zwisłouchych budzi wątpliwości?', a: 'gen zagiętych uszu powoduje bolesną chorobę stawów', z: ['koty te są agresywne', 'koty te nie mruczą', 'koty te nie widzą w nocy'], e: 'Zwisłouche koty często cierpią na osteochondrodysplazję; FIFe nie uznaje tej rasy.' },
  { q: 'O której rasie mówi się, że rzadziej uczula, bo ma mniej białka Fel d 1 w ślinie?', a: 'kot syberyjski', z: ['kot perski', 'Maine Coon', 'kot brytyjski'], e: 'Takie przekonanie panuje o kotach syberyjskich.' },
  { q: 'Co oznacza „mau” w języku średnioegipskim?', a: 'kot', z: ['cętka', 'bogini', 'słońce'], e: 'Egipski mau to po prostu „egipski kot”.' }
];

// Twierdzenia prawda/fałsz.
var PF = [
  { s: 'Kot domowy pochodzi od żbika europejskiego.', v: false, e: 'Przodkiem kota domowego jest kot nubijski; ze żbikiem koty jedynie się krzyżowały.', art: 'kot-domowy' },
  { s: 'Kocięta rodzą się ślepe.', v: true, e: 'Oczy otwierają się po 7–14 dniach.', art: 'zycie' },
  { s: 'Lwy i tygrysy mruczą tak jak kot domowy.', v: false, e: 'Wielkie koty ryczą, ale nie mruczą – mają inaczej zbudowane kości gnykowe.', art: 'kot-domowy' },
  { s: 'Kot mruczy zarówno przy wdechu, jak i przy wydechu.', v: true, e: 'U kotów mruczenie trwa przy wdechu i wydechu; u lisa tylko przy wydechu.', art: 'mowa-ciala' },
  { s: 'Koty mruczą wyłącznie wtedy, gdy są zadowolone.', v: false, e: 'Mruczą też, by się uspokoić w stresie, a nawet gdy odczuwają ból.', art: 'mowa-ciala' },
  { s: 'Machanie ogonem u kota oznacza radość, tak jak u psa.', v: false, e: 'U kota to zwykle sygnał zdenerwowania.', art: 'mowa-ciala' },
  { s: 'Pazury kota rosną przez całe życie.', v: true, e: 'Dlatego kot musi je ścierać, drapiąc.', art: 'zmysly' },
  { s: 'Wibrysy kota rosną tylko nad górną wargą.', v: false, e: 'Rosną też nad oczami, na policzkach i na wewnętrznej stronie przednich łap.', art: 'zmysly' },
  { s: 'Dorosły kot ma 30 zębów.', v: true, e: 'Kocię ma 26 zębów mlecznych, dorosły kot 30 stałych.', art: 'zmysly' },
  { s: 'Węglowodany są niezbędnym składnikiem diety kota.', v: false, e: 'Kot jest bezwzględnym mięsożercą; węglowodany nie są mu niezbędne.', art: 'opieka' },
  { s: 'Kocięta z jednego miotu mogą mieć różnych ojców.', v: true, e: 'Kotka w czasie rui może spotkać kilku kocurów.', art: 'zycie' },
  { s: 'Około połowa kotów na świecie to koty rasowe.', v: false, e: 'Rasowe jest tylko około 3% kotów.', art: 'rasy' },
  { s: 'FIFe to największa federacja felinologiczna na świecie.', v: true, e: 'Założona w 1949 roku; w Polsce reprezentuje ją Felis Polonia.', art: 'rasy' },
  { s: 'Światowy Dzień Kota przypada 17 lutego.', v: true, e: 'W Polsce obchodzony od 2006 roku.', art: 'kultura' },
  { s: 'Koty skutecznie likwidują plagi myszy i szczurów.', v: false, e: 'Według Wikipedii ich skuteczność jest niewielka – gryzonie głównie zmieniają trasy.', art: 'opieka' },
  { s: 'Kot syjamski ma niebieskie oczy.', v: true, e: 'Niebieskie oczy to jedna z cech syjama.' },
  { s: 'Kot birmański i kot burmski to dwie nazwy tej samej rasy.', v: false, e: 'To dwie różne rasy – birmański ma point i białe łapki, burmski jest jednolicie brązowy.' },
  { s: 'Maine Coon powstał z krzyżówki kota z szopem praczem.', v: false, e: 'To tylko legenda – taka krzyżówka jest genetycznie niemożliwa.' },
  { s: 'Sfinks kanadyjski jest kotem prawie bezwłosym.', v: true, e: 'Najwyżej ma delikatny meszek; skóra w dotyku przypomina zamsz.' },
  { s: 'Kot manx ma bardzo długi, puszysty ogon.', v: false, e: 'Manx słynie z braku ogona lub ogona szczątkowego.' },
  { s: 'Szkockie zwisłouchy rodzą się z zagiętymi uszami.', v: false, e: 'Uszy zaginają się dopiero po kilku tygodniach.' },
  { s: 'Kot rosyjski niebieski ma zielone oczy.', v: true, e: 'Zielone, migdałowe oczy to cecha rasy; żółtawe są wadą u dorosłych.' },
  { s: 'Kot bengalski unika wody.', v: false, e: 'Bengale lubią wodę i dobrze pływają.' },
  { s: 'Ragdoll jest odporny na ból.', v: false, e: 'To mit rozpowszechniany kiedyś w celach reklamowych.' },
  { s: 'Kot kartuski często miauczy, za to cicho mruczy.', v: false, e: 'Jest odwrotnie: miauczy rzadko, a mruczy bardzo głośno.' },
  { s: 'Japoński bobtail jest uważany w Japonii za kota przynoszącego szczęście.', v: true, e: 'Zwłaszcza trójkolorowy mi-ke; to kot z figurek maneki-neko.' }
];

// Krótkie ciekawostki na stronę startową.
var CIEKAWOSTKI = [
  { t: 'najstarszy znany kot, Creme Puff z Teksasu, przeżył 38 lat i 3 dni.', art: 'zycie' },
  { t: 'kot mruczy z częstotliwością od 25 do 150 Hz – zarówno przy wdechu, jak i przy wydechu.', art: 'mowa-ciala' },
  { t: 'tylko około 3% kotów na świecie to koty rasowe.', art: 'rasy' },
  { t: 'wielkie koty, takie jak lew, ryczą, ale nie potrafią mruczeć.', art: 'kot-domowy' },
  { t: 'koty śpią zwykle 12–16 godzin na dobę, a niektóre nawet 20.', art: 'zmysly' },
  { t: 'węch kota jest około czterech razy silniejszy od ludzkiego.', art: 'zmysly' },
  { t: 'kocięta kotów syjamskich rodzą się białe – kolor pojawia się z czasem, bo zależy od temperatury ciała.', art: 'umaszczenie' },
  { t: 'Lewis Carroll wzorował Kota z Cheshire na „uśmiechniętym” kocie brytyjskim.', art: null },
  { t: 'najstarszy dowód udomowienia kota to grób z Cypru sprzed ok. 7500 lat p.n.e.', art: 'kot-domowy' },
  { t: 'Światowy Dzień Kota w Polsce obchodzimy 17 lutego.', art: 'kultura' },
  { t: 'turecki van ma między pazurami fałd skóry działający jak błona pławna – i uwielbia pływać.', art: null },
  { t: 'machanie ogonem u kota oznacza zdenerwowanie, a nie radość jak u psa.', art: 'mowa-ciala' }
];
