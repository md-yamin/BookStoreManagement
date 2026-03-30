import { Carousel } from 'rsuite';
import Newsletter from "./Newsletter";
import { useEffect, useState } from 'react';
import BlogCard from '../../Shared/BlogCard';
import Swal from 'sweetalert2';
import AuthorCard from './AuthorCard';

const Home = () => {

    const [blogs, setBlogs] = useState([])


    const wishEmail = localStorage.getItem("userEmail")


    useEffect(() => {
        fetch('http://localhost:5000/blogs')
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])


    const handleWishlist = (id) => {

        if (!wishEmail) {
            return Swal.fire('Error', 'Please login first', 'error')
        }

        fetch(`http://localhost:5000/blogs/${id}`)
            .then(res => res.json())
            .then(data => {
                const updatedWish = {
                    blogId: data.id,
                    wishReq: wishEmail
                }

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

    return (
        <div className="container mx-auto space-y-10">


            <Carousel autoplay className="rounded-lg">
                <div>
                    <h2 className='text-4xl font-bold bg-cover h-60 flex items-center justify-center'
                        style={{ backgroundImage: 'url(https://i.ibb.co/C1p3wT9/52257.jpg)' }}>
                        Blog Stream
                    </h2>
                </div>
                <div>
                    <h2 className='text-4xl font-bold bg-cover h-60 flex items-center justify-center'
                        style={{ backgroundImage: 'url(https://i.ibb.co/tJGnRqx/9220705.jpg)' }}>
                        Enjoy Quality Blogs
                    </h2>
                </div>
            </Carousel>


            <h2 className='text-center text-3xl font-bold'>Recent Posts</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    blogs.map(blog => (
                        <BlogCard 
                            key={blog.id}
                            blog={blog}
                            handleWishlist={handleWishlist}
                        />
                    ))
                }
            </div>


            <h2 className='text-center text-3xl font-bold'>Subscribe To Authors</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    blogs.map(blog => (
                        <AuthorCard key={blog.id} blog={blog} />
                    ))
                }
            </div>

            <Newsletter />
        </div>
    );
};

export default Home;