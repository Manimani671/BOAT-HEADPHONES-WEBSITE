import React, { useState } from 'react';
import { useContext } from 'react';
import { Mycontent } from '../mycontext/Mycontext';

import Card2 from './Card2';

export default function Homeheader() {
  const data=useContext(Mycontent);
  const [selectcategory,secategory]=useState("All")
  const All=data
  const Headphones=data.filter(item=>item.category==="Headphones")
  const Earbuds=data.filter(item=>item.category==="Earbuds")
  const Earphones=data.filter(item=>item.category==="Earphones")
  const Neckbands=data.filter(item=>item.category==="Neckbands")
 

  const categories = [
    "All",
    "Headphones",
    "Earbuds",
    "Earphones",
    "Neckbands"
  ];


  

  return (
    <div>
      <ul className="d-flex justify-content-around ps-5 pe-5 list-unstyled">
        {categories.map((cat) => (
          <span
            key={cat}
            onClick={() => secategory(cat)}
            style={{ cursor: 'pointer' }}
          >
            <li
              className={
                cat === selectcategory
                  ? "item_div bg-danger ps-3 pe-3"
                  : "list_item"
              }
            >
              {cat}
            </li>
          </span>
        ))}
      </ul>
      {selectcategory === "All" && (
        < div className='d-grid grid-cols-4'>
                               {All.map((item,index)=><Card2 item={item}/>
                                
                                       ) }
                              </div>
      )}
      
  
  
      {selectcategory === "Headphones" && (
        < div className='d-grid grid-cols-4'>
                               {Headphones.map((item,index)=><Card2 item={item}/>
                                
                                       ) }
                              </div>
      )}
      
      {selectcategory === "Earphones" && (
        < div className='d-grid grid-cols-4'>
                               {Earphones.map((item,index)=><Card2 item={item}/>
                                
                                       ) }
                              </div>
      )}
      
      {selectcategory === "Earbuds" && (
        < div className='d-grid grid-cols-4'>
                               {Earbuds.map((item,index)=><Card2 item={item}/>
                                
                                       ) }
                              </div>
      )}
      {selectcategory === "Neckbands" && (
        < div className='d-grid grid-cols-4'>
                               {Neckbands.map((item,index)=><Card2 item={item}/>
                                
                                       ) }
                              </div>
      )}
    </div>
  );
}


