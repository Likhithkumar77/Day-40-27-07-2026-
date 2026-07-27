function ErrorMessage({ message }) {
  return (
    <div style={{ color: "red" }}>
      <h3>{message}</h3>
    </div>
  );
}

export default ErrorMessage;