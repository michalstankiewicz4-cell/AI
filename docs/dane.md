# Dane: dokumenty, odczyt, formatowanie, rozmowy wzorcowe

Formatowanie (`js/cleaner/`) pilnuje, żeby do nauki i dostrajania nie przedostały się błędy: zły zapis znaków, śmieci z PDF-ów, numery stron, powtórzenia. Wgrany dokument (zakładka *Dokumenty*) od razu przechodzi przez odczyt i formatowanie. Wynik z raportem czeka w zakładce *Formatowanie* na zatwierdzenie, a do nauki trafiają tylko zatwierdzone. Każdą regułę można wyłączyć w zakładce *Formatowanie → Ustawienia formatowania*.

## Dokumenty

Zakładka *Dokumenty* to biblioteka: każdy plik ma ikonkę rodzaju, nazwę, datę, opis, **adres źródła** i oryginalny tekst, więc formatowanie można powtórzyć. Przy wgraniu liczony jest skrót treści (SHA-256): ten sam tekst wgrany drugi raz, także pod inną nazwą, zostaje rozpoznany. Dokumenty pobrane w zakładce *Research* mają adres źródła, a akty z API Sejmu także identyfikator ELI i datę zmiany w API (`changeDate`), po której Research rozpoznaje zmienione akty. Statusy w zakładce *Formatowanie*:
- **do sprawdzenia** – po wgraniu albo gdy ponowne formatowanie zmieniło wynik zatwierdzonego dokumentu,
- **zatwierdzony** – bierze udział w nauce i można go chwilowo wyłączyć,
- **odrzucony**.

Oznaczenie **ogólny** (`general`) mają dokumenty z tekstem ogólnym – zwykłą polszczyzną zamiast prawa (Wikipedia, stenogramy Sejmu albo oznaczone ręcznie). W nauce idą tylko do ustalonego udziału (zob. [nauka.md](nauka.md)). Artykuły z Wikipedii mają w opisie licencję CC BY-SA 4.0 i adres artykułu jako podanie źródła.

### Odczyt plików (`js/reader/`)

| Rodzaj | Rozszerzenia | Jak |
|---|---|---|
| tekst | .txt | kodowanie rozpoznawane samo: UTF-8, a przy „krzaczkach” Windows-1250 albo ISO-8859-2 (to, które daje najwięcej polskich liter) |
| strona | .html, .htm | bez skryptów, stylów, menu, nagłówków i stopek; jeśli strona ma `<main>` albo `<article>`, brana jest tylko ta część |
| Markdown | .md | bez znaczników, linki zostają jako tekst |
| Word | .docx | akapity, tabulatory, łamania wierszy; spis treści i przypisy pominięte; **automatyczna numeracja list nie jest zapisana w treści pliku**, więc jej nie ma |
| OpenDocument | .odt | akapity i nagłówki, przypisy pominięte |
| RTF | .rtf | tekst bez formatowania, strona kodowa z pliku (domyślnie 1250), znaki Unicode |
| stary Word | .doc | nieobsługiwany: komunikat o zapisie jako .docx albo PDF |
| PDF | .pdf | warstwa tekstowa; strona, która ma mniej niż 30 znaków tekstu, jest renderowana (skala 2) i czytana przez OCR |
| obraz | .png, .jpg, .jpeg, .webp, .bmp, .gif | OCR; orientacja EXIF zdjęć z telefonu uwzględniana |

### OCR i położenie strony

Tesseract.js z modelem polskim (`vendor/tesseract`), tylko silnik LSTM.
1. **Bokiem czy nie:** odczyt pomniejszonej strony (ok. 1000 px) z ramkami linii tekstu. Jeśli linie są w sumie wyższe niż szersze, strona leży bokiem.
2. **Który obrót:** dla strony bokiem porównywane są 90° i 270°, dla pozostałych 0° i 180°. Wygrywa obrót z największą liczbą poprawnych słów (min. 3 litery) przy najwyższej pewności, bo tekst do góry nogami daje same błędy. Gdy 0° jest pewne (≥ 80%, ≥ 15 słów), 180° nie jest sprawdzane.
3. **Pod kątem:** właściwy odczyt w pełnej rozdzielczości z `rotateAuto`. Tesseract mierzy nachylenie linii i prostuje obraz, a zmierzony kąt trafia do raportu.

