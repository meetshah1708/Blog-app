import Post from "../post/Post";
import "./posts.css";
/* eslint-disable react/prop-types*/

const fallbackPosts = [
  {
    _id: 'preview-1',
    title: 'The Future of AI Storytelling',
    desc: 'Explore how neural narratives and adaptive layouts are redefining modern publishing.',
    categories: [{ name: 'AI' }, { name: 'Design' }],
    createdAt: new Date().toISOString(),
    photo:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'preview-2',
    title: 'Immersive Parallax Editorials',
    desc: 'Layered storytelling meets cinematic motion—learn to keep readers scrolling.',
    categories: [{ name: 'UX' }, { name: 'Trends' }],
    createdAt: new Date().toISOString(),
    photo:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'preview-3',
    title: 'Predictive Analytics for Creators',
    desc: 'Use AI to pinpoint retention gaps, ideal publish windows, and growth signals.',
    categories: [{ name: 'Analytics' }],
    createdAt: new Date().toISOString(),
    photo:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Posts({ posts }) {
  const displayPosts = posts?.length ? posts : fallbackPosts;

  return (
    <section className="posts">
      <div className="posts__header">
        <div>
          <p className="posts__eyebrow">Featured stories</p>
          <h2>Curated for ambitious storytellers.</h2>
        </div>
        <button className="posts__cta">Explore the archive</button>
      </div>
      <div className="posts__grid">
        {displayPosts.map((post) => (
          <Post key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
