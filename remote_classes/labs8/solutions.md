## ćw. 1

Po rozbiciu wpisz w konsoli stan. Co się dzieje i dlaczego? 

Po rozbiciu i wpisaniu w konsoli 'stan', wyskakuje błąd 'ReferenceError: Can't find variable: stan'.
Dzieje się tak, ponieważ kod skryptu jest ładowany jako moduł (\<script type="module">), a każdy moduł ma własny, izolowany zasięg (scope) dla swoich zmiennych.
Podczas zajęć 07 zmienne było widać, ponieważ kod był ładowany jako zwykły skrypt i zmienna const miała globalny zasięg w obrębie skryptu.

Zmienne modułów nie mają zasięgu globalnego, a main.js jest osobnym modułem, zatem widok.js musi sam zaimportować stan z modułu stan.js.
Bez tego widok.js nie miałby dostępu do zmiennych z main.js (w tym do stanu strony).
Mimo wszystko, każdy import dostaje de facto ten sam obiekt, więc spójność stanu zostaje zachowana.

## ćw. 2

Zmień na chwilę adres na brak.json. Jaki status pokazuje Network? 

Po zmianie adresu na 'brak.json', Network pokazuje dla tego pliku status 404 (Not Found), ponieważ taki plik nie istnieje w projekcie.

Czy bez warunku if (!odpowiedz.ok) fetch sam zgłosiłby błąd? Po co ten warunek?

Bez warunku if (!odpowiedz.ok) fetch sam nie zgłosiłby błędu, ponieważ mimo wszystko dostał odpowiedź z serwera i nie było żadnego błędu sieciowego.
Po prostu status odpowiedzi nie jest odpowiedni, dlatego należy sprawdzić go osobno przed wykonywaniem dalszej części kodu.
Nie można z góry zakładać, że każda odpowiedź przychodząca z serwera jest poprawna.