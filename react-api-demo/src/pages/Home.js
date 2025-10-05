
import React, { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';

export default function Home(){
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const filtered = posts.filter(p => {
    if(query && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
    if(filter === 'short') return p.title.length < 30;
    if(filter === 'long') return p.title.length >= 30;
    return true;
  });

  return (
    <div>
      <div className="controls">
        <div className="small">عدد المنشورات: {posts.length}</div>
      </div>
      <SearchBar query={query} setQuery={setQuery} onFilterChange={setFilter} />
      {loading && <Loader />}
      {!loading && filtered.length===0 && <div className="card small">لا توجد نتائج مطابقة</div>}
      {!loading && filtered.map(p => <PostCard key={p.id} post={p} />)}
    </div>
  );
}
