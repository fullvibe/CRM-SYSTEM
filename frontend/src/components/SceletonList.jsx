import React from "react";

export default function SkeletonList({ rows = 3 }) {
  return (
    <ul className="list" aria-hidden="true">
      {Array.from({ length: rows }).map((_, i) => (
        <li key={i} className="list__item skeleton">
          <div className="skeleton__circle" />
          <div className="skeleton__lines">
            <div className="skeleton__line skeleton__line--w60" />
            <div className="skeleton__line skeleton__line--w40" />
          </div>
        </li>
      ))}
    </ul>
  );
}
