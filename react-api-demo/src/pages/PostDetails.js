
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

export default function PostDetails(){
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/posts/' + id)
      .then(res => res.json())
      .then(data => { setPost(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [id]);

  if(loading) return <Loader />;
  if(!post) return <div className="card small">لم يتم العثور على المنشور</div>;

  return (
    <div>
      <div className="card">
        <h2 className="post-title">{post.title}</h2>
        <p className="post-body">{post.body}</p>
        <div className="small">معرّف المنشور: {post.id} | معرّف المستخدم: {post.userId}</div>
      </div>
      <button className="back-btn" onClick={() => navigate(-1)}>رجوع</button>
    </div>
  );
}
