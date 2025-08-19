import { createSlice } from "@reduxjs/toolkit";

const CartSlice=createSlice({
    name:"cart",
    initialState:{items:[]},
    reducers:{
        AddItem(state,action){
            state.items.push(action.payload);
        },
        RemoveItem(state,action){
            state.items= state.items.filter(item=>item.id!==action.payload);
        }
    }
});

export const{AddItem,RemoveItem}=CartSlice.actions;
export default CartSlice.reducer;