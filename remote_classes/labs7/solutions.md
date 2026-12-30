## ćw. 1

Dlaczego obsługa kliknięcia zmienia tylko stan i woła render(), zamiast od razu wpisać liczbę do textContent?

Obsługa kliknięcia zmienia tylko stan i woła render() do przeładowania strony, ponieważ uspójnia to widok całej strony w zależności od jej stanu. 
Gdyby obsługa kliknięcia wpisywała od razu liczbę do textContent, wówczas należałoby pamiętać o aktualizacji widoku (ustawieniu disabled, klasie max) osobno w każdym elemencie, na którym ustawiony jest EventListener (czyli np. osobno w obsłudze każdego przycisku).

## ćw. 2

Gdyby nazwa gry brzmiała <img src=x onerror=alert(1)>, co pokaże Twoja lista?

Przy kodzie źródłowym z li.textContent = el.nazwa, została dodana nowa gra o dosłownej nazwie "\<img src=x onerror=alert(1)>\" w formie tekstu.

Co by się stało przy li.innerHTML = el.nazwa?

Przy li.innerHTML = el.nazwa, po załadowaniu strony od razu wyświetla się komunikat przeglądarki "localhost:\[nr portu\] says 1". 
Po naciśnięciu "ok", zamiast tytułu nowej gry wyświetla się mała ikona zdjęcia, zatem tytuł gry ze źródła danych stał się kodem strony.
Zaleca się unikanie tego typu rozwiązań, ponieważ umożliwia to potencjalne ataki poprzez wstrzykiwanie złośliwego kodu do przeglądarki przez tekst wpisany z zewnątrz.

## ćw. 3

Co się dzieje po usunięciu e.preventDefault()?

Po usunięciu e.preventDefault() gra dodana przez użytkownika pojawia się na ułamek sekundy, a następnie zaraz znika ze strony.
Po wysłaniu danych formularz domyślnie odświeża stronę, przez co znikają wszystkie późniejsze zmiany stanu (np. dodane gry).

Dlaczego dodane gry znikają po odświeżeniu
strony?

Ponieważ dodanie nowej gry do stanu poprzez push() zmienia tylko zmienną z pamięci RAM, która jest przypisana do aktualnego cyklu życia strony.
Odświeżenie strony powoduje wyczyszczenie pamięci RAM potrzebnej do jej obsługi i załadowanie jej z powrotem wartościami domyślnymi z kodu strony.


