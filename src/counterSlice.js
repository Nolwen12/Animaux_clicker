import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({  
    name: 'counter',  initialState: {    value: 0, productionAuto: 0, multiplicateur: 1, multiplicateurAchats: 0 },  reducers: {
        incrementCount : (state) => {state.value += 1;},
        decrementCount: (state, action) => {state.value -= action.payload;},
         addProduction: (state, action) => {state.productionAuto += action.payload;},
        buyMultiplicateur: (state) => {state.multiplicateur += 1; state.multiplicateurAchats += 1;}
    }})

export const { incrementCount, decrementCount, addProduction,buyMultiplicateur } = counterSlice.actions

export default counterSlice.reducer