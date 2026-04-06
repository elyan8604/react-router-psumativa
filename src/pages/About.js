import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function About() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h1>Empleados</h1>
      {users.map(user => (
        <div key={user.id} style={{
          marginBottom: "10px",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px"
        }}>
          <Link to={`/about/${user.id}`} style={{ textDecoration: "none", color: "#333", fontWeight: "bold" }}>
            {user.name}
          </Link>
        </div>
      ))}
    </div>
  );
}