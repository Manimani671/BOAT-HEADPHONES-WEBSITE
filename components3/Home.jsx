import React, { useState } from 'react'
import Card2 from "./Card2"
import { Mycontent } from '../mycontext/Mycontext';
import { useContext } from 'react';
import { useLocation } from 'react-router-dom'
import Homeheader from './Homeheader';

function useQuery() {
  const { search } = useLocation()
  return React.useMemo(() => new URLSearchParams(search), [search])
}

export default function Home() {
  const details = useContext(Mycontent)
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('');

  const query = useQuery()
  const q = query.get('search') || ''

  const filtered = details.filter(item => {
 
    if (q) {
      const hay = `${item.title} ${item.brand} ${item.info} ${item.category}`.toLowerCase()
      if (!hay.includes(q.toLowerCase())) return false;
    }


    if (categoryFilter !== 'All' && item.category !== categoryFilter) {
      return false;
    }

    if (categoryFilter === 'Headphones' && typeFilter && item.type !== typeFilter) {
      return false;
    }

    return true;
  });

  const handleFilterChange = (category, type) => {
    setCategoryFilter(category);
    setTypeFilter(type);
  };

  return (
    <>
      {!q && <Homeheader onFilterChange={handleFilterChange} />}
      
      {q && (
        <div style={{ padding: 12 }}>
          <strong>showing results for "{q}"</strong> — {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        </div>
      )}

      <div className='d-grid grid-cols-4'>
        {filtered.map((item,index)=>(
          <Card2 key={item.id} item={item}/>
        ))}
      </div>
    </>
  )
}
