# Kontynuacja pracy (np. na innym koncie)

Plik dla osoby albo asystenta AI, który przejmuje pracę bez historii wcześniejszych rozmów. Zawiera stan projektu, ustalenia z właścicielem, sposób pracy i rzeczy otwarte. Szczegóły techniczne są w pozostałych plikach `docs/`, a zasady repo w [CLAUDE.md](../CLAUDE.md).

**Na start nowej rozmowy** wystarczy napisać: *„Pracujemy nad repo michalstankiewicz4-cell/AI. Przeczytaj CLAUDE.md i docs/kontynuacja.md, potem kontynuujemy.”*

## 1. Co to jest

- AI do rozmów na tematy prawne: własna mała sieć (transformer) uczona **w przeglądarce**. Najpierw uczy się języka z dokumentów (model bazowy), potem odpowiadania z rozmów wzorcowych (model dostrojony).
- Panel administracyjny bez logowania, jedna strona statyczna na GitHub Pages: https://michalstankiewicz4-cell.github.io/AI/
- Repo: `michalstankiewicz4-cell/AI`, gałąź `main`. Workflow `.github/workflows/static.yml` publikuje całe repo po każdym wypchnięciu.
- Docelowo AI ma być zintegrowane z projektem Lexsalus/PiK. W tym repo jest **tylko AI**, bez serwisu PiK.
- Wersja: `js/version.js` (obecnie 0.17.x), historia w [CHANGELOG.md](../CHANGELOG.md).

## 2. Ustalenia z właścicielem (ważne)

- **Język:** interfejs, dokumentacja, Pomoc i rozmowa – po polsku.
- **Nie dodawać własnych pomysłów** – tylko proponować i czekać na decyzję. Przy propozycjach mówić, czy są **uniwersalne** (dla każdej dziedziny / każdego przypadku), czy **jednorazowe** – właściciel woli uniwersalne.
- **Bez automatu:** AI samo nie sprawdza źródeł i samo się nie doucza. Każda zmiana danych do nauki jest zatwierdzana ręcznie.
- „**Wiki**” w ustach właściciela = zakładka **Pomoc** (`js/help/content.js`). Nowa funkcja = opis w Pomocy, nowy przycisk = podpowiedź w `js/ui/tips.js`, nowa ikona [?] = temat w Pomocy.
- **Katalog tekstów jednolitych** (`katalog-tj/`): nigdzie (kod, Pomoc, dokumentacja, commity) nie dodawać informacji o pochodzeniu tych danych. Katalog jest kopią w repo, aktualizowaną skryptem z API ELI.
- **Token GitHub:** tylko w Ustawieniach panelu, zapisany wyłącznie w `localStorage`. Nigdy w repo, w plikach modeli, w eksporcie danych, w logach ani w rozmowie. Nie prosić o niego w czacie.
- **Repo jest publiczne:** opublikowane dokumenty i rozmowy widzi każdy – dlatego checkboxy danych przy publikacji są domyślnie wyłączone, a okno ostrzega (także o komentarzach i doktrynie bez wolnej licencji).
- Operacje nieodwracalne (force push, usuwanie danych) – tylko po wyraźnej zgodzie.

## 3. Stan na dziś

- Program ma wszystkie zakładki: Pulpit (profile), Research, Dokumenty, Formatowanie, Nauka, Rozmowy wzorcowe, Dostrajanie, Historia rozmów, Modele, Ustawienia, Logi, Pomoc oraz czat. Opis: [panel.md](panel.md).
- **Żaden model nie jest jeszcze wyuczony.** Właściciel zresetował dane w przeglądarce („Resetuj wszystko”) i ma dodane źródła w Researchu. Na GitHub nie ma opublikowanych danych (`data/`) ani modeli (`models/`).
- Ustalony przebieg pracy: **profil → pakiet (źródła, akty, hasła Wikipedii, pytania) → Formatowanie (zatwierdzanie, ewentualnie „Przygotuj dla AI” i wczytanie wyniku, sprawdzenie w Tabeli i Strukturze) → Nauka → rozmowy wzorcowe (pytania z pakietu, kazusy z orzeczeń) → Dostrajanie → czat i poprawki**.
- Zalecenia dla danych (już przekazane właścicielowi): format ustalić przed pierwszą nauką; Markdown (`#`, `*`) jest w słowniku, JSON nie opłaca się dla małej sieci; szablon sieci „średnia” na początek; tekst ogólny (Wikipedia, stenogramy) domyślnie 20%.
- Pakiety wbudowane: **Prawo pracy**, **Prawo bankowe i kredyty** (CHF, SKD, zwrot prowizji, KNF, SAOS). Do tego „Pakiet z katalogu t.j.” – 15 dziedzin prawa.

