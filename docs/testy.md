# Testy

## W Node (bez przeglądarki)

```
node tests/run.js
```

Wymaga Node 18+. Uruchamia wszystkie pliki `tests/*.test.js`:

| Plik | Co sprawdza |
|---|---|
| `cleaner.test.js` | reguły formatowania na typowym tekście z PDF (stopki, numery stron, przeniesienia, łączenie linii z zachowaniem struktury, zapis „art.”/„§”, cudzysłowy, ligatury, twarde spacje), ostrzeżenie o kodowaniu, formatowanie kwestii, odczyt rozmów wzorcowych z błędami |
| `engine.test.js` | silnik w izolowanym kontekście (jak wątek): nauka, zgodność szybkiego generowania (pamięć KV) z pełnym przejściem sieci, dostrajanie z maskowaniem, odpowiedź po dostrojeniu, błąd dla znacznika ze znakiem spoza słownika |
| `github.test.js` | publikacja na atrapie GitHub API: tylko zaznaczone pliki w commicie, nazwa pliku z wersją, ustawienia i wersje w pliku modelu, `index.json`, token nie trafia do plików |
| `search.test.js` | wyszukiwanie w bibliotece: słowa i rdzenie, fragmenty, kolejność wyników, mniejsza waga dokumentów nieaktualnych |
| `tjcatalog.test.js` | katalog tekstów jednolitych: akt z wiersza katalogu, pakiet (akty główne / wszystkie), kopia `katalog-tj/` (dziedziny, „jeszcze nie obowiązuje” na dziś), odświeżenie z nowym numerem t.j., skrypt `tools/katalog-tj.mjs` (nowszy t.j., bez zmian), poprawność kopii w repozytorium; zmiany po t.j. z API ELI; sygnatury i adres portalu orzeczeń; sprawdzanie przepisów w odpowiedzi |
| `datatable.test.js` | widok „Tabela”: wiersze przepisów i rozmów, pusty tekst, duplikat, brak licencji, zły odnośnik (akty spoza biblioteki pomijane), sortowanie z numerami, filtr |
| `structure.test.js` | podział aktu na artykuły, paragrafy i ustępy (z indeksem górnym), odnośniki z nazwą aktu i bez, graf powiązań między aktami („cytowany przez”), eksport JSONL |
| `corpus.test.js` | mieszanie korpusu: dokumenty prawnicze w całości, ogólne do ustalonego udziału, 0% bez ogólnych, same ogólne gdy brak prawniczych |
| `help.test.js` | każda ikona [?] w kodzie i każde pole ustawień ma dział w Pomocy, przykłady reguł pokazują zmianę, odnośniki w Pomocy prowadzą do istniejących działów |
| `reader.test.js` | Word (.docx), OpenDocument (.odt), RTF (strona kodowa 1250, Unicode), rozpakowywanie ZIP |

## W przeglądarce (Playwright)

```
npm i -D playwright              # raz
node tests/e2e/panel.e2e.mjs     # cały panel
node tests/e2e/ocr.e2e.mjs       # PDF i OCR
node tests/e2e/research.e2e.mjs  # Research (źródła, katalog, API, tekst ogólny)
```

Skrypty same uruchamiają serwer z plikami repo. Zmienne środowiskowe:
- `CHROME` – ścieżka do Chrome, jeśli Playwright nie ma własnej przeglądarki,
- `PLAYWRIGHT` – ścieżka do modułu Playwright, jeśli nie jest zainstalowany w repo.

Zrzuty ekranu trafiają do `tests/e2e/out/`, który git pomija.

| Plik | Co sprawdza |
|---|---|
| `panel.e2e.mjs` | (m.in. fragmenty z biblioteki pod odpowiedzią czatu)  wgranie pliku w Windows-1250 → statystyki → formatowanie → zatwierdzenie → formatowanie ponowne („Bez efektu”) → [?] do Pomocy → nauka → wczytanie rozmów wzorcowych (z błędną) → dostrajanie → czat → ocena → rozmowa do zestawu → podgląd budowy → okno publikacji (wersja w nazwie, ostrzeżenie) → „Wczytaj z GitHub” na podstawionych plikach → dymki [?] na ekranie → motyw noc; brak błędów w konsoli, Resetuj wszystko (potwierdzenie z liczbami, „Anuluj”, pusta baza, token i motyw zostają), sprawdzanie przepisów w odpowiedzi czatu |
| `research.e2e.mjs` | Research na podstawionych serwisach: strona www (2 nowe dokumenty → pobranie → zmiana strony: 1 nowy, 2 pobrane), API ELI (filtr tytułów, pobranie z ELI i datą zmiany, wykrycie zmiany aktu), serwis niedostępny/CORS, „czy już pobrany” po adresie i po treści, ostrzeżenie o duplikacie przy wgrywaniu, katalog znanych źródeł („Dodaj”, „Dodaj wszystkie”), API (JSON) na przykładzie SAOS, stenogramy Sejmu (tylko dni, które już były; pobrane jako ogólne), Wikipedia (zalążki pomijane, licencja w opisie), plakietki „ogólny” w Dokumentach, podział prawnicze/ogólne w Nauce, pakiet Prawo pracy (źródła bez duplikatów, akty po ELI z pominięciem innego tytułu i błędem, hasła Wikipedii jako ogólne, licznik „Brakuje”), kategorie (filtr w Dokumentach i Formatowaniu, „nieaktualny” przy nowej wersji aktu), pytania z pakietu do uzupełnienia, nowszy tekst jednolity z podmianą w pakiecie, własny pakiet i plik pakietu, pełne orzeczenia z SAOS, plik z danymi (zapis i wczytanie), grupy kategorii (filtr w wierszach, kolory, edycja grup), pakiet Prawo bankowe i kredyty (źródła z kategoriami), przygotowanie dla AI (plik z instrukcją i znacznikami, wczytanie wyniku, wersja od AI zostaje po formatowaniu ponownym), profile (nowy profil z szablonem, filtr dokumentów, „Pokaż wszystko”, kategorie nowych dokumentów, powrót do wszystkich profili z poprzednimi ustawieniami), struktura aktu (spis artykułów, odnośnik do innego aktu, „Cytowany przez”, „← Wstecz”, JSONL), kazus z orzeczenia, licencja („licencja?” znika po wpisaniu wolnej licencji), Tabela (przepisy, filtr „brak licencji”, szukanie, sortowanie, wiersz otwiera Strukturę, rozmowy z kazusem i edycja), Logi (ostrzeżenie o niedostępnym źródle, informacje, ukryte szczegóły, wyszukiwanie, nieobsłużony błąd zapisany na żywo), katalog t.j. (dziedziny, pakiet, tekst z HTML ELI bez obwieszczenia i przypisów, zmiany po t.j. z katalogu i z API ELI, odświeżenie z nowym numerem t.j., uwaga w Dokumentach i Strukturze), Cellar po CELEX, SN i portal orzeczeń po sygnaturze (tylko dokładna sygnatura) |
| `ocr.e2e.mjs` | OCR strony prostej, do góry nogami, bokiem (90° i 270°), przekrzywionej o 4° (zmierzony kąt); PDF z warstwą tekstową (bez OCR) i PDF-skan do góry nogami (OCR + obrót) |

Przed wypchnięciem na `main` musi przechodzić `node tests/run.js`. Testy w przeglądarce uruchamia się po zmianach w panelu, odczycie plików albo silniku.
