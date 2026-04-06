import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EmployeeDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p>Cargando...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Teléfono: {user.phone}</p>
      <Link to="/about">
        <button style={{
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          marginTop: "10px",
          cursor: "pointer"
        }}>
          Volver
        </button>
      </Link>
    </div>
  );
}