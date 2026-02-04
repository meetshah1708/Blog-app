/* eslint-disable react/prop-types*/
import { NavLink } from 'react-router-dom';
import './post.css'

export default function Post({ post }) {
  const fallbackImage =
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80';

  return (
    <article className="post">
      <img
        src={post.photo || fallbackImage}
        alt={post.title || 'Blog post'}
        className="post__img"
      />
      <div className="post__content">
        <div className="post__cats">
          {post.categories?.map((c) => (
            <span className="post__cat" key={c.name}>{c.name}</span>
          ))}
        </div>
        <h3 className="post__title">{post.title || 'Untitled story'}</h3>
        <div className="post__meta">
          {new Date(post.createdAt).toDateString()}
        </div>
        <p className="post__desc">{post.desc}</p>
        <NavLink to={`/post/${post._id}`} className="post__link">
          Read story →
        </NavLink>
      </div>
    </article>
  );
}
