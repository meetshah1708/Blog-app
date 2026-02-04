import "./sidebar.css";

const highlights = [
  {
    title: 'Creator Dashboard',
    detail: 'Track reading time, drop-off points, and subscriber growth.'
  },
  {
    title: 'AI Topic Radar',
    detail: 'Spot rising trends and craft stories before they peak.'
  },
  {
    title: 'Smart Monetization',
    detail: 'Launch premium newsletters and members-only series.'
  }
]

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__card sidebar__intro">
        <div className="sidebartitle">About NovaBlog</div>
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
          alt="Editorial team"
        />
        <p>
          A cinematic, AI-powered studio for writers who care about depth. We pair
          immersive storytelling with predictive insights to amplify every post.
        </p>
      </div>
      <div className="sidebar__card">
        <div className="sidebartitle">AI Highlights</div>
        <ul className="sidebar__list">
          {highlights.map((item) => (
            <li key={item.title}>
              <span>{item.title}</span>
              <small>{item.detail}</small>
            </li>
          ))}
        </ul>
      </div>
      <div className="sidebar__card">
        <div className="sidebartitle">Connect</div>
        <div className="sidebar__social">
          <i className="socialicon fa-brands fa-instagram" aria-hidden="true"></i>
          <i className="socialicon fa-brands fa-twitter" aria-hidden="true"></i>
          <i className="socialicon fa-brands fa-linkedin" aria-hidden="true"></i>
          <i className="socialicon fa-brands fa-facebook"></i>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
