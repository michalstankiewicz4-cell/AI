// Treść zakładki „Pomoc”. Każdy dział ma id (adres #pomoc/<id>) i listę `topics` — identyfikatorów, którymi
// odsyłają do niego ikony [?] w panelu (help(tekst, temat)). Pola ustawień odsyłają tematem „grupa.pole”.
//
// Bloki treści:
//   ['diagram']                  schemat przykładowego modelu z ponumerowanymi objaśnieniami (help/diagram.js)
//   ['p', tekst]                 akapit (może zawierać <b>, <i>, <code>)
//   ['steps', [[tytuł, opis], …]] ponumerowane kroki
//   ['list', [tekst, …]]          lista
//   ['ex', przed, po, opis?]      przykład „przed → po”
//   ['rule', idReguły, przykład]  przykład liczony na żywo przez regułę formatowania (zawsze zgodny z kodem)
//   ['table', [nagłówki], [[…], …]]  porównanie
//   ['code', tekst]               fragment pliku / formatu
//   ['tip', tekst]                wskazówka w ramce
//   ['link', idDziału, napis]     odnośnik do innego działu

import { RULES } from '../cleaner/rules.js';

const R = Object.fromEntries(RULES.map(r => [r.id, r]));
const ruleSection = (id, example, extra = []) => ({
  id: 'regula-' + id, group: 'Formatowanie', title: R[id].name, topics: ['cleaner.rule_' + id],
  body: [['p', R[id].desc], ['rule', id, example], ...extra],
});

