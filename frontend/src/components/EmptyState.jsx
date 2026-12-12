import React from "react";

export default function EmptyState({ icon, title, text }) {
  return (
    <div className="empty">
      <div className="empty__icon">{icon}</div>
      <div className="empty__title">{title}</div>
      <div className="empty__text">{text}</div>
    </div>
  );
}
