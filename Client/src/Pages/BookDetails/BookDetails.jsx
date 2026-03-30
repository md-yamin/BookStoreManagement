import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { FaUserAlt } from "react-icons/fa";

const BookDetails = () => {
    const loggedEmail = localStorage.getItem("userEmail")

    const { id } = useParams()
    const [blog, setBlog] = useState({})
    const [comments, setComments] = useState([])

    const blogId = blog?.id


    useEffect(() => {
        fetch(`http://localhost:5000/blogs/${id}`)
            .then(res => res.json())
            .then(data => setBlog(data))
    }, [id])


    useEffect(() => {
        if (blogId) {
            fetch(`http://localhost:5000/comments/${blogId}`)
                .then(res => res.json())
                .then(data => setComments(data))
        }
    }, [blogId])


    const handleComment = (e) => {
        e.preventDefault()
        const text = e.target.comment.value

        const newComment = {
            comment: text,
            blogId,
            userEmail: loggedEmail
        }

        fetch(`http://localhost:5000/comments`, {
            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(newComment)
        })
        .then(res => res.json())
        .then(data => {
            if (data.insertId) {
                Swal.fire('Success', 'Comment added', 'success')
                e.target.reset()

                setComments(prev => [...prev, newComment])
            }
        })
    }


    const handleDelete = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:5000/blogs/${id}`, {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: loggedEmail
                    })
                })
                .then(res => res.json())
                .then(data => {
                    if (data.error) {
                        Swal.fire("Error", data.error, "error")
                    } else {
                        Swal.fire("Deleted!", "Your blog has been deleted.", "success")
                        window.location.href = "/"
                    }
                })
            }
        })
    }

    return (
        <div>
            <img src={blog.image} className="w-3/4 mx-auto" />

            <div className="container mx-auto w-3/4">
                <h1 className="text-3xl font-bold">{blog.title}</h1>
                <p>{blog.detailed_description}</p>
                <p>Posted By: {blog.name}</p>

                {
                    loggedEmail === blog.userEmail &&
                    <div className="flex gap-3 mt-3">
                        <Link to={`/update-blog/${blog.id}`}>
                            <button className="btn bg-blue-500 text-white">
                                Update
                            </button>
                        </Link>

                        <button 
                            onClick={handleDelete}
                            className="btn bg-red-500 text-white"
                        >
                            Delete
                        </button>
                    </div>
                }

                <h2 className="mt-5 font-bold">Comments</h2>

                {
                    comments.map(c => (
                        <div key={c.id} className="flex gap-3 mt-3">
                            <FaUserAlt />
                            <div>
                                <p>{c.userEmail}</p>
                                <p>{c.comment}</p>
                            </div>
                        </div>
                    ))
                }

                {
                    loggedEmail !== blog.userEmail &&
                    <form onSubmit={handleComment}>
                        <textarea name="comment" className="w-full mt-3 border p-2"></textarea>
                        <button className="btn mt-2 bg-green-500 text-white">
                            Submit
                        </button>
                    </form>
                }
            </div>
        </div>
    );
};

export default BookDetails;