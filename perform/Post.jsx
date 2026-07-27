function Post() {
  const addPost = async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "React",
          body: "Learning POST",
          userId: 1,
        }),
      }
    );
    const data = await response.json();
    console.log(data);
  };

  return (
    <div>
      <h2>POST Request</h2>
      <button onClick={addPost}>Add Post</button>
    </div>
  );
}

export default Post;