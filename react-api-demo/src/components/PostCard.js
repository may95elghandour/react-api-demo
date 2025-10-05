
import React from 'react';
import { Link } from 'react-router-dom';

export default function PostCard({ post }){
  return (
    <div className="card">
      <h3 className="post-title">{post.title}</h3>
      <p className="post-body">{post.body.slice(0,140)}{post.body.length>140?'...':''}</p>
      <div style={{marginTop:8}}>
        <Link className="link" to={`/post/${post.id}`}>عرض التفاصيل</Link>
      </div>
    </div>
  );
}
