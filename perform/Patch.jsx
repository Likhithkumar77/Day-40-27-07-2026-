function Patch() {
  const patchPost = async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "Patched Title",
        }),
      }
    );

    const data = await response.json();
    console.log(data);
  };

  return (
    <div>
      <h2>PATCH Request</h2>
      <button onClick={patchPost}>Patch</button>
    </div>
  );
}

export default Patch;