import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Newsletter = () => {

    const makeToast = e => {
        e.preventDefault();
        const email = e.target.email.value;

        if (!email) {
            toast('Please provide an email');
        } else {
            toast("Thank you for subscribing to our newsletter");
            e.target.reset();
        }
    };

    return (
        <div className="hero rounded-lg" style={{ backgroundImage: 'url(https://i.ibb.co/6yxRHKg/901.jpg)' }}>
            <div className="hero-overlay bg-opacity-60"></div>

            <div className="hero-content text-center text-white">
                <div>
                    <h1 className="text-4xl font-bold">Get Daily Updates</h1>

                    <form onSubmit={makeToast} className="flex mt-5">
                        <input name='email' type="email" placeholder="example@email.com" className="p-3 text-black rounded-l-lg" />
                        <button type="submit" className="p-3 bg-purple-600 rounded-r-lg">
                            Subscribe
                        </button>
                    </form>

                    <ToastContainer />
                </div>
            </div>
        </div>
    );
};

export default Newsletter;