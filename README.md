# URS | Univerzitný rezervačný systém UNIZA

Interaktívny semestrálny projekt pre Žilinskú univerzitu v Žiline. Predstavuje rezervácie miestností a techniky na Fakulte riadenia a informatiky (FRI) a Fakulte elektrotechniky a informačných technológií (FEIT). Ide o prezentačný prototyp s fiktívnymi používateľmi, zdrojmi a termínmi. Neposkytuje skutočné univerzitné rezervácie.

## Spustenie

V koreňovom priečinku spustite `python3 -m http.server 8765 --bind 127.0.0.1` a otvorte [lokálnu ukážku](http://127.0.0.1:8765/). Aplikácia používa čisté HTML, CSS a JavaScript bez externých závislostí. Písma, fotografie a ikony sa načítavajú lokálne.

## Predvedenie systému

1. Vyberte fakultu a jednu zo štyroch hlavných rolí. **Študent** rezervuje verejne dostupné zdroje, **Zamestnanec** má prístup aj k vyhradeným pracoviskám, **Správca** rozhoduje o žiadostiach na zverené zdroje a **Administrátor** spravuje inventár, roly a pravidlá fakulty.
2. Ako študent FRI vyberte **Nová rezervácia**, otvorte seminárnu miestnosť **A101** a potvrďte voľný budúci termín. Výsledok nájdete v časti **Moje rezervácie**.
3. V laboratóriu **B204** odošlite žiadosť a poznačte si číslo rezervácie. V ponuke profilu vyberte prideleného správcu (**Martin Kováč · Správca**), otvorte žiadosť a schváľte alebo zamietnite ju. Po návrate do študentského účtu otvorte upozornenie o rozhodnutí.
4. Pri vyhradených pracoviskách **B305** (FRI) a **AT301** (FEIT) odošlite žiadosť ako zamestnanec. V prepínači účtu v záhlaví vyberte príslušného správcu v skupine **Správca** (**Peter Malík · Správca** na FRI, **Juraj Danko · Správca** na FEIT) a žiadosť posúďte.
5. V záhlaví prepnite fakultu na **FEIT**. Rezervujte si miestnosť **EL101** a porovnajte rezervácie a kalendár na oboch fakultách. Správca môže v časti **Správa dostupnosti** zablokovať a opäť uvoľniť termín.
6. Ako administrátor pridajte alebo upravte zdroj v inventári FEIT a overte oddelenie údajov prepnutím späť na FRI. Predvolené ukážkové účty majú rolu chránenú; na predvedenie zmeny roly v časti **Používatelia a roly** slúžia doplnkové účty na každej fakulte.
7. Pri náhodnom obnovení stránky (`sessionStorage`) zostanete v aktívnej fakulte, účte aj na aktuálnej obrazovke. Nová samostatná relácia sa začína výberom fakulty. **Obnoviť demo** po potvrdení obnoví obe fakulty, vyčistí stav relácie a vráti vás na úvodný výber fakulty.

## Údaje a fotografie

Každá fakulta má vlastné údaje v `localStorage`; stav aktívnej karty prehliadača sa uchováva v `sessionStorage`. Pri prvom otvorení a obnovení ukážky sa termíny odvodzujú od aktuálneho dátumu v Žiline (`Europe/Bratislava`).

Fotografie interiérov a vybavenia sú čisto ilustračné (označené ako **Ilustračná fotografia**) a pochádzajú z fotobanky Pexels. Fotografiu kampusu UNIZA poskytol zadávateľ projektu a potvrdil súhlas s jej použitím na webe projektu.

## Nasadenie na GitHub Pages

Pri každom odoslaní zmien do vetvy `main` spustí GitHub Actions skript `sh scripts/build.sh`, pripraví priečinok `dist/` a nasadí jeho obsah na [GitHub Pages](https://misha759.github.io/urs-uniza/). Rovnaký postup možno spustiť ručne v záložke **Actions**. V nastaveniach **Pages** je zdrojom nasadenia **GitHub Actions**.

Produkčnú verziu môžete lokálne overiť príkazmi `sh scripts/build.sh` a `python3 -m http.server 8765 --bind 127.0.0.1 --directory dist`. Balík obsahuje iba aplikáciu, písma, licencie a vizuálne podklady.
