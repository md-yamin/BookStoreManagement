import BlogCard from "../../Shared/BlogCard";
import {  useEffect, useState } from "react";
import Swal from "sweetalert2";


const AllBooks = () => {

    const email = localStorage.getItem("userEmail")
    const wishEmail = email;
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/blogs')
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])

    const handleWishlist = (id) => {
        fetch(`http://localhost:5000/blogs/${id}`)
            .then(res => res.json())
            .then(data => {
                const updatedWish = { blogId: data.id, wishReq: wishEmail }

                fetch(`http://localhost:5000/wishlist`, {
                    method: 'POST',
                    headers: { 'Content-type': 'application/json' },
                    body: JSON.stringify(updatedWish)
                })
                .then(res => res.json())
                .then(data => {
                    if (data.insertId) {
                        Swal.fire('Success', 'Added to wishlist', 'success')
                    }
                })
            })
    }

    const handleSearch = (e)=>{
        e.preventDefault()
        const title = e.target.search.value

        fetch(`http://localhost:5000/blogs/searched/${title}`)
            .then(res => res.json())
            .then(data => setBlogs(data))
    }

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Confirm Delete',
            text: 'Are you sure?',
            icon: 'warning',
            showCancelButton: true
        });

        if (result.isConfirmed) {
            fetch(`http://localhost:5000/blogs/${id}`, {
                method: 'DELETE'
            })
            .then(res => res.json())
            .then(data => {
                if (data.affectedRows > 0) {
                    Swal.fire('Deleted!', '', 'success')
                    setBlogs(blogs.filter(blog => blog.id !== id))
                }
            })
        }
    }

    return (
        <div>
            <h2 className="text-3xl font-extrabold text-center mb-10">
                {blogs.length} Blog Posts
            </h2>

            <form onSubmit={handleSearch} className="w-1/2 mx-auto mb-10 relative">
                <input className="input input-bordered w-full mt-3" type="search" name="search" />
                <input className="absolute top-3 right-0 px-7 btn bg-gray-900 text-white" type="submit" value="Search" />
            </form>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    blogs.map(blog => (
                        <BlogCard 
                            key={blog.id}
                            blog={blog}
                            handleDelete={handleDelete}
                            handleWishlist={handleWishlist}
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default AllBooks;