### TC001

| ID                      | TC001                                                                                                                                                                                                               |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Tytuł**               | Utworzenie planu z jednym ćwiczeniem                                                                                                                                                                                |
| **Warunki początkowe**  | Aplikacja jest otwarta w przeglądarce (`http://localhost:3000`).                                                                                                                                                    |
| **Kroki testowe**       | 1. Wpisz nazwę planu `Push Day A` i partię `Chest`.<br>2. Wpisz ćwiczenie `Bench Press` (4x8, 80 kg, RPE 8, przerwa 120 s).<br>3. Kliknij **+ Dodaj ćwiczenie do listy**.<br>4. Kliknij **Zapisz plan treningowy**. |
| **Oczekiwany rezultat** | Pojawia się komunikat o utworzeniu planu, a na liście widnieje karta `Push Day A` (objętość 2560 kg, RPE 8, czas 11 min).                                                                                           |

### TC002

| ID                      | TC002                                                                                                                                                                                                                                                                                                                                                   |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Tytuł**               | Utworzenie planu z wieloma ćwiczeniami                                                                                                                                                                                                                                                                                                                  |
| **Warunki początkowe**  | Aplikacja jest otwarta w przeglądarce (`http://localhost:3000`).                                                                                                                                                                                                                                                                                        |
| **Kroki testowe**       | 1. Wpisz nazwę planu `Upper Body` (pole partii zostaw puste).<br>2. Dodaj ćwiczenie `Bench Press` (4x8, 80 kg, RPE 8, przerwa 120 s) przyciskiem **+ Dodaj ćwiczenie do listy**.<br>3. Dodaj drugie ćwiczenie `Dumbbell Press` (3x10, 30 kg, RPE 7, przerwa 90 s) przyciskiem **+ Dodaj ćwiczenie do listy**.<br>4. Kliknij **Zapisz plan treningowy**. |
| **Oczekiwany rezultat** | Karta `Upper Body` (domyślna partia `Full Body`) zawiera oba ćwiczenia i zsumowane statystyki (objętość 3460 kg, RPE 7.5, czas 18 min).                                                                                                                                                                                                                 |

### TC003

| ID                      | TC003                                                                                                          |
| :---------------------- | :------------------------------------------------------------------------------------------------------------- |
| **Tytuł**               | Dodanie ćwiczenia bez nazwy                                                                                    |
| **Warunki początkowe**  | Aplikacja jest otwarta, pole **Nazwa ćwiczenia** oraz lista robocza są puste (`0`).                            |
| **Kroki testowe**       | 1. Pozostaw puste pole **Nazwa ćwiczenia**.<br>2. Kliknij **+ Dodaj ćwiczenie do listy**.                      |
| **Oczekiwany rezultat** | Wyświetla się błąd `Podaj nazwę ćwiczenia przed dodaniem go do listy.`, a lista robocza pozostaje pusta (`0`). |

### TC004

| ID                      | TC004                                                                        |
| :---------------------- | :--------------------------------------------------------------------------- |
| **Tytuł**               | Usunięcie ćwiczenia przed zapisaniem planu                                   |
| **Warunki początkowe**  | Na liście roboczej dodane są 2 ćwiczenia (`Bench Press` i `Dumbbell Press`). |
| **Kroki testowe**       | 1. Kliknij **Usuń** obok ćwiczenia `Dumbbell Press`.                         |
| **Oczekiwany rezultat** | `Dumbbell Press` znika z listy, a licznik ćwiczeń zmienia się z `2` na `1`.  |

### TC005

| ID                      | TC005                                                                                                                                                                                       |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Tytuł**               | Zapisanie planu bez nazwy                                                                                                                                                                   |
| **Warunki początkowe**  | Aplikacja jest otwarta, pole **Nazwa planu** jest puste.                                                                                                                                    |
| **Kroki testowe**       | 1. Wpisz ćwiczenie `Squat` (4x6, 100 kg, RPE 8, przerwa 150 s) i kliknij **+ Dodaj ćwiczenie do listy**.<br>2. Zostaw puste pole **Nazwa planu**.<br>3. Kliknij **Zapisz plan treningowy**. |
| **Oczekiwany rezultat** | Plan nie zostaje zapisany, pojawia się błąd `Workout plan title cannot be empty.`.                                                                                                          |

