import React from "react";

type PropsSearchBar = {
  searchTerm: string;
  onSearch: (val: string) => void;
};

export const SearchBar = React.memo(
  ({ searchTerm, onSearch }: PropsSearchBar) => {
    return (
      <div className="d-flex justify-content-center">
        <input
          type="text"
          className="form-control"
          style={{ maxWidth: "300px" }}
          placeholder="Wyszukaj produkt..."
          value={searchTerm}
          onChange={(e) => {
            onSearch(e.target.value);
          }}
        />
      </div>
    );
  }
);
