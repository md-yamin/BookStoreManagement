import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const UpdateBook = () => {

    const { id } = useParams()
    const navigate = useNavigate()

    const userEmail = localStorage.getItem("userEmail")
    const time = Date.now()

    const [blog, setBlog] = useState({})


    useEffect(() => {
        fetch(`http://localhost:5000/blogs/${id}`)
            .then(res => res.json())
            .then(data => {
                setBlog(data)

 
                if (data.userEmail !== userEmail) {
                    Swal.fire('Error', 'You are not allowed to edit this', 'error')
                    navigate('/')
                }
            })
    }, [id, userEmail, navigate])

    const { name, title, image, email, short_description, detailed_description, category } = blog


    const handleUpdateBook = e => {
        e.preventDefault()
        const form = e.target

        const updatedBlog = {
            name: form.name.value,
            title: form.title.value,
            image: form.image.value,
            email: form.email.value,
            short_description: form.short_description.value,
            detailed_description: form.detailed_description.value,
            category: form.category.value,
            userEmail, // ✅ important
            time
        }

        fetch(`http://localhost:5000/blogs/${id}`, {
            method: 'PATCH',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(updatedBlog)
        })
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                Swal.fire('Error', data.error, 'error')
            } else {
                Swal.fire('Success', 'Blog updated successfully', 'success')
                navigate(`/blogs/${id}`)
            }
        })
    }

    return (
        <section className="p-6" style={{ backgroundImage: 'url(https://i.ibb.co/w7PyjsY/5357377-Internet-go.jpg)' }}>
            <form onSubmit={handleUpdateBook} className="container mx-auto space-y-10">

                <input name="image" defaultValue={image} placeholder="Image URL" className="input w-full" />
                <input name="title" defaultValue={title} placeholder="Title" className="input w-full" />
                <input name="name" defaultValue={name} placeholder="Name" className="input w-full" />
                <input name="email" defaultValue={email} placeholder="Email" className="input w-full" />

                <textarea name="short_description" defaultValue={short_description} className="input w-full" />
                <textarea name="detailed_description" defaultValue={detailed_description} className="input w-full" />

                <select name="category" defaultValue={category} className="select w-full">
                    <option>Animals</option>
                    <option>Anime</option>
                    <option>Comedy</option>
                    <option>Tech</option>
                </select>

                <button className="btn bg-black text-white">Update</button>
            </form>
        </section>
    );
};

export default UpdateBook;