Raport ma linię **Odczyt** (np. „12 stron · z warstwy tekstowej: 10 · OCR: 2 (średnia pewność 91%) · obrócone: str. 7 o 180° · wyprostowane: str. 8 o −3,5°”). Strona z pewnością poniżej 60% dostaje ostrzeżenie. Test: `tests/e2e/ocr.e2e.mjs`.

### Reguły formatowania (w kolejności działania)

| Reguła | Co robi |
|---|---|
| Ujednolicenie zapisu liter | NFC (ą jako jeden znak), ligatury ﬁ ﬂ → fi fl |
| Znaki niewidoczne i sterujące | usuwa miękkie dzielenie, znaki zerowej szerokości, BOM i znaki sterujące; twarde spacje i tabulatory → spacje, `\r\n` → `\n` |
| Wyrazy przeniesione | „przedawnie-⏎nia” → „przedawnienia” |
| Numery stron, nagłówki, stopki | linie typu „12”, „- 12 -”, „Strona 3 z 40”, „3/40” i krótkie linie powtarzające się co najmniej N razy |
| Łączenie złamanych linii | skleja linie złamane w połowie zdania; nigdy nie dokleja linii zaczynających się od „Art.”, „§”, „Rozdział”, „Dział”, „Tytuł”, „Księga”, „Oddział”, „Załącznik”, „1)”, „a)”, „1.”, „–” |
| Cudzysłowy i apostrofy | wszystkie warianty → „…”, apostrofy → ' |
| Myślniki i łączniki | między spacjami „ – ”, wewnątrz wyrazu „-” |
| Interpunkcja | „…” → „...”, bez spacji przed przecinkiem i kropką, „!!!” → „!”, spacja po przecinku |
| Zapis oznaczeń prawnych | „art.5” → „art. 5”, „§1” → „§ 1”, „ust.2” → „ust. 2”, „pkt. 3” → „pkt 3”, „lit.a” → „lit. a”, „Dz.U.” → „Dz. U.” |
| Dozwolone znaki | usuwa znaki spoza listy i wypisuje je w raporcie |
| Spacje i puste linie | jedna spacja, najwyżej jedna pusta linia |
| Powtórzone akapity | usuwa akapit, który już wystąpił w dokumencie |

Dozwolone znaki: litery polskie i łacińskie, cyfry, spacja, koniec linii oraz `. , ; : ! ? ( ) [ ] „ ” ' - – § % / & * + = < > @ # °` oraz indeksy górne `⁰¹²³⁴⁵⁶⁷⁸⁹` (art. 385¹). Dodatkowe dopisuje się w *Ustawieniach formatowania*.

### Raport i statystyki

Raport: zmiany według reguł, usunięte znaki (z kodem Unicode w dymku), ostrzeżenia:
- podejrzenie złego kodowania („Ä…” zamiast „ą”),
- dużo usuniętych znaków,
- bardzo krótki tekst,
- bardzo krótkie linie (tabela, spis treści),
- dużo cyfr (tabela, wykaz),
- mało pewny OCR.

Po wgraniu, wklejeniu i każdym formatowaniu pojawia się okno **statystyk** (`ui/modals/format-stats.js`): suma zmian, znaki przed i po (z procentem skrócenia), akapity, wykres zmian według reguł, usunięte znaki, ostrzeżenia. Przy wielu dokumentach jest suma i lista dokumentów.

