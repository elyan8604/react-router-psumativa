export default function Message({ user }) {
  return (
    <div>
      <h1>Mensaje</h1>
      <p>Nombre: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}