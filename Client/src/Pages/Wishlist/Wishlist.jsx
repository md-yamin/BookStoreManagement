import { useEffect, useState } from "react";
import WishlistCard from "./WishlistCard";

import Swal from "sweetalert2";

const Wishlist = () => {

    const userEmail = localStorage.getItem("userEmail")
    const [wish, setWish] = useState([])

    useEffect(() => {
        if (userEmail) {
            fetch(`http://localhost:5000/wishlist/${userEmail}`)
                .then(res => res.json())
                .then(data => setWish(data))
        }
    }, [userEmail])

    const handleDelete = async (id) => {

        const result = await Swal.fire({
            title: 'Confirm Delete',
            text: 'Remove from wishlist?',
            icon: 'warning',
            showCancelButton: true
        });

        if (result.isConfirmed) {
            fetch(`http://localhost:5000/wishlist/id/${id}`, {
                method: 'DELETE'
            })
            .then(res => res.json())
            .then(data => {
                if (data.affectedRows > 0) {
                    Swal.fire('Removed!', '', 'success')
                    setWish(wish.filter(w => w.id !== id))
                }
            })
        }
    }

    return (
        <div>
            <h2 className="text-2xl text-center mb-5">Wishlist</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    wish.map(oneWish => (
                        <WishlistCard 
                            key={oneWish.id}
                            oneWish={oneWish}
                            handleDelete={handleDelete}
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default Wishlist;