**Formatuj ponownie** (jeden dokument albo wszystkie) dodaje sekcję **„Czy to coś dało?”**, czyli porównanie z poprzednim wynikiem:
- werdykt: „Dało efekt” (ile linii nowych i usuniętych, zmiana liczby ostrzeżeń, czy zatwierdzony dokument wrócił do sprawdzenia) albo „Bez efektu: wynik identyczny jak poprzednio”,
- tabela *poprzednio / teraz / różnica*: znaki po formatowaniu, akapity, zmiany reguł, usunięte znaki, ostrzeżenia,
- reguły, które zadziałały inaczej (z oznaczeniem *włączona*/*wyłączona*),
- informacja, jeśli poprzednio użyto starszej wersji reguł,
- przykłady zmienionych linii jako pary *było/jest* z wyróżnionym zmienionym fragmentem; pary dobierane są po najdłuższym wspólnym początku.

### Wersja reguł

Każdy dokument zapamiętuje wersję reguł (`VERSIONS.cleaner`), którą go sformatowano. Po zmianie reguł starsze są oznaczone, a „Formatuj wszystkie ponownie” stosuje aktualne reguły do oryginałów.

### Kategorie (plakietki)
Dokument ma listę kategorii `tags`. Część nadaje się sama według pochodzenia (`autoTags`): *akt prawny* (ELI), *orzeczenie* (SAOS), *Wikipedia*, *stenogram Sejmu*, nazwa pakietu; dochodzą kategorie źródła z Researchu. Pobranie nowszej wersji tego samego aktu (ten sam ELI) albo nowszego tekstu jednolitego oznacza starszy dokument jako **nieaktualny**. Po kategoriach filtruje się Dokumenty i Formatowanie (kilka zaznaczonych = wszystkie naraz).

### Grupy kategorii
Kategorie są zebrane w grupy (kv `tagGroups`, domyślne w `js/core/taggroups.js`): Rodzaj dokumentu, Dziedzina, Źródło, Stan; reszta w „Inne”. Grupa daje kolor plakietki i wiersz w filtrze; nie zmienia kategorii dokumentów.

### Wersja od zewnętrznego AI
`aiText` (z `aiAt`): tekst sformatowany przez zewnętrzne AI (przez *Przygotuj dla AI* → *Wczytaj wynik od AI*). Ma pierwszeństwo przed wynikiem reguł także przy formatowaniu ponownym; raport formatowania dalej dotyczy reguł. Dokument dostaje kategorię „sformatowany przez AI”.

### Struktura aktu i odnośniki
`js/core/structure.js` dzieli tekst aktu na artykuły (`Art. 385¹.`), paragrafy (`§ 1.`) i ustępy (`1.`), z rozdziałem. Odnośniki („art. 69 Prawa bankowego”, „art. 385¹ § 1 k.c.”, „art. 5”) są rozpoznawane w treści i łączone z przepisami biblioteki po skrócie aktu (k.c., k.p.c., k.p., k.k., pr. bank., u.k.k., u.k.h., u.r.f., u.o.k.k., RODO) albo nazwie dokumentu; bez nazwy aktu – ten sam akt. Eksport JSONL: `{akt, eli, przepis, art, par, ust, rozdzial, tekst, odnosniki}` na wiersz. Najlepiej działa na aktach sformatowanych przez AI.

### Tabela i problemy
`js/core/datatable.js` robi z przepisów (`provisionRows`) i rozmów (`dialogRows`) wiersze z listą problemów: *pusty tekst*, *duplikat* (ten sam tekst bez wielkości liter i spacji; przepisy od 20 znaków, pytania od 10), *brak licencji* (pusta licencja dokumentu), *zły odnośnik* (`buildGraph().actOf` znajduje akt w bibliotece, ale nie ma w nim artykułu). Niczego nie zmienia w danych.

### Katalog tekstów jednolitych (`katalog-tj/`)
Kopia w repozytorium, czytana z tej samej strony (adres w ustawieniu Researchu `catalogUrl`, domyślnie `katalog-tj/`): `dziedziny.json` = `{ updated, domains: [{ id, code, name, topics, acts, core }] }`, `dr-NN.json` = `{ id, code, name, updated, acts: [{ title, eli, short?, kind?, original?, core?, changes?: [{ eli, from? }] }] }`. „Jeszcze nie obowiązuje” liczone w panelu na dziś.

Sprawdzanie i aktualizacja (komputer z internetem, w folderze repozytorium):
```
node tools/katalog-tj.mjs sprawdz [dr-04 …] [--wszystkie]      # wypisuje różnice, nic nie zapisuje
node tools/katalog-tj.mjs aktualizuj [dr-04 …] [--wszystkie]   # to samo i zapis do katalog-tj/
```
Dla każdego aktu (domyślnie głównych, `--wszystkie` – całego katalogu) skrypt woła `changesAfterTj` z `js/core/sources.js`: jeśli jest nowszy tekst jednolity, podmienia numer i liczy zmiany po nim. Cztery zapytania naraz; bez połączenia z API ELI kończy się komunikatem. Po zapisie: `node tests/run.js`, wpis w CHANGELOG, wersja, commit.

### Zmiany po tekście jednolitym
`doc.changesAfter = { at, from: 'eli' | 'katalog', changes: [{ eli, title, from, pending }], newerTj }` i kategoria „zmiany po t.j.” (grupa Stan). `changesAfterTj(eli)`: obwieszczenie → akt bazowy („Tekst jednolity dla aktu”), próg = najwcześniejsza z dat stanu prawnego i ogłoszenia, „Akty zmieniające” aktu bazowego (`/references`) ogłoszone po progu plus sekcja „Nowelizacje po tekście jednolitym” obwieszczenia; data wejścia w życie z metadanych aktu bazowego, `pending` = jeszcze nie obowiązuje. Z pakietu z katalogu t.j. lista przychodzi z katalogu przy pobraniu aktu.

### Tekst aktu z HTML ELI
`js/reader/eli.js`: strona z jednostkami `div.unit[data-id]` – brana jest tylko sekcja z „Tekst jednolity” (`part_2`), bez „Treści obwieszczenia”, przypisów (`gloss-link`, `tooltip-text`, `gloss-section`) i nagłówków części; `<sup>1</sup>` → ¹; jednostka „art.” zagnieżdżona w ustępie lub punkcie (przytoczenie) zostaje w linii w cudzysłowie; linie z samymi etykietami („Art. 36a. 2.”, „1)”) łączą się z następną. `structure.js` rozpoznaje też § i ustępy z indeksem górnym (§ 1¹).

### Kazusy
Z orzeczenia (kategoria orzeczenie, wyrok albo uchwała) z sekcjami „Stan faktyczny”, „Analiza…”, „Rozstrzygnięcie” powstaje rozmowa wzorcowa „do uzupełnienia” (`source: 'kazus'`, `caseOf`, kategoria „kazus”): pytanie = stan faktyczny, odpowiedź = rozstrzygnięcie z analizą (przycięte).

### Licencja
`license` dokumentu. Akty i orzeczenia: „dokument urzędowy (art. 4 pr. aut.)” – nie są chronione prawem autorskim; Wikipedia: „CC BY-SA 4.0” (wymaga podania źródła). Dokument z kategorią komentarz, doktryna albo artykuł bez wolnej licencji ma plakietkę „licencja?”; okno publikacji ostrzega o nich, bo repozytorium jest publiczne.

### Profile
Profil (kv `profiles`) ma kategorie, szablon sieci, ustawienia nauki i dostrajania oraz aktywny model. Dokument należy do profilu, gdy ma jego kategorię (albo jest tekstem ogólnym, jeśli profil to dopuszcza); rozmowa wzorcowa – gdy ma kategorię profilu albo nie ma żadnej (wspólna); model – gdy powstał w profilu (`profileId`). Nauka bierze tylko dokumenty profilu.

### Plik z danymi
Ustawienia → *Zapisz dane do pliku* tworzy plik `{ format: 'ai-prawo-dane', version: 1, … }` z wybranymi częściami (ustawienia, dokumenty, rozmowy wzorcowe, historia, źródła, własne pakiety, profile). *Wczytaj dane z pliku* używa tego samego przywracania co „Wczytaj z GitHub”. Token nie trafia do pliku.

## Rozmowy wzorcowe

Plik `.txt`, każda kwestia w osobnej linii ze znacznikiem na początku, rozmowy oddzielone pustą linią:

```
Ty: Ile wynosi podstawowy termin przedawnienia?
AI: Sześć lat, a dla świadczeń okresowych i roszczeń związanych z działalnością gospodarczą trzy lata.
Ty: Od kiedy biegnie?
AI: Od dnia, w którym roszczenie stało się wymagalne.

Ty: Następna rozmowa…
AI: …
```

- Znaczniki ustawisz w *Ustawienia → Ogólne* (domyślnie `Ty:` i `AI:`).
- Linia bez znacznika jest doklejana do poprzedniej kwestii.
- Rozmowa zaczyna się od użytkownika, kwestie się przeplatają, a na końcu jest odpowiedź AI.
- Odpowiedź dłuższa niż limit (*Rozmowy wzorcowe → Ustawienia*) jest odrzucana.
- Każda kwestia przechodzi przez reguły z zakresu „kwestia” i zapisuje się w jednej linii.
- Błędne rozmowy nie są dodawane; raport podaje numer linii i powód.

Kilka wymian w jednej rozmowie uczy sieć korzystać z kontekstu.

Szkielety z pakietów (`draft: true`): pytanie bez odpowiedzi, plakietka „do uzupełnienia”, pomijane w dostrajaniu; po dopisaniu odpowiedzi („Uzupełnij”) zwykła rozmowa wzorcowa.

## Słownik modelu

Przy nauce od zera słownik obejmuje znaki z dokumentów oraz wszystkie znaki dopuszczane przez formatowanie i znaki znaczników rozmowy. Każdy znak, który przejdzie formatowanie, model umie więc zapisać i przeczytać.
