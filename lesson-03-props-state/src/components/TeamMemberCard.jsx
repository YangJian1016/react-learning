function TeamMemberCard({ name, role, onRemove }) {
  return (
    <article className="member-card">
      <div>
        <strong>{name}</strong>
        <p className="role">{role}</p>
      </div>
      <button className="danger" onClick={onRemove}>
        删除
      </button>
    </article>
  );
}

export default TeamMemberCard;
