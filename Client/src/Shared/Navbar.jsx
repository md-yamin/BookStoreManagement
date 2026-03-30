
import { NavLink } from "react-router-dom";
// import Swal from "sweetalert2";
import '../App.css'

const Navbar = () => {

    // const { user, logOut } = useContext(AuthContext)

    // const handleSignOut = async () => {
    //     try {
    //         await logOut();
    //         Swal.fire({
    //             title: 'Logged Out',
    //             text: 'You have been logged out',
    //             icon: 'info'
    //         })
    //     } catch (error) {
    //         console.error(error);
    //     }
    // }

    const links = <>
        <NavLink className="lg:px-5 lg:py-3" to="/">Home</NavLink>
        <NavLink className="lg:px-5 lg:py-3" to="/add-blog">Add Blog</NavLink>
        <NavLink className="lg:px-5 lg:py-3" to="/all-blogs">All Blogs</NavLink>
        <NavLink className="lg:px-5 lg:py-3" to="/featured-blogs">Featured Blogs</NavLink>
        <NavLink className="lg:px-5 lg:py-3" to="/wishlist">Wishlist</NavLink>
    </>

    return (
        <div className="navbar bg-base-100">

            <div className="navbar-start">
                <img className="h-10" src="https://i.ibb.co/dWTwJpJ/Blog-logo.png" alt="" />
                <span className="text-xl font-bold ml-2">Blog Stream</span>
            </div>

            <div className="navbar-center hidden lg:flex gap-2">
                {links}
            </div>

            <div className="navbar-end gap-3">

                {/* {
                    user ?
                        <>
                            <button onClick={handleSignOut} className="btn bg-gray-900 text-white">
                                Logout
                            </button>

                            <img className="w-10 rounded-full" src={user.photoURL} alt="" />
                        </>
                        :
                        <>
                            <Link to="/login">
                                <button className="btn bg-gray-900 text-white">Login</button>
                            </Link>

                            <Link to="/register">
                                <button className="btn bg-gray-900 text-white">Register</button>
                            </Link>
                        </>
                } */}

            </div>
        </div>
    );
};

export default Navbar;