### TC006

| ID                      | TC006                                                                                           |
| :---------------------- | :---------------------------------------------------------------------------------------------- |
| **Tytuł**               | Zapisanie planu bez ćwiczeń                                                                     |
| **Warunki początkowe**  | Aplikacja jest otwarta, lista ćwiczeń jest pusta (`0`).                                         |
| **Kroki testowe**       | 1. Wpisz nazwę planu `Empty Plan`.<br>2. Kliknij **Zapisz plan treningowy**.                    |
| **Oczekiwany rezultat** | Plan nie zostaje zapisany, pojawia się błąd `Workout plan must contain at least one exercise.`. |

### TC007

| ID                      | TC007                                                                                                                                                                                              |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tytuł**               | Zapisanie planu z niepoprawnym RPE                                                                                                                                                                 |
| **Warunki początkowe**  | Aplikacja jest otwarta w przeglądarce (`http://localhost:3000`).                                                                                                                                   |
| **Kroki testowe**       | 1. Wpisz nazwę planu `Invalid RPE`.<br>2. Wpisz ćwiczenie `Overhead Press` (4x6, 50 kg, RPE 12, przerwa 120 s) i kliknij **+ Dodaj ćwiczenie do listy**.<br>3. Kliknij **Zapisz plan treningowy**. |
| **Oczekiwany rezultat** | Plan nie zostaje zapisany, pojawia się błąd `RPE must be between 1 and 10.`.                                                                                                                       |

### TC008

| ID                      | TC008                                                                                                                                                                                                                                                                                                    |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tytuł**               | Edycja zapisanego planu                                                                                                                                                                                                                                                                                  |
| **Warunki początkowe**  | Na liście istnieje zapisany plan `Push Day A` z ćwiczeniem `Bench Press` (z `TC001`).                                                                                                                                                                                                                    |
| **Kroki testowe**       | 1. Kliknij **Edytuj** na karcie planu `Push Day A`.<br>2. Zmień nazwę na `Leg Day` i partię na `Legs`.<br>3. Usuń z listy roboczej ćwiczenie `Bench Press`.<br>4. Wpisz ćwiczenie `Squat` (5x5, 100 kg, RPE 9, przerwa 180 s) i kliknij **+ Dodaj ćwiczenie do listy**.<br>5. Kliknij **Zapisz zmiany**. |
| **Oczekiwany rezultat** | Karta aktualizuje się do `Leg Day` (`Legs`) z nowymi statystykami (objętość 2500 kg, RPE 9, czas 19 min).                                                                                                                                                                                                |

### TC009

| ID                      | TC009                                                                                                               |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------ |
| **Tytuł**               | Filtrowanie planów po partii mięśniowej                                                                             |
| **Warunki początkowe**  | Na liście zapisane są 2 plany: `Upper Body` (partia `Full Body`, z `TC002`) i `Leg Day` (partia `Legs`, z `TC008`). |
| **Kroki testowe**       | 1. W polu filtra wpisz `legs` i kliknij **Filtruj**.<br>2. Kliknij **Wyczyść**.                                     |
| **Oczekiwany rezultat** | Po filtrowaniu widać tylko `Leg Day`. Po wyczyszczeniu filtra wracają wszystkie zapisane plany.                     |

### TC010

| ID                      | TC010                                                                                 |
| :---------------------- | :------------------------------------------------------------------------------------ |
| **Tytuł**               | Usunięcie zapisanego planu                                                            |
| **Warunki początkowe**  | Na liście znajduje się co najmniej jeden zapisany plan.                               |
| **Kroki testowe**       | 1. Kliknij **Usuń** na karcie wybranego planu.<br>2. Odśwież stronę (`F5`).           |
| **Oczekiwany rezultat** | Wyświetla się komunikat o usunięciu, a plan znika z listy i nie wraca po odświeżeniu. |