export const SECTIONS = [
  { id: 'krok-po-kroku', group: 'Start', title: 'Krok po kroku', topics: ['start', 'pulpit'], body: [
    ['p', 'AI uczy się w dwóch etapach: najpierw <b>języka</b> (z dokumentów), potem <b>odpowiadania</b> (z rozmów wzorcowych). Dalej uczy się z rozmów w czacie, które poprawiasz.'],
    ['steps', [
      ['Research', 'Dodaj źródła dokumentów (strony www, API aktów prawnych Sejmu, inne API; gotowy katalog: UOKiK, UODO, KNF, ZUS, KIS, SAOS, Sejm, akty UE (Cellar), SN, portal orzeczeń sądów powszechnych, CBOSA oraz tekst ogólny – stenogramy Sejmu i Wikipedia) i sprawdzaj je: co nowe, co się zmieniło, czy dokument już masz. Nowe dokumenty pobierasz prosto do biblioteki. Ten krok jest opcjonalny – pliki możesz też wgrywać ręcznie.'],
      ['Dokumenty', 'Wgraj ustawy, kodeksy, orzeczenia, artykuły (Word, OpenDocument, RTF, PDF, skany i zdjęcia przez OCR, .txt, .md, .html) i dopisz do nich opis. Tekst ogólny (nie prawniczy) oznacz polem „tekst ogólny”. Każdy plik trafia do bazy z ikonką, nazwą i datą.'],
      ['Formatowanie', 'Każdy wgrany dokument jest od razu przerabiany na dane do nauki. Obejrzyj wynik i raport zmian, a potem zatwierdź albo odrzuć. Do nauki trafiają tylko zatwierdzone.'],
      ['Nauka', 'Sieć czyta zatwierdzone dokumenty i uczy się przewidywać dalszy ciąg tekstu. Tak poznaje słownictwo i budowę przepisów. Wynik to <b>model bazowy</b>, który pisze „po prawniczemu”, ale nie umie jeszcze odpowiadać na pytania. Tekst ogólny dochodzi do ustalonego udziału (domyślnie 20%).'],
      ['Rozmowy wzorcowe', 'Dopisz albo wczytaj z pliku przykłady: pytanie i poprawna odpowiedź. Im więcej i bardziej różnorodnych, tym lepiej.'],
      ['Dostrajanie', 'Model bazowy uczy się na rozmowach wzorcowych odpowiadać. Wynik to <b>model dostrojony</b>. Ustaw go jako aktywny.'],
      ['Czat', 'Rozmawiaj przez ikonę w prawym dolnym rogu. Oceniaj odpowiedzi: ✓ dobra, ✎ popraw, ✗ błędna.'],
      ['Historia rozmów', 'Rozmowy z dobrymi i poprawionymi odpowiedziami przenieś do rozmów wzorcowych. Potem wróć do kroku 6 (Dostrajanie) i dostrój ponownie. Ta pętla to <b>uczenie z rozmów</b>.'],
      ['Modele', 'Każda nauka zapisuje nową wersję modelu. Porównaj je, wybierz aktywny, zobacz budowę, pobierz plik albo opublikuj na GitHub.'],
    ]],
    ['p', '<b>Typowy przebieg z pakietem tematycznym</b> (np. Prawo pracy, Prawo bankowe i kredyty):'],
    ['steps', [
      ['Profil', 'Na Pulpicie wybierz albo utwórz profil dziedziny (szablon sieci „średnia” to dobry początek). Wszystko, co dodasz potem, należy do tego profilu.'],
      ['Pakiet', 'Research → pakiet: „Dodaj źródła pakietu”, „Pobierz akty pakietu”, „Pobierz hasła Wikipedii”. Orzeczenia pobierzesz ze źródeł SAOS. Pobieranie dzieje się w Twojej przeglądarce.'],
      ['Formatowanie', 'Zatwierdź dokumenty bez ostrzeżeń, resztę obejrzyj. Ważniejsze akty i orzeczenia możesz wysłać do zewnętrznego AI („Przygotuj dla AI”) i wczytać wynik. Sprawdź je w „Tabeli” i „Strukturze”.'],
      ['Nauka', 'Model bazowy na zatwierdzonych dokumentach profilu.'],
      ['Rozmowy', '„Dodaj pytania do rozmów wzorcowych” z pakietu i „Kazusy z orzeczeń” w Formatowaniu – uzupełnij odpowiedzi i sprawdź je w „Tabeli”.'],
      ['Dostrajanie i czat', 'Dostrój model, ustaw jako aktywny, rozmawiaj i poprawiaj odpowiedzi.'],
    ]],
    ['link', 'co-gdzie', 'Co jest w programie, a co w przeglądarce (i jak nie stracić pracy) →'],
    ['tip', 'Kroki 1–4 robisz rzadko (gdy przybywa dokumentów). Kroki 5–8 powtarzasz często: to codzienne douczanie. Kolory w menu: fioletowy – dokumenty, formatowanie i nauka; zielony – rozmowy wzorcowe i dostrajanie. Gdy coś nie działa, zajrzyj do Logów: tam widać, kiedy i przy czym pojawił się błąd.'],
  ] },
  { id: 'profile', group: 'Start', title: 'Profile: jedna dziedzina, osobny przebieg', topics: ['profile'], body: [
    ['p', '<b>Profil</b> to osobny przebieg pracy dla jednej dziedziny (np. „Prawo pracy”) na <b>wspólnej bibliotece</b>. Wybierasz go na Pulpicie; nazwa wybranego profilu jest w górnym pasku. „Wszystkie profile” = cała biblioteka, wszystkie rozmowy i modele.'],
    ['table', ['Profil ma', 'Co to znaczy'], [
      ['kategorie dokumentów', 'do profilu należą dokumenty z choć jedną z tych kategorii (i tekst ogólny, jeśli zaznaczysz); nowe dokumenty dodane przy wybranym profilu dostają jego kategorie same'],
      ['szablon sieci', 'gotowa budowa jeszcze niewyuczonej sieci: mała (ok. 1 mln parametrów), średnia (3–4 mln), duża (7–8 mln) – z liczbą kroków nauki'],
      ['własne ustawienia nauki i dostrajania', 'przełączenie profilu zapamiętuje je i wczytuje ustawienia wybranego'],
      ['własne modele i aktywny model', 'model zapisuje się w profilu, w którym powstał; czat odpowiada aktywnym modelem profilu'],
    ]],
    ['table', ['Zakładka przy wybranym profilu', ''], [
      ['Dokumenty, Formatowanie', 'tylko dokumenty profilu (pasek „Profil: …” z przyciskiem „Pokaż wszystko”)'],
      ['Nauka', 'uczy się tylko na zatwierdzonych dokumentach profilu, z ustawieniami profilu'],
      ['Rozmowy wzorcowe, Dostrajanie', 'rozmowy z kategoriami profilu i rozmowy bez kategorii (wspólne); nowe rozmowy dostają kategorie profilu'],
      ['Modele', 'modele profilu („Pokaż wszystko” – wszystkie)'],
      ['Research', 'bez zmian; pobrane dokumenty dostają kategorie profilu'],
    ]],
    ['steps', [
      ['Nowy profil', 'Pulpit → „Nowy profil”: nazwa, kategorie (np. „Prawo pracy” z pakietu), szablon sieci.'],
      ['Dane', 'Research → pakiet, Dokumenty, Formatowanie – wszystko w profilu.'],
      ['Nauka i dostrajanie', 'jak zwykle; model trafia do profilu i staje się jego aktywnym modelem po „Ustaw jako aktywny”.'],
      ['Inny profil', 'wybór na Pulpicie przełącza ustawienia, listy i model w czacie.'],
    ]],
    ['tip', 'Ten sam dokument może należeć do kilku profili (wystarczy, że ma kategorie obu) – nie trzeba go kopiować. Usunięcie profilu nie usuwa dokumentów, rozmów ani modeli.'],
  ] },
  { id: 'panel', group: 'Start', title: 'Panel: menu, pulpit, kolory, czat, motyw', topics: ['panel', 'menu', 'motyw', 'kolory'], body: [
    ['table', ['Element', 'Co to'], [
      ['Pulpit', 'kafelki kroków 1–7 ze stanem (ile źródeł, dokumentów, modeli, rozmów do oceny) i przyciskiem do danego kroku'],
      ['Menu po lewej', 'zakładki w kolejności pracy; kropka przy „Nauce” albo „Dostrajaniu” oznacza, że trwa'],
      ['Kolory', 'fioletowy – Dokumenty, Formatowanie, Nauka (nauka języka); zielony – Rozmowy wzorcowe, Dostrajanie (nauka odpowiadania); reszta bez koloru'],
      ['Ikona czatu', 'prawy dolny róg, na każdej zakładce; odpowiada aktywny model'],
      ['☾ / ☀', 'przełącznik dzień/noc w górnym pasku, zapamiętany w przeglądarce'],
      ['[?]', 'krótki dymek; kliknięcie otwiera odpowiedni dział tej Pomocy'],
      ['Logi', 'pod Ustawieniami: co i kiedy się działo, błędy na czerwono'],
    ]],
    ['p', 'Adres strony pokazuje zakładkę (np. <code>#nauka</code>, <code>#pomoc/logi</code>), więc można go zapisać w zakładkach przeglądarki albo komuś wysłać.'],
  ] },
  { id: 'co-gdzie', group: 'Start', title: 'Co jest w programie, a co w przeglądarce', topics: ['co-gdzie', 'reset', 'kopia'], body: [
    ['p', 'Ważne rozróżnienie: część rzeczy jest wbudowana w <b>program</b> (przychodzi z każdą wersją ze strony), a część powstaje dopiero <b>w Twojej przeglądarce</b>, gdy klikasz, pobierasz i wgrywasz.'],
    ['table', ['Gdzie', 'Co tam jest', 'Kiedy znika'], [
      ['Program (strona na GitHub Pages)', 'katalog znanych źródeł, wbudowane pakiety (listy aktów z numerami ELI, haseł Wikipedii, źródeł i typowych pytań), reguły formatowania, domyślna instrukcja dla zewnętrznego AI, Pomoc', 'nigdy – reset i czyszczenie przeglądarki tego nie ruszają'],
      ['Baza w przeglądarce (IndexedDB)', 'dodane źródła, pobrane i wgrane dokumenty, formatowanie, zatwierdzenia, licencje, wersje od AI, rozmowy wzorcowe, historia czatu, modele, profile, własne pakiety, grupy kategorii, ustawienia, logi', 'po „Resetuj wszystko” albo po wyczyszczeniu danych strony w przeglądarce; inna przeglądarka lub komputer ma własną, pustą bazę'],
      ['Pamięć przeglądarki (localStorage)', 'token GitHub, motyw dzień/noc', 'przy wyczyszczeniu danych strony („Resetuj wszystko” ich nie usuwa)'],
      ['Repozytorium na GitHub (data/, models/)', 'tylko to, co sam opublikujesz z zaznaczonymi checkboxami', 'gdy usuniesz to w repo'],
    ]],
    ['p', 'Wbudowany pakiet to więc „przepis”: wie, <b>co</b> pobrać i jak to oznaczyć. Same teksty pobierasz przyciskami pakietu, bo pobieranie z Dziennika Ustaw, SAOS i Wikipedii działa tylko z Twojej przeglądarki. Po resecie wystarczy kliknąć je ponownie – źródła i akty wrócą, ale własne pliki, poprawki, zatwierdzenia i wersje od AI trzeba odtworzyć.'],
    ['steps', [
      ['Kopia w pliku', 'Ustawienia → „Zapisz dane do pliku” – wszystko w jednym .json. Przywracasz przez „Wczytaj dane z pliku”. Najprostsze, prywatne.'],
      ['Kopia na GitHub', 'Publikacja z zaznaczonymi danymi; przywracasz przez „Wczytaj z GitHub”. Repozytorium jest publiczne – dokumenty i rozmowy zobaczy każdy.'],
      ['Przed resetem', 'Zawsze najpierw kopia w pliku. Reset pokazuje, ile czego usunie, i nie da się go cofnąć.'],
    ]],
    ['link', 'dane-w-przegladarce', 'Dane w tej przeglądarce i „Resetuj wszystko” →'],
  ] },
  { id: 'czeste-pytania', group: 'Start', title: 'Częste pytania', topics: ['czeste-pytania', 'faq'], body: [
    ['table', ['Pytanie', 'Odpowiedź'], [
      ['Zresetowałem wszystko i zniknęły dokumenty. Jak je przywrócić?', 'Z pliku z danymi („Wczytaj dane z pliku”) albo z GitHub, jeśli były opublikowane. Inaczej: dokumenty z pakietów pobierz ponownie przyciskami pakietu, własne pliki wgraj jeszcze raz. Zob. „Co jest w programie, a co w przeglądarce”.'],
      ['Skąd w rozmowach wzorcowych wzięły się rozmowy, których nie pamiętam?', 'Pochodzenie widać na plakietce przy rozmowie: <b>ręcznie</b> (wpisana lub wklejona), <b>plik</b> (wczytana z pliku), <b>czat</b> (z historii rozmów), <b>pakiet</b> (typowe pytanie z pakietu), <b>kazus</b> (z orzeczenia). Program sam niczego nie dopisuje.'],
      ['Czy dane do nauki nie powinny być w bazie z tabelami?', 'Są – w bazie przeglądarki, w osobnych magazynach na dokumenty, rozmowy, źródła i modele. Sieć i tak uczy się na ciągłym tekście, więc liczy się czystość tekstu, nie format zapisu. Do sprawdzania poprawności służy widok „Tabela” w Formatowaniu.'],
      ['Czy po zmianie formatu danych trzeba przebudować model?', 'Nie, dopóki nic nie jest wyuczone. Format (np. Markdown z „###”) ustal przed pierwszą nauką: słownik powstaje ze znaków przy nauce, a model wyuczony na jednym formacie słabiej radzi sobie z innym.'],
      ['Czy model udźwignie wszystkie źródła?', 'Mała sieć ma ograniczoną pojemność: lepiej jedna dziedzina dobrze niż wszystko po trochu. Do tego służą profile – osobny przebieg (i model) na dziedzinę na wspólnej bibliotece.'],
      ['Czy mogę przechodzić po menu w trakcie nauki lub dostrajania?', 'Tak. Liczy się w tle w otwartej karcie (kropka przy zakładce). Nie zamykaj tylko karty.'],
      ['Czy AI może samo sprawdzać źródła i się douczać?', 'Nie – tak zostało ustalone. Źródła sprawdzasz i pobierasz przyciskami, a każdą zmianę w danych do nauki zatwierdzasz sam.'],
      ['Czy treść od innego AI (np. GPT) nadaje się do rozmów wzorcowych?', 'Może, ale sprawdź ją z przepisami – modele językowe mylą się w terminach i numerach artykułów. Odnośniki do artykułów sprawdzi „Tabela” (zły odnośnik), o ile akt jest w bibliotece.'],
    ]],
  ] },
  { id: 'porownanie-etapow', group: 'Start', title: 'Rozmowa wzorcowa a dostrajanie (i nauka)', topics: ['etapy'], body: [
    ['p', '<b>Rozmowa wzorcowa to dane, dostrajanie to proces.</b> Tak samo dokument to dane, a nauka to proces.'],
    ['table', ['', 'Dane (co dajesz)', 'Proces (co robi sieć)', 'Wynik'], [
      ['Etap 1', 'Dokumenty (po formatowaniu)', 'Nauka', 'model bazowy: zna język prawny'],
      ['Etap 2', 'Rozmowy wzorcowe', 'Dostrajanie', 'model dostrojony: umie odpowiadać'],
    ]],
    ['p', 'Porównanie ze szkołą: dokumenty to podręcznik, a nauka to czytanie podręcznika. Rozmowy wzorcowe to zbiór zadań z rozwiązaniami, a dostrajanie to przerabianie tego zbioru. Dopisanie zadania do zbioru niczego jeszcze nie uczy; sieć nauczy się go dopiero przy następnym dostrajaniu.'],
    ['ex', 'Rozmowa wzorcowa (dane):\nTy: Ile wynosi podstawowy termin przedawnienia?\nAI: Sześć lat.', 'Dostrajanie (proces):\nsieć setki razy próbuje przewidzieć słowa odpowiedzi „Sześć lat.” i poprawia swoje wagi, aż zacznie tak odpowiadać.'],
  ] },

  { id: 'research', group: 'Dane', title: 'Research: źródła dokumentów', topics: ['research', 'research-zrodla', 'research-adres', 'research-zmiany', 'cors'], body: [
    ['p', 'Zakładka „Research” (przed Dokumentami) zbiera <b>źródła</b> dokumentów i sprawdza je. Źródło to strona www z dokumentami (np. strona sądu, serwisu z przepisami), API aktów prawnych Sejmu (ELI), inne API zwracające JSON (np. SAOS), stenogramy Sejmu albo Wikipedia. Źródło oznaczone jako <b>ogólny</b> daje tekst ogólny (zob. „Tekst ogólny”).'],
    ['table', ['Funkcja', 'Co robi'], [
      ['Czy dokument był już pobrany?', 'wklejasz adres; panel szuka go w bibliotece po adresie, a jeśli nie znajdzie – pobiera plik i porównuje treść (ten sam tekst pod innym adresem albo inną nazwą też zostanie rozpoznany)'],
      ['Sprawdź (strona www)', 'czy strona działa (czas odpowiedzi), czy zmieniła się od poprzedniego sprawdzenia, jakie dokumenty są na niej podlinkowane (PDF, Word, HTML…) i które z nich już masz'],
      ['Sprawdź (API ELI)', 'czy API działa, ile aktów jest w wybranych latach, które są nowe (nie ma ich w bibliotece), a które zmieniły się od pobrania'],
      ['Pobierz', 'pobiera dokument, odczytuje go (także PDF/OCR) i dodaje do biblioteki z adresem źródła; dalej jak zwykle: Formatowanie → zatwierdzenie'],
      ['Dokumenty z adresem źródła', '„Sprawdź zmiany u źródła” pobiera je jeszcze raz i porównuje treść; zmieniony możesz dodać jako nową wersję'],
      ['Domeny z dokumentów', 'adresy źródła wpisane przy dokumentach, których nie ma na liście źródeł – jednym kliknięciem dodasz je jako źródło'],
      ['Sprawdź (API JSON)', 'dla innych API zwracających JSON (np. SAOS, API Sejmu): czy działa, czas odpowiedzi, ile ma pozycji (i ile wszystkich), pierwsze pozycje i czy odpowiedź zmieniła się od poprzedniego sprawdzenia'],
    ]],
    ['p', '<b>Znane źródła.</b> Panel ma wbudowany katalog oficjalnych źródeł – dodajesz je przyciskiem „Dodaj” albo „Dodaj wszystkie”; po dodaniu znikają z katalogu, a ich ustawienia zmienisz w „Edytuj”.'],
    ['table', ['Źródło', 'Rodzaj', 'Co zawiera'], [
      ['Dziennik Ustaw, Monitor Polski', 'API ELI Sejmu', 'akty prawne z datą ostatniej zmiany'],
      ['UOKiK', 'strona www', 'decyzje Prezesa UOKiK (konkurencja, konsumenci)'],
      ['UODO', 'strona www', 'decyzje Prezesa UODO (RODO)'],
      ['KNF', 'strona www', 'rekomendacje dla banków, Dziennik Urzędowy KNF'],
      ['ZUS', 'strona www', 'interpretacje (BIP) – strona z wyszukiwarką, linków może być mało'],
      ['KIS (EUREKA)', 'strona www', 'interpretacje podatkowe – wyszukiwarka, linków może być mało'],
      ['SAOS', 'API (JSON)', 'orzeczenia sądów powszechnych, SN, TK, KIO'],
      ['Sejm – druki', 'API (JSON)', 'projekty ustaw i druki Sejmu X kadencji, najnowsze najpierw'],
      ['Sejm – procesy legislacyjne', 'API (JSON)', 'przebieg prac nad projektami ustaw'],
      ['Sejm – interpelacje', 'API (JSON)', 'pytania posłów i odpowiedzi ministrów (często z wykładnią przepisów)'],
      ['Sejm – stenogramy (ogólny)', 'stenogramy Sejmu', 'PDF stenogramu każdego dnia posiedzenia, najnowsze najpierw; pobierane jako tekst ogólny'],
      ['Wikipedia (ogólny)', 'Wikipedia', 'losowe dłuższe artykuły (bez zalążków), pobierane jako tekst ogólny; licencja CC BY-SA 4.0'],
    ]],
    ['p', 'Ten sam dokument wgrany drugi raz w <b>Dokumentach</b> też zostanie rozpoznany (po identycznej treści) – panel zapyta, czy dodać go mimo to.'],
    ['p', '<b>Ograniczenie przeglądarki (CORS).</b> Panel działa w przeglądarce, a przeglądarka może pobrać plik z innego serwisu tylko wtedy, gdy ten serwis na to pozwala. Wiele stron urzędowych nie pozwala – wtedy sprawdzenie pokaże „niedostępne / CORS”.'],
    ['table', ['Wynik sprawdzenia', 'Znaczenie', 'Co zrobić'], [
      ['działa', 'serwis odpowiedział i pozwala na pobieranie', 'można sprawdzać i pobierać z panelu'],
      ['błąd (kod)', 'serwis odpowiedział błędem, np. 404 – zły adres, 500 – awaria', 'sprawdź adres albo spróbuj później'],
      ['niedostępne / CORS', 'serwis nie pozwala pobierać danych z innej strony albo nie ma połączenia', 'pobierz plik ręcznie (w przeglądarce) i wgraj w Dokumentach, wpisując adres źródła'],
    ]],
  ] },
  { id: 'kategorie', group: 'Dane', title: 'Kategorie dokumentów (plakietki)', topics: ['kategorie'], body: [
    ['p', 'Każdy dokument może mieć dowolne kategorie – plakietki pod opisem w Dokumentach. Po kategoriach filtrujesz Dokumenty i Formatowanie: kliknij kategorię nad listą; kilka zaznaczonych = dokumenty, które mają je wszystkie.'],
    ['table', ['Kategoria', 'Skąd'], [
      ['akt prawny', 'dokument pobrany z API ELI (Dziennik Ustaw, Monitor Polski)'],
      ['orzeczenie', 'orzeczenie pobrane z SAOS'],
      ['Wikipedia', 'hasło z Wikipedii'],
      ['stenogram Sejmu', 'stenogram dnia posiedzenia'],
      ['nazwa pakietu (np. Prawo pracy)', 'wszystko pobrane z pakietu tematycznego'],
      ['kategorie źródła', 'wpisane w „Edytuj” przy źródle w Researchu – dostaje je każdy dokument z tego źródła'],
      ['<b>nieaktualny</b> (czerwona)', 'sama, gdy pobierzesz nowszą wersję tego samego aktu albo nowszy tekst jednolity; możesz ją też dodać ręcznie (podobnie „stary”)'],
    ]],
    ['p', 'Dopisanie: pole „+ kategoria” przy dokumencie (Enter), podpowiada kategorie z grup i już używane. Usunięcie: „×” na plakietce.'],
    ['p', '<b>Grupy kategorii.</b> Kategorie są zebrane w grupy, każda w swoim kolorze – w filtrze każda grupa ma swój wiersz. Domyślnie:'],
    ['table', ['Grupa (kolor)', 'Kategorie'], [
      ['Rodzaj dokumentu (niebieski)', 'akt prawny, orzeczenie, wyrok, uchwała, interpretacja, decyzja, rekomendacja, komentarz, umowa, wzór pisma, Wikipedia, stenogram Sejmu'],
      ['Dziedzina (fioletowy)', 'Prawo pracy, Prawo bankowe i kredyty, Prawo cywilne, kredyty walutowe (CHF), sankcja kredytu darmowego, zwrot prowizji'],
      ['Źródło (turkusowy)', 'Dziennik Ustaw, Monitor Polski, KNF, SAOS, UOKiK, Rzecznik Finansowy, TSUE, Sąd Najwyższy'],
      ['Stan (czerwony)', 'nieaktualny, stary, do przejrzenia, sformatowany przez AI'],
      ['Inne (szary)', 'każda kategoria spoza grup'],
    ]],
    ['p', 'Przycisk <b>Grupy kategorii</b> (pod filtrem) otwiera edycję: nazwa i kolor grupy, jej kategorie (po przecinku), „Dodaj grupę”, „Usuń grupę”, a kategorie z dokumentów bez grupy przypiszesz jednym kliknięciem. „Przywróć domyślne” wraca do grup z panelu. Grupy są w pliku z danymi i w publikacji na GitHub.'],
    ['tip', 'Dokument „nieaktualny” dalej jest w nauce, jeśli jest zatwierdzony – wyłącz go w Formatowaniu („używaj w nauce”) albo odrzuć. W czacie fragmenty z nieaktualnych dokumentów mają mniejszą wagę i czerwoną plakietkę.'],
  ] },
  { id: 'plik-z-danymi', group: 'Ustawienia', title: 'Dane w pliku (przeniesienie, kopia zapasowa)', topics: ['plik-z-danymi'], body: [
    ['p', 'Ustawienia → „Dane w tej przeglądarce” → <b>Zapisz dane do pliku</b>: wybierasz części (ustawienia, dokumenty, rozmowy wzorcowe, historia rozmów, źródła Researchu, własne pakiety) i dostajesz jeden plik .json. <b>Wczytaj dane z pliku</b> w innej przeglądarce albo na innym komputerze dodaje brakujące rekordy (albo zastępuje istniejące o tym samym id).'],
    ['p', 'To ta sama zawartość co publikacja danych na GitHub, tylko bez repozytorium – plik zostaje u Ciebie, więc nadaje się też do danych, których nie chcesz publikować. Token GitHub nie trafia do pliku. Modele zapisujesz osobno („Pobierz plik” w zakładce Modele).'],
  ] },
  { id: 'tabela', group: 'Dane', title: 'Tabela: przepisy i rozmowy w wierszach', topics: ['tabela'], body: [
    ['p', 'Formatowanie → „Tabela” pokazuje dane do nauki w wierszach, żeby łatwo było je przejrzeć i sprawdzić. Dwa widoki: <b>Przepisy</b> – każdy paragraf albo ustęp z aktów z bieżącej listy (akty z co najmniej 3 artykułami), oraz <b>Rozmowy wzorcowe</b> – pierwsze pytanie i odpowiedź każdej rozmowy z bieżącego profilu.'],
    ['steps', ['Kliknij nagłówek kolumny, aby posortować (drugi raz – odwrotnie). Numery artykułów są porównywane jak liczby.', 'Wpisz słowo w „Szukaj w tabeli…” albo wybierz problem z listy, np. „Z problemami”.', 'Kliknij wiersz: przepis otwiera się w „Strukturze”, rozmowa – w oknie edycji.']],
    ['table', ['Problem', 'Kiedy'], [
      ['pusty tekst', 'przepis bez treści po numerze albo rozmowa z pustym pytaniem lub odpowiedzią'],
      ['duplikat', 'ten sam tekst (bez wielkości liter i spacji) w innym wierszu – w podpowiedzi lista, gdzie jeszcze'],
      ['brak licencji', 'dokument nie ma wpisanej licencji (Dokumenty → Licencja); dotyczy przepisów'],
      ['zły odnośnik', 'odnośnik do artykułu, którego nie ma w akcie z biblioteki; odnośniki do aktów spoza biblioteki nie są błędem']]],
    ['tip', 'Wiersze z problemem mają żółte tło, pusta komórka albo brak licencji – czerwone. Tabela niczego nie zmienia sama: poprawki robisz w dokumencie (Dokumenty, Formatowanie, wersja od AI) albo w rozmowie.'],
  ] },
  { id: 'struktura', group: 'Dane', title: 'Struktura aktów i powiązania przepisów', topics: ['struktura', 'jsonl'], body: [
    ['p', 'Panel rozpoznaje w tekście aktu artykuły („Art. 5.”, także „### Art. 5.” w Markdown od AI), paragrafy („§ 1.”), ustępy („1.”) i rozdziały. Akt z co najmniej 3 artykułami ma w Formatowaniu przycisk <b>Struktura</b>.'],
    ['table', ['Element', 'Co daje'], [
      ['Spis artykułów', 'z rozdziałami i wyszukiwaniem (numer albo słowo)'],
      ['Treść artykułu', 'odnośniki typu „art. 69 ust. 1 Prawa bankowego”, „art. 385¹ k.c.”, „art. 5 § 2” są klikalne – prowadzą do przepisu w tym samym albo innym akcie z biblioteki; „← Wstecz” wraca'],
      ['Cytowany przez', 'przepisy z biblioteki, które odsyłają do tego artykułu (prosty graf powiązań)'],
      ['Pobierz JSONL / Eksport JSONL', 'jeden przepis w linii: akt, skrót, ELI, stan prawny, rozdział, artykuł, paragraf/ustęp, podpis (np. „art. 45 ust. 1 u.k.k.”), tekst, odnośniki, kategorie'],
    ]],
    ['p', 'Rozpoznawane skróty: k.c., k.p.c., k.p., k.k., pr. bank., u.k.k. (kredyt konsumencki), u.k.h. (kredyt hipoteczny), u.r.f. (Rzecznik Finansowy), u.o.k.k., RODO. Odnośnik do aktu, którego nie ma w bibliotece, jest szary.'],
    ['p', 'W czacie fragmenty „Z biblioteki” z aktów mają podpis przepisu (np. „art. 385¹ k.c. – Kodeks cywilny”); kliknięcie otwiera ten artykuł w strukturze.'],
    ['tip', 'Najlepiej działa na aktach sformatowanych przez zewnętrzne AI (każdy artykuł w osobnej linii). JSONL to format dla innych narzędzi i większych modeli – nasza mała sieć uczy się na zwykłym tekście.'],
  ] },
  { id: 'licencje', group: 'Dane', title: 'Licencje treści (komentarze, doktryna)', topics: ['licencje'], body: [
    ['p', 'Akty prawne, orzeczenia i stenogramy to dokumenty urzędowe – nie podlegają prawu autorskiemu (art. 4 ustawy o prawie autorskim). Wikipedia jest na licencji CC BY-SA 4.0. Te licencje panel wpisuje sam.'],
    ['p', 'Komentarze, doktryna i artykuły prawnicze są zwykle chronione. Repozytorium jest publiczne, więc publikować można tylko własne opracowania albo teksty na wolnej licencji (CC0, CC BY, CC BY-SA, domena publiczna).'],
    ['steps', [
      ['Oznacz', 'Dokumenty → kategoria „komentarz”, „doktryna” albo „artykuł”.'],
      ['Wpisz licencję', 'pole „Licencja treści” pod adresem źródła (podpowiada wolne licencje). Bez wolnej licencji przy dokumencie jest czerwona plakietka „licencja?”.'],
      ['Publikacja', 'gdy zaznaczysz „Dokumenty”, okno publikacji wymienia dokumenty bez wolnej licencji. Uczyć się na nich w przeglądarce możesz – nie wysyłaj ich na GitHub.'],
    ]],
  ] },
  { id: 'pytania-pakietu', group: 'Rozmowa', title: 'Pytania z pakietu i kazusy (do uzupełnienia)', topics: ['pytania-pakietu', 'kazusy'], body: [
    ['p', '<b>Kazusy z orzeczeń.</b> Orzeczenie podzielone na części „Stan faktyczny”, „Analiza prawna” i „Rozstrzygnięcie” (tak formatuje je domyślna instrukcja dla zewnętrznego AI) zamienisz w Formatowaniu na rozmowę wzorcową: „Kazus do rozmów wzorcowych” przy dokumencie albo „Kazusy z orzeczeń” dla całej listy. Pytanie = stan faktyczny, odpowiedź = rozstrzygnięcie z uzasadnieniem (skrócone do „Najdłuższej odpowiedzi wzorcowej”). Uczy to dopasowywania faktów do przepisów (subsumpcji). Kazus jest „do uzupełnienia” – sprawdź go i popraw, zanim trafi do dostrajania.'],
    ['p', 'Pakiet może mieć listę typowych pytań zadawanych potocznie („Ile dni urlopu mi przysługuje?”). Przycisk „Dodaj pytania do rozmów wzorcowych” tworzy z nich <b>szkielety</b>: pytanie bez odpowiedzi, z plakietką „do uzupełnienia”.'],
    ['steps', [
      ['Znajdź', 'Rozmowy wzorcowe → zaznacz „tylko do uzupełnienia”.'],
      ['Uzupełnij', 'Przycisk „Uzupełnij”, dopisz odpowiedź (najlepiej z przepisem, który ją uzasadnia) i zapisz.'],
      ['Dostrajanie', 'Uzupełniona rozmowa sama włącza się do dostrajania; szkielety bez odpowiedzi są pomijane.'],
    ]],
    ['tip', 'Pytanie, które już jest w zestawie (to samo brzmienie), nie zostanie dodane drugi raz.'],
  ] },
  { id: 'wyszukiwanie', group: 'Rozmowa', title: 'Wyszukiwanie w bibliotece', topics: ['wyszukiwanie', 'chat.refs'], body: [
    ['p', 'Mały model pisze stylem przepisów, ale liczby, terminy i numery artykułów może pomylić. Dlatego czat szuka w bibliotece fragmentów pasujących do pytania i pokazuje je pod odpowiedzią – „Z biblioteki”. Wiedza jest wtedy w dokumentach, a nie tylko w wagach sieci, więc liczba dokumentów przestaje ograniczać to, co czat może pokazać.'],
    ['table', ['', ''], [
      ['skąd', 'tylko dokumenty zatwierdzone i używane w nauce'],
      ['jak', 'BM25: liczy, ile rzadkich słów z pytania jest we fragmencie; odmiany słowa (pierwsze 6 liter) liczą się razem'],
      ['wagi', 'tekst ogólny 70%, dokument „nieaktualny” 30%'],
      ['fragment', 'akapity łączone do ok. 700 znaków; „Art.” i „§” zaczynają nowy akapit'],
    ]],
    ['ex', 'Ile dni urlopu mi przysługuje?', 'Z biblioteki: Kodeks pracy – „Art. 154. § 1. Wymiar urlopu wynosi: 1) 20 dni – jeżeli pracownik jest zatrudniony krócej niż 10 lat; 2) 26 dni…”', 'odpowiedź modelu + dokładny przepis pod spodem'],
  ] },
  { id: 'dla-ai', group: 'Dane', title: 'Ostateczne formatowanie przez zewnętrzne AI', topics: ['dla-ai', 'ai.prompt', 'ai.partChars'], body: [
    ['p', 'Reguły formatowania czyszczą tekst, ale nie odtworzą struktury aktu ani nie podzielą wyroku na części. To może zrobić duży model AI (np. Claude). Panel przygotowuje dla niego plik i wczytuje wynik – nie łączy się z AI sam.'],
    ['steps', [
      ['Wybierz dokumenty', 'Formatowanie → ustaw filtr (status, kategorie, profil) tak, żeby na liście były dokumenty do poprawy.'],
      ['Przygotuj dla AI', 'Plik .md: instrukcja (prompt systemowy) + dokumenty między znacznikami === DOKUMENT id === … === KONIEC id ===. Długie zestawy dzielą się na części.'],
      ['Wklej do AI', 'Wklej plik (albo każdą część) do rozmowy z AI i poproś o wykonanie instrukcji.'],
      ['Wczytaj wynik od AI', 'Wklej odpowiedź albo wczytaj ją z pliku. Panel rozpoznaje dokumenty po znacznikach i podmienia tekst do nauki.'],
      ['Sprawdź i zatwierdź', 'Dokument wraca do sprawdzenia z kategorią „sformatowany przez AI”. Porównaj z oryginałem („Pokaż przed formatowaniem”) i zatwierdź.'],
    ]],
    ['p', '<b>Instrukcja</b> (w „Przygotowanie dla zewnętrznego AI” na górze Formatowania) jest do edycji. Domyślna każe: nie zmieniać brzmienia przepisów i cytatów, zapisać akt w Markdown z hierarchią (# akt, ## rozdział, ### Art., #### § / ust.), dodać metadane (akt, publikator, stan prawny, rodzaj), podzielić orzeczenia na stan faktyczny, analizę prawną i rozstrzygnięcie oraz zwrócić te same znaczniki.'],
    ['tip', 'Wersja od AI ma pierwszeństwo także po „Formatuj ponownie”. „Usuń wersję od AI” przywraca tekst z reguł formatowania. AI może się pomylić – zawsze porównaj z oryginałem przed zatwierdzeniem.'],
  ] },
  { id: 'pakiety', group: 'Dane', title: 'Pakiety tematyczne', topics: ['pakiety'], body: [
    ['p', 'Pakiet to gotowy zestaw do jednej dziedziny prawa, na dole zakładki Research. Wbudowane: <b>Prawo pracy</b> oraz <b>Prawo bankowe i kredyty</b> (Kodeks cywilny, Prawo bankowe, kredyt konsumencki i hipoteczny, KPC, Rzecznik Finansowy; nowe akty z Dziennika Ustaw i Monitora Polskiego, rekomendacje i Dziennik Urzędowy KNF, orzeczenia z SAOS o kredytach CHF, sankcji kredytu darmowego i zwrocie prowizji). Każdy pakiet ma trzy części, każdą uruchamiasz osobnym przyciskiem:'],
    ['table', ['Przycisk', 'Co robi'], [
      ['Dodaj źródła pakietu', 'dodaje do listy źródła dziedziny, np. nowe akty z Dziennika Ustaw z filtrem tytułów, orzeczenia z SAOS powołujące Kodeks pracy, interpretacje ZUS'],
      ['Pobierz akty pakietu', 'pobiera do biblioteki akty po identyfikatorze ELI (np. Kodeks pracy – tekst jednolity). Najpierw sprawdza tytuł: jeśli nie zawiera oczekiwanego słowa, akt jest pomijany (ochrona przed pomyłką w numerze)'],
      ['Pobierz hasła Wikipedii', 'pobiera hasła z dziedziny (np. „Urlop wypoczynkowy”, „Mobbing”) jako <b>tekst ogólny</b>, z licencją CC BY-SA 4.0 w opisie'],
    ]],
    ['p', 'Przy każdej pozycji widać wynik: <b>dodano</b>, <b>już jest</b>, <b>nowa wersja</b> (akt zmieniony w API), <b>pominięto – inny tytuł</b>, <b>brak takiego artykułu</b> albo <b>błąd</b>. Już pobrane są pomijane, więc pakiet można uruchamiać wielokrotnie – np. co jakiś czas, żeby dociągnąć nowe wersje. Wszystko trafia też do Logów.'],
    ['steps', [
      ['Dodaj źródła i pobierz', 'Trzy przyciski pakietu – wszystko ląduje w Dokumentach.'],
      ['Formatowanie', 'Dokumenty są już sformatowane; „Zatwierdź bez ostrzeżeń”, resztę obejrzyj.'],
      ['Nauka', 'Hasła Wikipedii idą jako tekst ogólny – do ustalonego udziału (domyślnie 20%).'],
    ]],
    ['p', '<b>Sprawdź nowe teksty jednolite</b> przegląda wykazy Dziennika Ustaw z ostatnich 5 lat i szuka obwieszczeń „…jednolitego tekstu…” dla aktów z pakietu, ogłoszonych po wersji z pakietu. „Pobierz i podmień w pakiecie” pobiera nowy tekst, podmienia numer w pakiecie, a starą wersję w bibliotece oznacza jako <b>nieaktualny</b>.'],
    ['p', '<b>Typowe pytania</b>: „Dodaj pytania do rozmów wzorcowych” tworzy szkielety rozmów do uzupełnienia (zob. „Pytania z pakietu”).'],
    ['table', ['Własne pakiety', ''], [
      ['Nowy pakiet', 'nazwa, opis, źródła wybrane z listy Researchu, akty (jeden w linii: <code>ELI | słowo z tytułu | opis | fraza tekstu jednolitego</code>), hasła Wikipedii, typowe pytania'],
      ['Edytuj pakiet', 'także wbudowanego – zmieniona kopia zastępuje go; „Przywróć wbudowany” cofa zmiany'],
      ['Zapisz pakiet do pliku / Wczytaj pakiet z pliku', 'wymiana pakietów między przeglądarkami i osobami (plik .json)'],
    ]],
  ] },
  { id: 'katalog-tj', group: 'Dane', title: 'Pakiety z katalogu tekstów jednolitych', topics: ['katalog-tj', 'research.catalogUrl'], body: [
    ['p', '<b>Katalog tekstów jednolitych</b> to lista obowiązujących tekstów jednolitych dla 15 dziedzin prawa (DR-01 … DR-15, łącznie ok. 3 tys. aktów) z numerami Dziennika Ustaw i zmianami ogłoszonymi po każdym tekście jednolitym. Panel bierze z niego tylko te dane.'],
    ['steps', [
      ['Otwórz', 'Research → Pakiety tematyczne → „Pakiet z katalogu t.j.”. Panel wczytuje listę dziedzin.'],
      ['Wybierz dziedzinę', 'Np. „DR-04 Prawo pracy, ZUS i świadczenia”. Podgląd pokazuje akty z numerami t.j. i liczbą zmian po t.j.'],
      ['Akty główne czy wszystkie', '„Tylko akty główne” = najważniejsze akty dziedziny oznaczone w katalogu (kodeksy, kluczowe ustawy; zwykle 10–45). „Wszystkie” to cały katalog dziedziny – często kilkaset aktów, za dużo dla małej sieci.'],
      ['Utwórz pakiet', 'Powstaje pakiet „DR-04 … (katalog t.j.)”. Dalej jak z każdym pakietem: „Pobierz akty pakietu”, Formatowanie, nauka. Pobrane akty od razu dostają listę zmian po t.j. z katalogu.'],
      ['Odśwież', '„Odśwież z katalogu” przy pakiecie pobiera bieżący katalog: nowe numery tekstów jednolitych (z przyciskiem „Pobierz nowy t.j. i oznacz stary”), nowe i usunięte akty. Twoje źródła, hasła Wikipedii i pytania w pakiecie zostają.'],
    ]],
    ['p', '<b>Gdzie jest katalog.</b> Kopia leży w tym repozytorium, w folderze <code>katalog-tj/</code> (dziedziny.json i dr-01.json … dr-15.json, tylko dane o aktach), i jest czytana z tej samej strony. Inny adres ustawisz w oknie „Pakiet z katalogu t.j.” → „Adres katalogu”.'],
    ['p', '<b>Sprawdzanie i aktualizacja kopii</b> – skrypt na komputerze z internetem (Node.js), w folderze repozytorium:'],
    ['table', ['Polecenie', 'Co robi'], [
      ['<code>node tools/katalog-tj.mjs sprawdz</code>', 'pyta API ELI o każdy akt główny: czy jest nowszy tekst jednolity i jakie zmiany ogłoszono po t.j.; wypisuje różnice, nic nie zapisuje'],
      ['<code>node tools/katalog-tj.mjs aktualizuj</code>', 'to samo i zapis do katalog-tj/ (nowe numery t.j., listy zmian, data aktualizacji)'],
      ['<code>… dr-04 dr-02</code>', 'tylko wybrane dziedziny'],
      ['<code>… --wszystkie</code>', 'cały katalog, nie tylko akty główne (ok. 3 tys. aktów – kilkanaście minut)'],
    ]],
    ['tip', 'Po aktualizacji: <code>node tests/run.js</code>, wpis w CHANGELOG.md, podbicie wersji i commit – nowe numery trafią na stronę. W panelu „Odśwież z katalogu” przy pakiecie pokaże wtedy nowe teksty jednolite. Dziedzina DR-16 nie ma katalogu aktów.'],
    ['link', 'zmiany-po-tj', 'Zmiany po tekście jednolitym →'],
  ] },
  { id: 'zmiany-po-tj', group: 'Dane', title: 'Zmiany po tekście jednolitym', topics: ['zmiany-po-tj'], body: [
    ['p', 'Tekst jednolity to stan aktu z jednego dnia. Nowelizacje ogłoszone <b>po nim</b> w nim nie są – np. Prawo bankowe (t.j. Dz.U. 2026 poz. 38) zmieniono potem kilka razy. Dokument w bibliotece jest wtedy w części nieaktualny, a „Sprawdź nowe teksty jednolite” tego nie wykryje, bo nowego t.j. jeszcze nie ma.'],
    ['table', ['Skąd lista zmian', 'Jak'], [
      ['Pakiet z katalogu t.j.', 'katalog podaje zmiany po t.j. z datami wejścia w życie – dokument dostaje je przy pobraniu'],
      ['„Sprawdź zmiany po t.j.” w pakiecie', 'dla aktów pakietu, które są w bibliotece, panel pyta API ELI: akt bazowy obwieszczenia, jego „Akty zmieniające” ogłoszone po dacie tekstu jednolitego, plus sekcja „Nowelizacje po tekście jednolitym”; daty wejścia w życie z metadanych aktu'],
    ]],
    ['p', 'Dokument ze zmianami dostaje kategorię <b>zmiany po t.j.</b> (grupa „Stan”), a w Dokumentach i w oknie „Struktura” – uwagę z listą aktów zmieniających i datami („jeszcze nie obowiązuje”, gdy data jest w przyszłości). Jeśli jest już nowszy tekst jednolity, uwaga to mówi.'],
    ['tip', 'Co z tym zrobić? Dla nauki języka zmiany zwykle nie przeszkadzają. Gdy model ma znać aktualne brzmienie, poczekaj na nowy tekst jednolity albo dodaj ustawy zmieniające jako osobne dokumenty. Filtr kategorii „zmiany po t.j.” w Dokumentach pokaże wszystkie takie akty.'],
  ] },
  { id: 'po-sygnaturze', group: 'Dane', title: 'Akty UE i orzeczenia po numerze albo sygnaturze', topics: ['po-sygnaturze', 'celex'], body: [
    ['p', 'Trzy źródła z katalogu Researchu pobierają dokument po identyfikatorze: wpisz go w polu przy źródle i kliknij „Pobierz”.'],
    ['table', ['Źródło', 'Co wpisać', 'Uwagi'], [
      ['Prawo UE – Cellar', 'numer CELEX, np. 32016R0679 (RODO); wersja skonsolidowana np. 02016R0679-20160504', 'pełny akt po polsku z repozytorium Urzędu Publikacji UE (EUR-Lex blokuje pobieranie automatyczne); licencja: dokument urzędowy UE'],
      ['Sąd Najwyższy (sn.pl)', 'sygnatura, np. III CZP 25/11', 'także orzeczenia bieżące (SAOS ma SN do 2016 r.); wyszukiwarka SN dopasowuje nieściśle, więc panel bierze tylko dokładnie tę sygnaturę'],
      ['Portal Orzeczeń Sądów Powszechnych', 'sygnatura, np. I C 100/15', 'ta sama sygnatura bywa w wielu sądach – pobierane są wszystkie z dokładnie tą sygnaturą (do 10); adres portalu konkretnego sądu (np. orzeczenia.poznan.so.gov.pl) wpisz w „Edytuj” źródła'],
    ]],
    ['p', '<b>CBOSA</b> (orzeczenia NSA i WSA) jest w katalogu tylko jako strona: jej wyszukiwarka wymaga sesji i formularza, czego przeglądarka nie zrobi z innej strony. Orzeczenie zapisz ze strony CBOSA i wgraj w Dokumentach.'],
    ['tip', 'Wszystko zależy od zgody serwisu na pobieranie z przeglądarki (CORS). „Sprawdź” przy źródle robi jedno próbne zapytanie: „działa” – pobieranie zadziała; „niedostępne / CORS” – serwis nie pozwala, pobierz dokument ręcznie.'],
  ] },
  { id: 'research-eli', group: 'Dane', title: 'API aktów prawnych Sejmu (ELI)', topics: ['research-eli', 'eli'], body: [
    ['p', 'Kancelaria Sejmu udostępnia publiczne API z aktami prawnymi Dziennika Ustaw i Monitora Polskiego (api.sejm.gov.pl/eli). Każdy akt ma identyfikator ELI (np. <code>DU/2024/1061</code>), tytuł i datę ostatniej zmiany w API; tekst jest dostępny jako PDF, a dla wielu aktów także jako HTML.'],
    ['steps', [
      ['Dodaj źródło', 'Research → Dodaj źródło → rodzaj „API aktów prawnych Sejmu (ELI)”. Wybierz wydawnictwo (Dziennik Ustaw albo Monitor Polski) i lata.'],
      ['Ustaw filtr', 'W roku jest ok. 2000 aktów. Wpisz słowa z tytułów, które Cię interesują, np. „kodeks, cywilny, najm”.'],
      ['Sprawdź', 'Zobaczysz akty nowe (nie ma ich w bibliotece) i zmienione od pobrania.'],
      ['Pobierz', 'Akt trafia do biblioteki z identyfikatorem ELI i datą zmiany (HTML, a gdy go nie ma – PDF).'],
    ]],
    ['tip', 'Zmieniony akt pobierasz jako nową wersję – poprzednia zostaje w bibliotece, możesz ją odrzucić w Formatowaniu.'],
    ['p', '<b>Tekst aktu ze strony HTML.</b> Strona aktu w ELI ma znaczniki jednostek (artykuł, paragraf, ustęp, punkt). Tekst jednolity to obwieszczenie w dwóch częściach: „Treść obwieszczenia” przytacza przepisy ustaw zmieniających z ich własną numeracją, a dopiero „Załącznik – Tekst jednolity” to właściwy akt. Panel bierze tylko tę drugą część, pomija przypisy, a indeksy górne zapisuje znakami (art. 22¹, § 1¹). Przepis przytoczony wewnątrz innego zostaje w tej samej linii w cudzysłowie, żeby nie udawał artykułu aktu. Dzięki temu „Struktura” i nauka widzą tylko artykuły tego aktu.'],
    ['tip', 'Akty pobrane przed wersją 0.16.0 mogły dostać też treść obwieszczenia. Pobierz je ponownie (usuń stary dokument i kliknij „Pobierz akty pakietu”), jeśli w „Strukturze” widzisz obce artykuły.'],
  ] },
  { id: 'dokumenty', group: 'Dane', title: 'Dokumenty', topics: ['dokumenty', 'opis-dokumentu', 'kodowanie', 'biblioteka'], body: [
    ['p', 'Zakładka „Dokumenty” to biblioteka wgranych plików. Każdy ma ikonkę rodzaju (TXT, HTML, MD, DOCX, ODT, RTF, PDF, IMG, wklejony tekst), nazwę, datę dodania, pole <b>adresu źródła</b>, pole <b>tekst ogólny</b> (plakietka „ogólny”, zob. „Tekst ogólny”) i pole <b>opisu</b>, w którym możesz zapisać, co to jest i skąd pochodzi (np. „Kodeks cywilny, tekst jednolity pobrany z ISAP 13.11.2026”).'],
    ['list', [
      '<b>Word (.docx), OpenDocument (.odt), RTF</b> – tekst akapitami. Automatyczna numeracja punktów z Worda („1)”, „a)”) nie jest zapisana w treści pliku, więc jej nie ma; numery wpisane ręcznie zostają. Stary format <b>.doc</b> (Word 97–2003) – zapisz jako .docx albo PDF.',
      '<b>PDF</b> – tekst z warstwy tekstowej; strony bez tekstu (skany) przez OCR.',
      '<b>Obrazy</b> (.png, .jpg, .webp, .bmp, .gif) – zdjęcia i skany stron, przez OCR.',
      '<b>.txt</b> – zwykły tekst. Kodowanie polskie (UTF-8, Windows-1250, ISO-8859-2) rozpoznawane samo: program wybiera to, które daje najwięcej polskich liter bez „krzaczków”.',
      '<b>.html</b> – strona zapisana z przeglądarki. Usuwane są menu, nagłówki, stopki i skrypty; jeśli strona ma część główną (&lt;main&gt;/&lt;article&gt;), brana jest tylko ona.',
      '<b>.md</b> – Markdown: usuwane są znaczniki (#, **, linki zostają jako sam tekst).',
      '<b>Wklej tekst</b> – gdy kopiujesz ze strony albo PDF-a.',
    ]],
    ['p', 'Przy każdym dokumencie są też <b>kategorie</b> (plakietki w kolorze grupy, do filtrowania; zob. „Kategorie dokumentów”) i pole <b>Licencja</b> z podpowiedziami. Akty i orzeczenia dostają licencję same („dokument urzędowy”), Wikipedia „CC BY-SA 4.0”; przy dokumentach wgranych ręcznie wpisz ją sam (zob. „Licencje treści”).'],
    ['p', 'Po wgraniu dokument od razu przechodzi przez formatowanie i czeka w zakładce „Formatowanie” na sprawdzenie. Oryginał zostaje w bazie, więc formatowanie można zawsze powtórzyć (np. po zmianie reguł).'],
    ['tip', 'Ile tekstu? Mała sieć zaczyna sensownie pisać od ok. 300–500 tys. znaków. Jedna ustawa to zwykle 50–500 tys., kodeks cywilny ok. 1 mln.'],
  ] },
  { id: 'ocr', group: 'Dane', title: 'PDF, skany i OCR', topics: ['ocr', 'pdf', 'obrazy', 'odczyt'], body: [
    ['p', '<b>OCR</b> (optyczne rozpoznawanie znaków) zamienia obraz strony na tekst. Używa go panel dla zdjęć i skanów oraz dla stron PDF bez warstwy tekstowej. Działa w przeglądarce (Tesseract, model języka polskiego); pierwsze użycie pobiera ok. 7 MB.'],
    ['table', ['Plik', 'Jak jest czytany', 'Szybkość'], [
      ['PDF z tekstem (np. z ISAP, z Worda)', 'warstwa tekstowa, bez OCR', 'sekundy na cały plik'],
      ['PDF-skan', 'każda strona renderowana i czytana przez OCR', 'ok. 1–5 s na stronę'],
      ['zdjęcie, skan (.jpg, .png…)', 'OCR', 'ok. 1–5 s'],
    ]],
    ['p', '<b>Położenie strony</b> panel rozpoznaje sam, zanim odczyta tekst:'],
    ['table', ['Strona', 'Jak to wykrywa', 'Co robi'], [
      ['do góry nogami', 'odczyt prosto i odwrotnie – odwrócony daje same błędy', 'obraca o 180°'],
      ['bokiem (w lewo lub w prawo)', 'linie tekstu są wysokie i wąskie zamiast szerokich', 'sprawdza oba obroty (90° i 270°) i wybiera ten, który daje poprawne słowa'],
      ['pod kątem (przekrzywiony skan)', 'Tesseract mierzy nachylenie linii tekstu', 'prostuje stronę przed odczytem'],
    ]],
    ['p', 'W zakładce Formatowanie przy dokumencie jest linia <b>Odczyt</b>: ile stron miało tekst, ile poszło przez OCR, które obrócono, o ile wyprostowano i jaka była pewność. Strona z pewnością poniżej 60% dostaje ostrzeżenie.'],
    ['tip', 'Lepszy skan = lepszy tekst: ok. 300 dpi, czarno-biały albo w odcieniach szarości, bez cieni i zagięć. Tekst po OCR przechodzi przez to samo formatowanie (sklejanie przeniesień, łączenie linii).'],
  ] },
  { id: 'formatowanie', group: 'Formatowanie', title: 'Formatowanie (konwerter na dane do nauki)', topics: ['formatowanie', 'raport', 'zmiany', 'ostrzezenia', 'do-sprawdzenia'], body: [
    ['p', 'Formatowanie zamienia dokument na czysty tekst do nauki: usuwa śmieci (numery stron, stopki, znaki niewidoczne), skleja to, co się rozpadło (wyrazy przeniesione, złamane linie) i ujednolica zapis (cudzysłowy, myślniki, „art. 5”, „§ 1”).'],
    ['p', 'Dlaczego to ważne? Sieć uczy się dokładnie tego, co widzi. Jeśli „§1”, „§ 1” i „§ 1” (z twardą spacją) występują w tekście, dla sieci to trzy różne rzeczy, a ona ma ograniczoną pojemność. Każdy numer strony w środku zdania uczy ją, że w zdaniach pojawiają się przypadkowe liczby.'],
    ['ex', 'Art.117. § 1. Z zastrzeżeniem wyjątków w ustawie przewi-\ndzianych, roszczenia majątkowe ulegają\n©Kancelaria Sejmu\ns. 41/512\nprzedawnieniu.', 'Art. 117. § 1. Z zastrzeżeniem wyjątków w ustawie przewidzianych, roszczenia majątkowe ulegają przedawnieniu.', 'typowy fragment skopiowany z PDF-a'],
    ['p', '<b>Raport</b> przy dokumencie pokazuje, ile zmian zrobiła każda reguła, jakie znaki usunięto i ostrzeżenia. Ostrzeżenie nie blokuje zatwierdzenia, ale warto zajrzeć do podglądu:'],
    ['table', ['Ostrzeżenie', 'Co zwykle znaczy', 'Co zrobić'], [
      ['złe kodowanie znaków', 'plik zapisany w innym kodowaniu, „Ä…” zamiast „ą”', 'zapisz plik jako UTF-8 i wgraj ponownie'],
      ['dużo usuniętych znaków', 'w tekście są znaki spoza listy (np. € albo litery obce)', 'dopisz je w Formatowanie → Ustawienia formatowania → „Dodatkowe dozwolone znaki”, potem „Formatuj ponownie”'],
      ['bardzo krótkie linie', 'tabela, spis treści, wykaz', 'jeśli to tabela – odrzuć albo wytnij ją z tekstu'],
      ['dużo cyfr', 'tabela liczb, załącznik', 'zwykle odrzuć: mało uczy języka'],
    ]],
    ['p', '<b>Statystyki</b>: po wgraniu, wklejeniu i każdym formatowaniu pojawia się okno ze statystykami – suma zmian, znaki przed i po, liczba akapitów, wykres zmian według reguł i usunięte znaki. Ten sam widok otwiera przycisk „Statystyki” przy dokumencie.'],
    ['p', '<b>Formatuj ponownie</b> pokazuje dodatkowo sekcję <b>„Czy to coś dało?”</b>: werdykt (np. „Dało efekt: 12 nowych linii, 12 usuniętych, ostrzeżeń mniej o 1” albo „Bez efektu: wynik identyczny”), tabelę poprzednio / teraz / różnica (znaki, akapity, zmiany reguł, usunięte znaki, ostrzeżenia), reguły, które zadziałały inaczej (także włączone lub wyłączone), oraz przykłady zmienionych linii z wyróżnionym fragmentem.'],
    ['ex', 'Nie stanowi inaczej . § 2.', 'Nie stanowi inaczej. § 2.', 'tak w przykładach zmian widać różnicę: wyróżniony jest tylko zmieniony fragment (spacja jako ·)'],
    ['p', 'Na górze zakładki: <b>Zatwierdź bez ostrzeżeń</b> zatwierdza naraz wszystkie dokumenty do sprawdzenia, które nie mają ostrzeżeń (te z ostrzeżeniami obejrzyj sam); <b>Formatuj wszystkie ponownie</b> przepuszcza całą bibliotekę przez aktualne reguły i pokazuje sumę statystyk – przydaje się po zmianie ustawień formatowania.'],
    ['table', ['Przycisk', 'Co robi'], [
      ['Tabela', 'przepisy z aktów z listy albo rozmowy wzorcowe w wierszach, z podświetlonymi problemami (zob. „Tabela”)'],
      ['Przygotuj dla AI (n) / Wczytaj wynik od AI', 'plik dla zewnętrznego AI do ostatecznego formatowania i wczytanie odpowiedzi (zob. „Ostateczne formatowanie przez zewnętrzne AI”)'],
      ['Kazusy z orzeczeń (n)', 'szkielety rozmów wzorcowych z orzeczeń z listy (zob. „Pytania z pakietu i kazusy”)'],
      ['Eksport JSONL (n)', 'akty z listy jako plik: jeden przepis w linii z metadanymi i odnośnikami (zob. „Struktura aktów”)'],
      ['Struktura (przy dokumencie)', 'spis artykułów aktu z klikalnymi odnośnikami i „Cytowany przez”'],
      ['Kazus do rozmów wzorcowych (przy orzeczeniu)', 'jeden kazus z tego orzeczenia'],
    ]],
    ['p', 'Statusy: <b>do sprawdzenia</b> (po formatowaniu), <b>zatwierdzony</b> (bierze udział w nauce, można go chwilowo wyłączyć), <b>odrzucony</b> (zostaje w bibliotece, ale nie uczy).'],
    ['link', 'regula-unicode', 'Opis każdej reguły z przykładem →'],
  ] },
  ruleSection('unicode', 'litery z ogonkiem zapisane jako dwa znaki: a\u0328 e\u0328 · ligatura: ﬁrma'),
  ruleSection('invisible', 'roszczenie majątkowe­owe​\tulega'),
  ruleSection('hyphenation', 'w ustawie przewi-\ndzianych'),
  ruleSection('pageNoise', 'Art. 1. Treść.\n©Kancelaria Sejmu\ns. 1/3\nArt. 2. Treść.\n©Kancelaria Sejmu\n- 2 -\nArt. 3. Treść.\n©Kancelaria Sejmu\n©Kancelaria Sejmu', [['p', 'Próg powtórzeń (domyślnie 4) ustawisz w „Nagłówek/stopka od”. W przykładzie stopka „©Kancelaria Sejmu” powtarza się 4 razy.']]),
  ruleSection('lineJoin', 'Art. 118. Jeżeli przepis szczególny nie\nstanowi inaczej, termin przedawnienia wynosi\nsześć lat.\n§ 2. Dla świadczeń okresowych\n– trzy lata;\n1) pierwszy punkt;\n2) drugi punkt.'),
  ruleSection('quotes', 'tzw. "umowa przedwstępna", czyli “zobowiązanie” i «pacta» ‘z góry’'),
  ruleSection('dashes', 'okresowe — trzy lata, cywilno‐prawny, 2020−2025, strona - druga'),
  ruleSection('punctuation', 'Czy to możliwe ?? Tak , oczywiście…( z wyjątkami )'),
  ruleSection('legalNotation', 'art.5 ust.2 pkt.3 lit.a §1 Dz.U. z 2024 r.'),
  ruleSection('charset', 'Opłata 100 € → zob. ✓ art. 5 😀', [['p', 'Lista dozwolonych: litery polskie i łacińskie, cyfry, spacja, koniec linii oraz <code>. , ; : ! ? ( ) [ ] „ ” \' - – § % / & * + = &lt; &gt; @ # °</code> oraz indeksy górne <code>⁰¹²³⁴⁵⁶⁷⁸⁹</code> (art. 385¹). Dodatkowe znaki dopiszesz w Formatowanie → Ustawienia formatowania.']]),
  ruleSection('spaces', 'Art.  1.   Treść   przepisu.  \n\n\n\nArt. 2.'),
  ruleSection('dedupe', 'Przepis ogólny dotyczący wszystkich umów nazwanych.\nArt. 2.\nPrzepis ogólny dotyczący wszystkich umów nazwanych.'),
  { id: 'dozwolone-znaki', group: 'Formatowanie', title: 'Dodatkowe dozwolone znaki', topics: ['cleaner.extraChars', 'usuniete-znaki'], body: [
    ['p', 'Reguła „Dozwolone znaki” usuwa wszystko spoza listy. Jeśli raport pokazuje, że usunięto znak potrzebny (np. „€”, „ö” w nazwisku), dopisz go w zakładce Formatowanie → Ustawienia formatowania, jeden po drugim, bez spacji: <code>€öüé</code>. Potem kliknij „Formatuj wszystkie ponownie”.'],
    ['tip', 'Znaki dopisane tu trafiają też do słownika nowego modelu (przy nauce od zera), więc sieć będzie umiała je zapisać.'],
  ] },
  { id: 'progi', group: 'Formatowanie', title: 'Progi: nagłówki, powtórzenia, długość odpowiedzi', topics: ['cleaner.repeatMin', 'cleaner.dedupeMin', 'cleaner.maxAnswer'], body: [
    ['p', 'Progi nagłówków i powtórzeń ustawisz w Formatowanie → Ustawienia formatowania, a najdłuższą odpowiedź wzorcową w Rozmowy wzorcowe → Ustawienia rozmów wzorcowych.'],
    ['table', ['Ustawienie', 'Za mało', 'Za dużo'], [
      ['Nagłówek/stopka od N powtórzeń', 'usuwa prawdziwe zdania, które się powtarzają (np. „(uchylony)”)', 'nagłówki i stopki zostają w tekście'],
      ['Powtórzony akapit od N znaków', 'usuwa krótkie, ale potrzebne powtórzenia', 'długie powtórzone akapity uczą sieć na pamięć'],
      ['Najdłuższa odpowiedź wzorcowa', 'odrzuca dobre, rozbudowane odpowiedzi', 'długie odpowiedzi zajmują całe okno sieci i słabo się uczą'],
    ]],
  ] },

  { id: 'nauka', group: 'Nauka', title: 'Nauka na dokumentach', topics: ['nauka', 'nauka-dane', 'od-zera', 'dalsza-nauka'], body: [
    ['p', 'Sieć dostaje zatwierdzone dokumenty i w kółko zgaduje następny kawałek tekstu, poprawiając wagi po każdej pomyłce. 90% tekstu służy do nauki, 10% (koniec) do sprawdzania – na nim mierzy się postęp na tekście, którego sieć nie widziała.'],
    ['table', ['', 'Od zera', 'Dalsza nauka modelu'], [
      ['słownik tokenów', 'nowy, z aktualnych dokumentów', 'ten sam co w modelu'],
      ['budowa sieci', 'z ustawień', 'z modelu (nie da się zmienić)'],
      ['kiedy', 'pierwszy raz, zmiana budowy, dużo nowych dokumentów', 'doszło trochę dokumentów, chcesz douczyć'],
      ['tempo nauki', '0,003', 'lepiej mniejsze: 0,001'],
    ]],
    ['p', 'Na koniec, jeśli sieć zaczęła „uczyć się na pamięć” (błąd sprawdzający wzrósł), wagi wracają do najlepszego momentu.'],
    ['table', ['Podczas nauki i dostrajania', ''], [['przechodzenie po menu', 'można – nauka liczy się dalej, a po powrocie wykres i próbka są na miejscu; kropka przy zakładce w menu pokazuje, co trwa'], ['zamknięcie lub odświeżenie karty', 'przerywa pracę (panel ostrzega przed zamknięciem)'], ['nauka i dostrajanie naraz', 'nie – jedno zadanie naraz'], ['karta w tle', 'liczy się dalej, ale przeglądarka może ją spowalniać'], ['zakończenie', 'powiadomienie i wpis w Logach; model zapisuje się sam']]],
    ['tip', 'Przycisk „Zatrzymaj” kończy naukę wcześniej – model z dotychczasowym wynikiem też się zapisze (w Logach jako ostrzeżenie „Zatrzymano”).'],
  ] },
  { id: 'tekst-ogolny', group: 'Nauka', title: 'Tekst ogólny: zwykła polszczyzna obok prawa', topics: ['tekst-ogolny', 'pretrain.generalShare'], body: [
    ['p', 'Dokumenty prawnicze uczą słownictwa i stylu przepisów, ale ludzie pytają potocznie („szef mi nie zapłacił, co robić?”). <b>Tekst ogólny</b> – zwykła, współczesna polszczyzna – uczy sieć gramatyki i codziennych zwrotów, więc lepiej rozumie takie pytania i odpowiada mniej urzędowo.'],
    ['p', 'Dokument oznaczony jako <b>ogólny</b> ma w bibliotece plakietkę „ogólny”. Oznaczenie dostaje sam, gdy pochodzi ze źródła ogólnego w Researchu (stenogramy Sejmu, Wikipedia); każdy inny dokument możesz oznaczyć ręcznie polem „tekst ogólny” w Dokumentach.'],
    ['table', ['Ustawienie „Udział tekstu ogólnego”', 'Co się dzieje'], [
      ['0%', 'tekst ogólny nie trafia do nauki (dokumenty zostają w bibliotece)'],
      ['10–30%', 'zalecane: dokumenty prawnicze w całości, ogólne do takiej części całego tekstu'],
      ['40–50%', 'więcej zwykłego języka, ale mała sieć ma mniej miejsca na wiedzę prawną'],
    ]],
    ['ex', 'Przykład', 'Prawniczych jest 800 000 znaków, ogólnych 1 000 000, udział 20%. Do nauki idzie całe 800 000 znaków prawniczych i 200 000 ogólnych (20% z miliona), od najstarszych dokumentów ogólnych. Nauka pokazuje ten podział nad ustawieniami.'],
    ['tip', 'Bez żadnych dokumentów prawniczych do nauki idą wszystkie ogólne – tak można najpierw nauczyć sieć samej polszczyzny, a potem „Dalszą nauką” douczyć ją na prawie.'],
    ['p', '<b>Licencje.</b> Stenogramy Sejmu to dokumenty urzędowe – nie podlegają prawu autorskiemu. Wikipedia jest na licencji CC BY-SA 4.0: przy publikacji danych na GitHub zostaje adres artykułu i licencja w opisie dokumentu (podanie źródła).'],
  ] },
  { id: 'jednostka', group: 'Nauka', title: 'Jednostka tekstu: litery czy tokeny BPE', topics: ['pretrain.unit'], body: [
    ['p', 'Sieć nie widzi słów, tylko numery jednostek. Jednostką może być pojedyncza litera albo token BPE – częsty kawałek słowa zbudowany z dokumentów.'],
    ['ex', 'przedawnienia', 'przykładowo:\nlitery: p · r · z · e · d · a · w · n · i · e · n · i · a  (13 jednostek)\nBPE:    ·przed · awni · enia  (3 jednostki)'],
    ['table', ['', 'Litery', 'BPE 1024', 'BPE 2048'], [
      ['słownik', 'ok. 120', 'ok. 1150', 'ok. 2150'],
      ['tekstu w oknie 128', 'ok. 128 znaków', 'ok. 400 znaków', 'ok. 450 znaków'],
      ['kiedy', 'mało tekstu', 'domyślnie', 'dużo dokumentów (miliony znaków)'],
    ]],
  ] },
  { id: 'schemat-modelu', group: 'Nauka', title: 'Jak zbudowany jest model (schemat)', topics: ['schemat-modelu', 'jak-dziala'], body: [
    ['p', 'Przykładowy, mały model. Tekst płynie od lewej do prawej: tokeny zamieniają się na liczby, przechodzą przez warstwy, a na końcu sieć wybiera następny token. Numery na rysunku odpowiadają objaśnieniom pod nim.'],
    ['diagram'],
    ['p', 'Wagi na rysunku są przykładowe. Prawdziwe wagi Twojego modelu pokazuje „Podgląd budowy” w zakładce Modele — wygląda tak samo, tylko kolumn jest więcej (po trzy na każdą warstwę).'],
    ['link', 'budowa-sieci', 'Jak ustawić liczbę warstw, szerokość, głowy i okno →'],
  ] },
  { id: 'budowa-sieci', group: 'Nauka', title: 'Budowa sieci: warstwy, szerokość, głowy, okno', topics: ['pretrain.layers', 'pretrain.dim', 'pretrain.heads', 'pretrain.ctx', 'budowa', 'parametry'], body: [
    ['link', 'schemat-modelu', 'Najpierw zobacz schemat modelu z objaśnieniami →'],
    ['p', 'Transformer to stos jednakowych <b>warstw</b>. Każda ma <b>uwagę</b> (patrzy na wcześniejsze tokeny i wybiera, które są ważne) i małą sieć <b>MLP</b> (przetwarza to, co uwaga zebrała).'],
    ['table', ['Ustawienie', 'Co oznacza', 'Porównanie'], [
      ['Warstwy', 'ile razy tekst jest „przemyślany”', 'kolejne czytania tekstu – każde głębiej'],
      ['Szerokość', 'ile liczb opisuje każdy token', 'rozdzielczość: 64 to szkic, 256 to szczegóły'],
      ['Głowy uwagi', 'ile niezależnych spojrzeń wstecz ma warstwa', 'kilku czytelników: jeden śledzi podmiot, inny numer artykułu'],
      ['Okno', 'ile tokenów sieć widzi naraz', 'pamięć krótkotrwała: tyle tekstu (i rozmowy) ma przed oczami'],
    ]],
    ['p', '<b>Parametry</b> to liczba wag sieci. Domyślnie (4 warstwy × 128, BPE 1024) ok. 1 mln. Większa sieć potrafi więcej, ale potrzebuje więcej tekstu i czasu. Reguła kciuka: im więcej parametrów, tym więcej tekstu – przy zbyt małej ilości tekstu duża sieć szybko uczy się na pamięć (widać to na wykresie).'],
    ['table', ['Karta graficzna RTX 3050 6 GB', 'Rozsądnie', 'Uwagi'], [
      ['mało tekstu (< 1 mln znaków)', '4 × 128, okno 128', 'domyślne'],
      ['średnio (1–5 mln)', '6 × 192, okno 256', 'dłuższa pamięć rozmowy'],
      ['dużo (> 5 mln)', '8 × 256, okno 256–512', 'nauka trwa godziny'],
    ]],
    ['link', 'podglad-budowy', 'Podgląd budowy modelu →'],
  ] },
  { id: 'kroki-i-tempo', group: 'Nauka', title: 'Kroki i tempo nauki', topics: ['pretrain.steps', 'pretrain.lr', 'finetune.steps', 'finetune.lr'], body: [
    ['p', '<b>Krok</b> = sieć ogląda 16 losowych fragmentów tekstu i raz poprawia wagi. <b>Tempo</b> = jak mocno poprawia je po każdym kroku. Przez ostatnie 30% kroków tempo jest 5× mniejsze, żeby dopracować szczegóły.'],
    ['table', ['', 'Za małe', 'Za duże'], [
      ['Kroki', 'sieć nie zdąży się nauczyć (błąd wciąż spada)', 'uczy się na pamięć (błąd sprawdzający rośnie) – panel wróci do najlepszego momentu'],
      ['Tempo', 'nauka bardzo wolna', 'błąd skacze albo rośnie, sieć „zapomina” – szczególnie groźne przy dostrajaniu'],
    ]],
    ['tip', 'Patrz na wykres: jeśli pod koniec obie linie jeszcze wyraźnie spadają – zwiększ kroki. Jeśli złota (sprawdzająca) zaczyna rosnąć – kroków jest za dużo albo tekstu za mało.'],
  ] },
  { id: 'urzadzenie', group: 'Nauka', title: 'Karta graficzna czy procesor', topics: ['pretrain.device', 'finetune.device', 'komputer'], body: [
    ['table', ['', 'Karta graficzna (GPU)', 'Procesor WASM SIMD', 'Procesor JS'], [
      ['szybkość nauki', 'najszybciej (kilka–kilkadziesiąt razy)', 'średnio', 'najwolniej'],
      ['wymaga', 'Chrome/Edge z WebGPU', 'nowoczesnej przeglądarki', 'niczego'],
      ['wynik', 'ten sam', 'ten sam', 'ten sam'],
    ]],
    ['p', 'Rozmowa w czacie zawsze liczy się na procesorze: jedna odpowiedź to kilkadziesiąt milisekund, więc karta nie jest potrzebna. Gdy karty nie ma, panel sam przełącza naukę na procesor.'],
  ] },
  { id: 'wykres-bledu', group: 'Nauka', title: 'Przebieg: wykres błędu, próbka, pominięte znaki', topics: ['blad', 'przebieg', 'probka', 'pominiete-znaki'], body: [
    ['p', '<b>Błąd</b> mówi, jak bardzo sieć jest zaskoczona prawdziwym następnym tokenem. Niebieska linia: tekst do nauki. Złota: tekst sprawdzający (sieć go nie widzi przy nauce).'],
    ['table', ['Obraz na wykresie', 'Znaczenie'], [
      ['obie linie spadają razem', 'dobrze – sieć się uczy'],
      ['niebieska spada, złota stoi lub rośnie', 'uczenie na pamięć: za mało tekstu albo za duża sieć'],
      ['obie wyraźnie spadają do samego końca', 'można dać więcej kroków'],
      ['linie skaczą w górę', 'za duże tempo nauki'],
    ]],
    ['p', '<b>Próbka</b> to tekst pisany przez sieć co kilka sekund – najprostszy sposób, żeby zobaczyć postęp. Na początku to losowe znaki, potem słowa, potem zdania w stylu przepisów.'],
    ['p', '<b>Pominięte znaki</b> to znaki, których model nie zna (przy dalszej nauce albo dostrajaniu, gdy w nowych danych są znaki spoza słownika). Są po prostu pomijane.'],
  ] },
  { id: 'bity-na-znak', group: 'Nauka', title: 'Bity na znak', topics: ['bity-na-znak'], body: [
    ['p', 'Ile informacji sieć „traci” na każdą literę tekstu sprawdzającego. Mniej = lepiej. W odróżnieniu od samego błędu pozwala porównać modele z różnym słownikiem (litery i BPE).'],
    ['table', ['Bity na znak', 'Co to znaczy'], [
      ['ok. 6', 'zgadywanie na ślepo'], ['3–4', 'sieć zna częstotliwość liter i krótkie słowa'], ['2', 'pisze poprawne słowa i proste zdania'], ['1,2–1,6', 'dobra mała sieć: zdania w stylu dokumentów'], ['< 0,5', 'zwykle uczenie na pamięć (powtarzalne dane)'],
    ]],
  ] },

  { id: 'rozmowy-wzorcowe', group: 'Rozmowa', title: 'Rozmowy wzorcowe', topics: ['rozmowy-wzorcowe', 'format-pliku', 'wymiany'], body: [
    ['p', 'Przykłady pytań i poprawnych odpowiedzi. Na nich sieć uczy się formy odpowiedzi; wiedzę bierze z dokumentów i z samych przykładów.'],
    ['code', 'Ty: Ile wynosi podstawowy termin przedawnienia?\nAI: Sześć lat, a dla świadczeń okresowych trzy lata.\nTy: Od kiedy biegnie?\nAI: Od dnia, w którym roszczenie stało się wymagalne.\n\nTy: Czy najemca może wypowiedzieć umowę?\nAI: Tak, z zachowaniem terminów wypowiedzenia.'],
    ['list', ['każda kwestia w osobnej linii, ze znacznikiem na początku', 'rozmowy oddzielone pustą linią', 'zaczyna użytkownik, kończy AI, kwestie na przemian', 'linia bez znacznika dokleja się do poprzedniej kwestii']],
    ['p', '<b>Kilka wymian w jednej rozmowie</b> uczy sieć korzystać z kontekstu – drugie pytanie wyżej („Od kiedy biegnie?”) ma sens tylko po pierwszym.'],
    ['p', 'Plakietka przy rozmowie mówi, skąd pochodzi: <b>ręcznie</b>, <b>plik</b>, <b>czat</b> (z historii rozmów), <b>pakiet</b> (typowe pytanie), <b>kazus</b> (z orzeczenia). Rozmowy „do uzupełnienia” są pomijane w dostrajaniu, dopóki nie klikniesz „Uzupełnij” i nie zapiszesz odpowiedzi. Całość – z duplikatami, pustymi odpowiedziami i złymi odnośnikami do artykułów – przejrzysz w Formatowanie → „Tabela” → „Rozmowy wzorcowe”.'],
    ['tip', 'Nie trzeba opisać wszystkich możliwych pytań. Lepiej 10 różnych sformułowań tego samego pytania niż 10 razy identyczne.'],
    ['link', 'porownanie-etapow', 'Czym rozmowa wzorcowa różni się od dostrajania →'],
  ] },
  { id: 'dostrajanie', group: 'Rozmowa', title: 'Dostrajanie', topics: ['dostrajanie', 'finetune-dane', 'od-ktorego-modelu', 'finetune.mask', 'finetune.valShare'], body: [
    ['p', 'Kopia wybranego modelu uczy się na rozmowach wzorcowych odpowiadać. Rozmowy są tasowane, a część (domyślnie 10%) odkładana do sprawdzania: na nich mierzymy, jak sieć radzi sobie z rozmowami, których nie widziała.'],
    ['table', ['Błąd liczony na', 'Czego uczy się sieć'], [['tylko odpowiedziach AI (maska)', 'odpowiadać – zalecane'], ['całej rozmowie', 'odpowiadać, ale też pisać pytania za użytkownika']]],
    ['table', ['Dostrajasz od', 'Kiedy'], [['modelu bazowego', 'pierwszy raz albo po nowej nauce na dokumentach'], ['modelu dostrojonego', 'kolejna runda po dodaniu nowych rozmów (np. z historii czatu)']]],
    ['tip', 'Przy kolejnej rundzie ucz na całym zestawie (starych i nowych rozmowach), nie tylko na nowych – inaczej sieć zapomni wcześniejsze odpowiedzi.'],
    ['p', 'Dostrajanie liczy się tak samo jak nauka: w tle, w otwartej karcie. Możesz w tym czasie przechodzić po menu (kropka przy „Dostrajaniu”), ale nie zamykaj karty. Na końcu przycisk „Ustaw jako aktywny i otwórz czat”.'],
  ] },
  { id: 'sprawdzanie-przepisow', group: 'Rozmowa', title: 'Sprawdzanie przepisów w odpowiedzi', topics: ['sprawdzanie-przepisow', 'chat.checkRefs'], body: [
    ['p', 'Mała sieć łatwo myli numery artykułów. Dlatego pod odpowiedzią czat sprawdza każdy powołany przepis (np. „art. 385¹ § 1 k.c.”, „art. 69 Prawa bankowego”) w <b>zatwierdzonych</b> dokumentach biblioteki. Zasada: <i>lepiej brak numeru artykułu niż zły numer</i>.'],
    ['table', ['Znak', 'Znaczy', 'Co zrobić'], [
      ['✓ (zielony, klikalny)', 'akt jest w bibliotece i ma taki artykuł', 'kliknij, aby zobaczyć przepis w „Strukturze” – i sprawdź, czy treść pasuje do odpowiedzi'],
      ['✗ (czerwony)', 'akt jest w bibliotece, ale nie ma w nim takiego artykułu', 'numer prawdopodobnie zmyślony: oceń odpowiedź ✗ albo ✎ i popraw ją'],
      ['? (szary)', 'aktu nie ma w bibliotece albo nie podano, którego aktu dotyczy („art. 5”)', 'nie da się sprawdzić; dodaj akt do biblioteki albo traktuj numer ostrożnie'],
    ]],
    ['tip', '✓ znaczy tylko, że taki artykuł istnieje – nie, że mówi to, co napisał model. Akt rozpoznawany jest po skrócie (k.c., k.p.c., k.p., k.k., pr. bank., u.k.k., u.k.h., RODO …) albo po nazwie dokumentu. Wyłączysz to w ustawieniach czatu (⚙): „Sprawdzaj przepisy w odpowiedzi”.'],
  ] },
  { id: 'czat', group: 'Rozmowa', title: 'Czat i jego ustawienia', topics: ['czat', 'oceny', 'chat.temp', 'chat.maxTokens', 'chat.turns', 'chat.save'], body: [
    ['p', '<b>Z biblioteki.</b> Pod odpowiedzią modelu czat pokazuje fragmenty zatwierdzonych dokumentów najlepiej pasujące do pytania (wyszukiwanie po słowach, odmiany typu „urlop / urlopu / urlopie” są traktowane jak jedno słowo). To dokładny tekst dokumentu – nie odpowiedź modelu – z odnośnikiem do dokumentu. Tekst ogólny i dokumenty „nieaktualne” mają mniejszą wagę i są oznaczone. Ile fragmentów pokazywać, ustawisz pod ⚙ (0 = wyłączone; zob. „Wyszukiwanie w bibliotece”).'],
    ['p', 'Ikona w prawym dolnym rogu. Odpowiada aktywny model. Ustawienia rozmowy (temperatura, długość odpowiedzi, pamięć) są pod ⚙ w nagłówku okna czatu. Pod każdą odpowiedzią: <b>✓</b> dobra, <b>✎</b> popraw (wpisujesz poprawną), <b>✗</b> błędna.'],
    ['table', ['Temperatura', 'Zachowanie'], [['0,2', 'zawsze najpewniejsze słowa: powtarzalnie, czasem w kółko to samo'], ['0,6', 'domyślnie: pewnie, ale z odrobiną swobody'], ['1,0', 'odważnie: ciekawiej, ale więcej pomyłek']]],
    ['p', '<b>Pamięć rozmowy</b>: ile poprzednich wymian dołączać do pytania. Ograniczeniem jest okno modelu – przy oknie 128 tokenów zmieszczą się zwykle 1–2 wymiany.'],
    ['p', '<b>Najdłuższa odpowiedź</b>: limit tokenów jednej odpowiedzi (token BPE to średnio ok. 3 znaki).'],
  ] },
  { id: 'historia', group: 'Rozmowa', title: 'Historia rozmów i uczenie z rozmów', topics: ['historia', 'uczenie-z-rozmow', 'gotowe-do-zestawu'], body: [
    ['steps', [['Oceń', 'W czacie albo tutaj oznacz odpowiedzi jako dobre, popraw je albo oznacz jako błędne.'], ['Dodaj do zestawu', 'Do rozmowy wzorcowej trafiają kolejne wymiany od początku, dopóki odpowiedzi są dobre albo poprawione. Przed zapisem możesz je edytować.'], ['Dostrój ponownie', 'Nowa runda dostrajania nauczy sieć tych odpowiedzi.']]],
    ['ex', 'Ty: Ile wynosi termin?\nAI: Trzy lata.  ✎ → Sześć lat.\nTy: A dla okresowych?\nAI: Trzy lata.  ✓\nTy: A dla najmu?\nAI: Rok.  ✗', 'Do zestawu trafią dwie pierwsze wymiany\n(z poprawką „Sześć lat.”); trzecia nie, bo jest błędna.'],
  ] },

  { id: 'modele', group: 'Modele', title: 'Modele', topics: ['modele', 'aktywny-model', 'wersje-modelu', 'nauka-modelu'], body: [
    ['p', 'Każda nauka i każde dostrajanie zapisuje nowy model z wynikami (bity na znak, błąd), budową, danymi, z których powstał, i wersjami programu. <b>Aktywny</b> model odpowiada w czacie.'],
    ['table', ['Przycisk', 'Co robi'], [['Ustaw jako aktywny', 'ten model będzie odpowiadał w czacie'], ['Podgląd budowy', 'warstwy jako kolumny neuronów połączone prawdziwymi wagami'], ['Pobierz plik', 'model jako plik .json – kopia zapasowa albo przeniesienie na inny komputer'], ['Opublikuj na GitHub', 'model (i zaznaczone dane) jednym commitem do repozytorium'], ['Zmień nazwę, Usuń', 'porządek na liście (usunięcie jest w Logach)'], ['Wczytaj z pliku, Wczytaj z GitHub', 'na górze zakładki: dodanie modelu z pliku albo modeli i danych opublikowanych wcześniej']]],
    ['tip', 'Porównuj bity na znak tylko między modelami tego samego rodzaju (bazowy z bazowym, dostrojony z dostrojonym), bo sprawdza się je na innym tekście.'],
  ] },
  { id: 'podglad-budowy', group: 'Modele', title: 'Podgląd budowy', topics: ['podglad-budowy'], body: [
    ['p', 'Kolumny to kolejne etapy przetwarzania tokenu: tokeny → embedding → (uwaga → MLP → wyjście) w każdej warstwie → następny token. Kółka to neurony – pokazane 12 najważniejszych w kolumnie. Linie to wagi: niebieskie dodatnie, złote ujemne, grubsze silniejsze.'],
    ['p', 'Najechanie na kółko podświetla jego połączenia. Linia przerywana u góry to połączenie omijające (residual): każda warstwa dopisuje swój wynik do wspólnego strumienia, zamiast go zastępować.'],
    ['link', 'schemat-modelu', 'Schemat z objaśnieniem każdego elementu →'],
  ] },
  { id: 'github', group: 'Modele', title: 'GitHub: publikacja i wczytywanie', topics: ['github', 'github.repo', 'github.branch', 'token', 'publikacja', 'wczytaj-z-github', 'aktualny'], body: [
    ['steps', [
      ['Token', 'Utwórz go na github.com/settings/personal-access-tokens/new: dostęp tylko do repo AI, uprawnienie Contents: Read and write. Wpisz w Ustawienia → GitHub → Token i kliknij „Sprawdź dostęp”.'],
      ['Opublikuj', 'Modele → „Opublikuj na GitHub” i zaznacz, co wysłać. Wszystko trafia jednym commitem.'],
      ['Gotowe', 'Po ok. minucie model jest pod adresem GitHub Pages, np. …/AI/models/index.json – stamtąd pobierze go inna aplikacja (np. PiK) albo ten panel na innym komputerze.'],
      ['Wczytaj z GitHub', 'Na innym komputerze: Modele albo Ustawienia → „Wczytaj z GitHub”. Modele wczytujesz pojedynczo, a dane (ustawienia, dokumenty, rozmowy wzorcowe, historia) zaznaczasz. Rekordy, których tu nie ma, są dodawane; te, które już są (to samo id), są pomijane albo zastępowane – do wyboru. Token nie jest potrzebny.'],
    ]],
    ['table', ['Checkbox', 'Plik w repo', 'Uwagi'], [
      ['Model', 'models/&lt;nazwa&gt;-v&lt;wersja&gt;-&lt;id&gt;.json + models/index.json', 'np. models/rozmowa-3-v0.4.0-c_ab12.json; w środku także ustawienia i wersje z chwili publikacji'],
      ['Oznacz jako aktualny', 'models/index.json → active', 'model, który inne aplikacje biorą domyślnie'],
      ['Ustawienia i wersje', 'data/ustawienia.json', 'bez tokenu'],
      ['Dokumenty', 'data/dokumenty.json', 'oryginał, opis, status, tekst po formatowaniu'],
      ['Rozmowy wzorcowe', 'data/rozmowy-wzorcowe.json + .txt', '.json do wczytania z powrotem, .txt do czytania'],
      ['Historia rozmów', 'data/historia-rozmow.json', 'rozmowy z czatu z ocenami'],
    ]],
    ['tip', 'Repozytorium AI jest publiczne (GitHub Pages w darmowym planie). Dokumenty i rozmowy po wysłaniu zobaczy każdy, także w historii repo. Nie wysyłaj danych osobowych ani poufnych.'],
    ['p', 'Wersja w nazwie pliku to wersja programu, w której model powstał. Dzięki niej od razu widać, z której wersji jest dany model.'],
    ['tip', 'Token jest zapisany tylko w tej przeglądarce. Nie trafia do repo ani do plików modeli.'],
  ] },
  { id: 'gdzie-ustawienia', group: 'Ustawienia', title: 'Gdzie są ustawienia', topics: ['ustawienia'], body: [
    ['p', 'Każde ustawienie jest tam, gdzie działa:'],
    ['table', ['Ustawienia', 'Miejsce'], [['reguły formatowania, dodatkowe znaki, progi', 'Formatowanie → Ustawienia formatowania'], ['budowa sieci, kroki, tempo, udział tekstu ogólnego, karta graficzna', 'Nauka'], ['kroki, tempo, maska, rozmowy do sprawdzania', 'Dostrajanie'], ['najdłuższa odpowiedź wzorcowa', 'Rozmowy wzorcowe → Ustawienia rozmów wzorcowych'], ['temperatura, długość odpowiedzi, pamięć rozmowy, zapisywanie', '⚙ w oknie czatu'], ['nazwa asystenta, znaczniki rozmowy, GitHub', 'Ustawienia']]],
  ] },
  { id: 'ustawienia-ogolne', group: 'Ustawienia', title: 'Nazwa i znaczniki rozmowy', topics: ['general.name', 'general.userTag', 'general.botTag'], body: [
    ['p', 'Znaczniki to początek każdej kwestii w rozmowach wzorcowych i w kontekście czatu (domyślnie „Ty:” i „AI:”). Sieć po nich rozpoznaje, kto mówi, i wie, że po „AI:” ma odpowiedzieć.'],
    ['tip', 'Po zmianie znaczników trzeba dostroić model ponownie. Model dostrojony pamięta znaczniki, na których go uczono, i czat ich używa.'],
  ] },
  { id: 'logi', group: 'Ustawienia', title: 'Logi: co i kiedy się stało', topics: ['logi', 'logi-poziomy'], body: [
    ['p', 'Zakładka „Logi” (pod Ustawieniami) zapisuje zdarzenia z panelu z dokładnym czasem. Gdy coś przestaje działać, sprawdzasz tu, <b>w którym momencie</b> i <b>przy czym</b> pojawił się pierwszy błąd lub ostrzeżenie.'],
    ['table', ['Ważność', 'Kolor', 'Przykłady'], [
      ['Błąd', 'czerwony', 'nauka przerwana błędem, plik nie dał się odczytać, publikacja na GitHub odrzucona, błąd strony lub wątku silnika'],
      ['Ostrzeżenie', 'złoty', 'źródło niedostępne (CORS), ostrzeżenia formatowania dokumentu, pominięte znaki w nauce, nauka zatrzymana ręcznie'],
      ['Informacja', 'niebieski', 'start panelu (z wersją), nowy lub usunięty dokument, sprawdzenie źródła, początek i koniec nauki, publikacja, aktywny model'],
      ['Szczegóły', 'szary', 'czas odpowiedzi czatu, wczytanie modelu do pamięci, zmiana statusu dokumentu – domyślnie ukryte'],
    ]],
    ['steps', [
      ['Zawęź', 'Zostaw zaznaczone „Błąd” i „Ostrzeżenie”, wybierz obszar (np. nauka, research, github) albo wpisz słowo w wyszukiwarkę.'],
      ['Znajdź pierwszy problem', 'Logi są od najnowszych – przewiń do najstarszego błędu z serii i zobacz, co działo się tuż przed nim (włącz „Informacja” i „Szczegóły”).'],
      ['Rozwiń szczegóły', 'Przy wielu wpisach jest „Szczegóły”: adres, ustawienia nauki, lista plików, ślad błędu (stos).'],
      ['Zapisz', '„Pobierz logi” zapisuje widoczne wpisy do pliku .txt – możesz go komuś wysłać.'],
    ]],
    ['tip', 'Komunikaty o błędach (czerwone powiadomienia) trafiają do logów same, z nazwą zakładki. Każdy wpis ma też wersję panelu, więc widać, czy błąd pojawił się po aktualizacji.'],
    ['p', `Logi są tylko w tej przeglądarce (nie idą na GitHub). Zapisywanych jest najwyżej 5000 ostatnich wpisów; starsze usuwają się same.`],
  ] },
  { id: 'dane-w-przegladarce', group: 'Ustawienia', title: 'Dane w tej przeglądarce i wersje', topics: ['dane-w-przegladarce', 'wersje'], body: [
    ['p', 'Wszystko – dokumenty, źródła Researchu, rozmowy wzorcowe, historia rozmów, ustawienia, modele i logi – jest zapisane lokalnie, w bazie IndexedDB tej przeglądarki na tym komputerze. Na GitHub trafia tylko to, co sam wyślesz przy publikacji. Token GitHub i motyw dzień/noc są zapamiętane w tej przeglądarce (localStorage).'],
    ['p', 'Ustawienia → „Dane w tej przeglądarce” pokazują, ile jest dokumentów, rozmów, modeli, źródeł i logów oraz ile miejsca zajmują. Wyczyszczenie danych strony w przeglądarce usuwa wszystko – modele zabezpieczysz plikiem albo publikacją na GitHub, a dane publikacją z zaznaczonymi checkboxami.'],
    ['p', '<b>Resetuj wszystko</b> (na dole Ustawień) usuwa z tej przeglądarki dokumenty, źródła, rozmowy wzorcowe, historię rozmów, modele, logi, profile, własne pakiety, grupy kategorii i ustawienia, po czym program startuje jak za pierwszym razem. Token GitHub i motyw zostają. Przed resetem okno pokazuje, ile czego zostanie usunięte. Nie da się tego cofnąć, więc najpierw możesz „Zapisz dane do pliku”. Reset nie przywraca rzeczy usuniętych wcześniej – te wrócą tylko z pliku z danymi albo z „Wczytaj z GitHub”.'],
    ['p', 'Wersje: <b>program</b> (widoczna obok nazwy), <b>silnik</b> (budowa sieci – modele z innej wersji głównej się nie wczytają), <b>reguły formatowania</b> (zapisywana przy każdym dokumencie), <b>format pliku modelu</b>, <b>schemat bazy</b>.'],
  ] },
];

// temat → id działu
export const TOPIC = {};
for (const s of SECTIONS) { TOPIC[s.id] = s.id; (s.topics || []).forEach(t => { TOPIC[t] = s.id; }); }
