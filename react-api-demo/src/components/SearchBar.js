
import React from 'react';

export default function SearchBar({ query, setQuery, onFilterChange }){
  return (
    <div className="search-bar">
      <input type="text" placeholder="ابحث بعنوان المنشور..." value={query} onChange={e => setQuery(e.target.value)} />
      <select onChange={e => onFilterChange(e.target.value)}>
        <option value="">كل المستخدمين</option>
        <option value="short">عنوان قصير (&lt; 30)</option>
        <option value="long">عنوان طويل (&gt;= 30)</option>
      </select>
      <button onClick={() => setQuery('')}>مسح</button>
    </div>
  );
}