## 4. Jak pracować

```
python3 -m http.server 8000                    # panel: http://localhost:8000
node tests/run.js                              # testy w Node – muszą przechodzić przed wypchnięciem
node tests/e2e/panel.e2e.mjs                   # w przeglądarce (Playwright): także research.e2e.mjs i ocr.e2e.mjs
node tools/katalog-tj.mjs sprawdz | aktualizuj # kopia katalogu tekstów jednolitych z API ELI (wymaga internetu)
```

- Testy e2e potrzebują Playwright i Chrome; ścieżki podaje się zmiennymi `PLAYWRIGHT` (moduł `playwright/index.mjs`) i `CHROME`. Serwisy zewnętrzne (Sejm, SAOS, Wikipedia, Cellar, SN, portal orzeczeń) są w testach **udawane** – działania z prawdziwymi serwisami (CORS) da się sprawdzić tylko w przeglądarce właściciela.
- Każda zmiana na `main`: podbicie `app` w `js/version.js` (poprawka → ostatnia cyfra, funkcja → środkowa), wpis w CHANGELOG, aktualizacja `docs/` i README, gdy zmienia się zachowanie; zmiana reguł formatowania podbija `cleaner`. Zasady: [wersjonowanie.md](wersjonowanie.md).
- Nowe ustawienie: `SCHEMA` w `js/core/settings.js` i `fieldsForm` w zakładce, której dotyczy. Nowy plik: wpis w [architektura.md](architektura.md).
- Wdrożenie: po wypchnięciu sprawdzić przebieg „Deploy static content to Pages” (`gh run list -R michalstankiewicz4-cell/AI -L 1`). Zdarza się jednorazowy błąd GitHuba przy wdrożeniu – wtedy ponowić przebieg.
- Odpowiedzi dla właściciela: krótko, po polsku, bez opisywania kroków; na końcu co jest gotowe, co sprawdzić i ewentualne propozycje (z oznaczeniem uniwersalne/jednorazowe).

## 5. Ograniczenia i rzeczy do sprawdzenia

- Nowe źródła (Cellar po CELEX, SN i portal orzeczeń po sygnaturze) działają tylko, jeśli serwis zezwala na pobieranie z przeglądarki (CORS) – nie było jak tego sprawdzić na żywo. „Sprawdź” przy źródle pokaże wynik.
- Odczyt strony HTML aktu z ELI (tylko część „Tekst jednolity”, bez obwieszczenia i przypisów) napisany według opisu budowy strony; warto obejrzeć pierwszy pobrany akt w „Strukturze”.
- Skrypt katalogu aktualizuje numery i zmiany istniejących aktów; nie dopisuje nowych aktów do dziedzin.
- Mała sieć myli numery artykułów – czat sprawdza powołane przepisy wobec biblioteki (✓ ✗ ?).

## 6. Propozycje zgłoszone, niewdrożone (czekają na decyzję)

- Reset, który po wyczyszczeniu wczytuje ostatnio opublikowane dane z GitHub (uniwersalne).
- Jeden przycisk „pobierz cały pakiet” (źródła, akty, hasła, pytania naraz) (uniwersalne).
- Automat na GitHub uruchamiający `tools/katalog-tj.mjs sprawdz` np. raz w tygodniu i zakładający zgłoszenie przy zmianach (uniwersalne).
- Eksport CSV z widoku „Tabela” (uniwersalne; właściciel wybrał na razie samą Tabelę).

## 7. Gdzie czego szukać

| Temat | Plik |
|---|---|
| zakładki i przyciski | [panel.md](panel.md) |
| moduły i pliki | [architektura.md](architektura.md) |
| dokumenty, formatowanie, struktura aktów, kategorie, licencje, katalog t.j., zmiany po t.j. | [dane.md](dane.md) |
| nauka, dostrajanie, sprzęt | [nauka.md](nauka.md) |
| pliki modeli, publikacja i wczytywanie z GitHub | [modele.md](modele.md) |
| testy | [testy.md](testy.md) |
| opis dla użytkownika | zakładka Pomoc (`js/help/content.js`) |
