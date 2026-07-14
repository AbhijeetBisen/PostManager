import { useEffect, useState } from "react";
import { API } from "./services/api";

function App() {

  const [posts, setPosts] = useState([])
  const [form, setForm] = useState({
    userId: "",
    id: "",
    title: "",
    body: "",
  });

  const [editId, setEditId] = useState(null);

  const getPosts = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    getPosts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      setPosts(
        posts.map((post) =>
          post.id === editId
            ? { ...post, ...form }
            : post
        )
      );

      setEditId(null);
    }
    else {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      setPosts([
        ...posts,
        {
          ...data,
          id: Date.now()
        }
      ]);
    }

    setForm({
      userId: "",
      id: "",
      title: "",
      body: ""
    });

  };

  const deletePost = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    setPosts(
      posts.filter(
        post => post.id !== id
      )
    );

  };

  const updatePost = (post) => {
    setForm({
      userId: post.userId,
      id: post.id,
      title: post.title,
      body: post.body
    });
    setEditId(post.id);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Post Manager</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="userId"
          placeholder="userId"
          value={form.userId}
          onChange={handleChange}
        />
        <input
          name="id"
          placeholder="id"
          value={form.id}
          onChange={handleChange}
        />
        <input
          name="title"
          placeholder="title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          name="body"
          placeholder="body"
          value={form.body}
          onChange={handleChange}
        />
        <button>
          {
            editId
              ? "Update"
              : "Add"
          }
        </button>
      </form>
      <hr />
      {
        posts.map((post) => (

          <div
            key={post.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px"
            }}
          >
            <p>{post.editId}</p>
            <p>{post.id}</p>
            <p>{post.title}</p>
            <p>{post.body}</p>
            <button
              onClick={() => updatePost(post)}
            >
              Update
            </button>
            <button
              onClick={() => deletePost(post.id)}
            >
              Delete
            </button>
          </div>
        ))
      }
    </div>
  )
}
export default App;