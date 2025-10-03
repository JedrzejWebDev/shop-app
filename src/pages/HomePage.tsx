import { ProductList } from "../components/ProductList";
import { Pagination } from "../components/Pagination";
import { useCallback, useMemo, useState } from "react";
import { SearchBar } from "../components/SearchBar";

const products = [
  {
    id: "1",
    name: "Koszulka React",
    price: 89.99,
    image: "./images/react_tshirt.jpg",
  },
  {
    id: "2",
    name: "Bluza JavaScript",
    price: 129.99,
    image: "./images/javascript_hoodie.jpg",
  },
  {
    id: "3",
    name: "Kubek Frontend",
    price: 49.99,
    image: "./images/frontend_mug.jpg",
  },
  {
    id: "4",
    name: "Naklejka programisty",
    price: 5.99,
    image: "./images/programmer_sticker.jpg",
  },
  {
    id: "5",
    name: "Czapka developera",
    price: 15.99,
    image: "./images/cap_dev.jpg",
  },
  {
    id: "6",
    name: "Podkładka pod mysz",
    price: 10.99,
    image: "./images/mouse_pad.jpg",
  },
  {
    id: "7",
    name: "Etui na telefon",
    price: 69.99,
    image: "./images/phone_case.jpg",
  },
  {
    id: "8",
    name: "Poduszka pod głowę",
    price: 20.99,
    image: "./images/special_unit_pillow.jpg",
  },
  {
    id: "9",
    name: "Plakat na ścianę",
    price: 18.99,
    image: "./images/coder_poster.jpg",
  },
];

export const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = useCallback((val: string) => {
    setSearchTerm(val);
    setCurrentPage(1); // resetujemy stronę po wpisaniu frazy
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const filteredProducts = useMemo(
    () => products.filter((p) =>
      p.name.toLowerCase().startsWith(searchTerm.toLowerCase())
    ),
    [searchTerm]
  );

  const itemsPerPage = 4;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filteredProducts.slice(start, start + itemsPerPage);

  return (
    <div className="home-page">
      <main>
        <SearchBar searchTerm={searchTerm} onSearch={handleSearch}/>
        <ProductList products={paginated} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
    </div>
  );
};
