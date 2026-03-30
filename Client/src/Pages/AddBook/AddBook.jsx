import { useState } from "react";
import { getUser } from "../../utils/auth";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault()

    const blog = {
      title,
      detailed_description: description,
      userEmail: getUser()
    }

    const res = await fetch("http://localhost:5000/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(blog)
    })

    if (res.ok) {
      alert("Blog added")
      window.location.href = "/"
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6">
      <input
        type="text"
        placeholder="Title"
        className="border p-2 w-full mb-3"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="border p-2 w-full mb-3"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="bg-purple-500 text-white px-4 py-2">
        Add Blog
      </button>
    </form>
  )
}