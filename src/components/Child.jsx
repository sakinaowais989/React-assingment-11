function Child({ message, setMessage }) {
  return (
    <div>
      <h3>Child Component</h3>
      <p>{message}</p>

      <button onClick={() => setMessage("Message updated by Child")}>
        Change Message in Parent
      </button>
    </div>
  );
}

export default Child;
