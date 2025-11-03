import {createSlice} from "@reduxjs/toolkit";

  export const productslice=createSlice({
    name:"productslice",
    initialState:{
        cartdata:[]},
    

    reducers:{
        
        addtocart:(state,action)=>{
            console.log( "state",state,  "action",action)
           
         
    const existingitems=state.cartdata.find(item=>item.id===action.payload.id)
           if(existingitems){
    existingitems.quantity = (existingitems.quantity || 1) + 1;
   
}
else{

    state.cartdata.push({ ...action.payload, quantity: 1 ,quality:1});
}

          
            
           }, delatefromcart:(state,action)=>{state.cartdata= state.cartdata.filter(item=>item.id!==action.payload.id)

            
           }
      
           
       
        ,removefromcart:(state,action)=>{
          const item=state.cartdata.find(item=>item.id===action.payload.id)
          if(item.quantity>1){
            item.quantity-=1
          }
          else{
            state.cartdata= state.cartdata.filter(item=>item.id!==action.payload.id)
            
          }
        }
     }
     
    }
  

    
    
     


)


export const{removefromcart}=productslice.actions;
export const {delatefromcart}=productslice.actions;

export const{addtocart}=productslice.actions;
export default productslice.reducer;
