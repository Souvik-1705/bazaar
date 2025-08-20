import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage=()=>{
    try {
        const savedCart=localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        return [];
    }
};

const saveToLocalStorage=(items)=>{
    try {
        localStorage.setItem("cartItems",JSON.stringify(items))
    } catch (error) {
        console.error("Could not save cart", error);
    }
}

const CartSlice=createSlice({
    name:"cart",
    initialState:{items:loadFromLocalStorage()},
    reducers:{
        AddItem(state,action){
            const newItem=action.payload;
            const existingItem=state.items.find(item=>item.id===newItem.id);
            if(existingItem){
                existingItem.quantity+=1;
            }
            else{
                state.items.push({...newItem,quantity:1});
            }
            saveToLocalStorage(state.items);
        },
        RemoveItem(state,action){
            const id=action.payload;
            const existingItem=state.items.find(item=>item.id===id);
            if(existingItem && existingItem.quantity>1){
                existingItem.quantity-=1;
            }
            else{
                state.items= state.items.filter(item=>item.id!==id);
            }
            saveToLocalStorage(state.items);
        },
        IncreaseQuantity(state,action){
            const item=state.items.find(item=>item.id===action.payload);
            if(item){
                item.quantity+=1;
            }
            saveToLocalStorage(state.items);
        },
        DecreaseQuantity(state,action){
            const item=state.items.find(item=>item.id===action.payload);
            if(item && item.quantity>1){
                item.quantity-=1;
            }
            else{
                state.items=state.items.filter(item=>item.id!==action.payload);
            }
            saveToLocalStorage(state.items);
        },
        SetItem(state,action){
            state.items=action.payload;
            saveToLocalStorage(state.items)
        }
    }
    
});

export const{AddItem,RemoveItem,IncreaseQuantity,DecreaseQuantity,SetItem}=CartSlice.actions;
export default CartSlice.reducer;