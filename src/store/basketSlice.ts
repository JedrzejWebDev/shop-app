import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/Product";

export type BasketItem = Product & { quantity: number };

type BasketState = {
  items: BasketItem[];
};

const initialState: BasketState = {
  items: [],
};

const basketSlice = createSlice({
    name: "basket",
    initialState,
    reducers: {
        addToBasket(state, action : PayloadAction<Product>) {
            const existingItem = state.items.find(item => item.id === action.payload.id);

            if(existingItem) {
              existingItem.quantity += 1;
            } else {
              state.items.push({...action.payload, quantity: 1});
            }
        },
        removeFromBasket(state, action: PayloadAction<string>) {
          const existingItem = state.items.find(item => item.id === action.payload);

          if(existingItem) {
            if(existingItem.quantity > 1) {
              existingItem.quantity -= 1;
            } else {
              state.items = state.items.filter(item => item.id !== action.payload);
            }
          }
        }
    }
});

export const {addToBasket, removeFromBasket} = basketSlice.actions;
export default basketSlice.reducer;