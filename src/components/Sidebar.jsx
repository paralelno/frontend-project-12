const Sidebar = ({ channels, activeChannel, onSelectChannel, currentUser, onLogout }) => {
  return (
    <aside className="sidebar">
      <h1 className="sidebar__title">Slack Chat</h1>
      <ul className="sidebar__channels">
        {channels.map((channel) => (
          <li
            key={channel.id}
            className={
              String(channel.id) === String(activeChannel)
                ? "sidebar__channel sidebar__channel--active"
                : "sidebar__channel"
            }
            onClick={() => onSelectChannel(channel.id)}
          >
            #{channel.name}
          </li>
        ))}
      </ul>
      {currentUser && (
        <footer className="sidebar__user">
          <span>{currentUser}</span>
          <button type="button" onClick={onLogout}>
            Выйти
          </button>
        </footer>
      )}
    </aside>
  );
};

export default Sidebar;
