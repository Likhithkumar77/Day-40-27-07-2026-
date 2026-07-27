import React from "react";

function UserCard({ user }) {
  console.log("Rendering:", user.name);

  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Company: {user.company.name}</p>
    </div>
  );
}

export default React.memo(UserCard);