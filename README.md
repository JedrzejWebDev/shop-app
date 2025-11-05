https://jedrzejwebdev.github.io/shop-app/

## 🧩 Struktura projektu:  
**public/images** - zdjęcia produktów możliwych do kupienia w formacie jpg  
**src/components/CartIcon.tsx** - ikonka koszyka umożliwiająca przełączenie się na stronę z produktami, które tam dodaliśmy  
**src/components/CartItem.tsx** - zawiera produkt i jego dane umieszczone w koszyku  
**src/components/CartList.tsx** - nadrzędny komponent dla CartItem.tsx który używa metody map  
**src/components/CartSummary.tsx** - podsumowanie koszyka. Posiada łączną kwotę produktów oraz przyciski z przejściem do płatności lub kontynuowania zakupów  
**src/components/Navbar.tsx** - pasek nawigacyjny, który na stronie głównej ma przycisk do przełączania się pomiędzy trybem ciemnym i jasnym, a także ikonkę koszyka, natomiast na stronie koszyka tylko button do zmiany jasności strony  
**src/components/Pagination.tsx** - numerowana paginacja dla strony głównej produktów zawierająca również przyciski wstecz i do przodu  
**src/components/ProductItem.tsx** - produkt i jego dane na stronie głównej z możliwością dodania do koszyka  
**src/components/ProductList.tsx** - nadrzędny komponent dla ProductItem.tsx używający metody map  
**src/components/SearchBar.tsx** - pole tekstowe dla wyszukiwania produktów na stronie głównej  
**src/pages/CartPage.tsx** - strona koszyka z napisem "Koszyk jest pusty." i buttonem "Wróć do zakupów" albo listą dodanych produktów wraz z ich informacjami oraz łączną kwotą. Wykorzystuje komponenty, takie jak CartList oraz CartSummary  
**src/pages/HomePage.tsx** - strona główna zawierająca produkty sklepu oraz paginacje, a także wyszukiwarkę tych produktów. Wykorzystuje komponenty SearchBar, ProductList i Pagination  
**src/store/basketSlice.ts** - struktura stanu koszyka z logiką dodawania i usuwania produktów  
**src/store/themeSlice.ts** - stan aktualnego motywu z możliwością przełączania się pomiędzy trybami jasny / ciemny  
**src/store/store.ts** - łączy wszystkie slice'y (basketSlice, themeSlice) w jeden wspólny stan. Eksportuje również RootState, czyli typ reprezentujący cały stan aplikacji oraz AppDispatch, a więc typ dispatcha używanego w komponentach  
**src/types/Product.ts** - typowanie dla produktu (identyfikator, nazwa, cena i zdjęcie)  
**src/App.tsx** - odpowiada za konfigurację routingu (react-router-dom), renderowanie głównego layoutu (Navbar + strony), dynamiczne ładowanie podstrony (React.lazy i Suspense dla CartPage) i obsługę ścieżek / (strona główna oraz /cart (koszyk)  
**src/index.css** - wyłączeniu zarysu, cienia i obramowania dla elementów na stronie  
**src/main.tsx** - punkt startowy aplikacji. Odpowiada za import stylów (Bootstrap, index.css), inicjalizację React DOM (createRoot), podłączenie globalnego stanu aplikacji przez Provider, renderowanie głównego komponentu App

## 🛠️ Technologie:  
redux, bootstrap, react-icons, react-router-dom

## ⚙️ Instalacja i uruchomienie:  
**Przed przystąpieniem do wykonywania komend należy mieć zainstalowane git oraz node.js + npm**  
```bash
git clone https://github.com/JedrzejWebDev/shop-app.git  
cd shop-app  
npm install  
npm run dev
