function Delete() {
  const deletePost = async () => {
    await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "DELETE",
    });

    alert("Deleted Successfully");
  };

  return (
    <div>
      <h2>DELETE Request</h2>
      <button onClick={deletePost}>Delete</button>
    </div>
  );
}

export default Delete;