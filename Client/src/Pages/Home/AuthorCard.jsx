import { useState } from "react";
import { FaUserAlt } from "react-icons/fa";
import PropTypes from "prop-types";
import { ToastContainer, toast } from "react-toastify";

const AuthorCard = ({ blog }) => {
  const { name, userImg } = blog;

  const [subscribed, setSubscribed] = useState(false);

  const handleClick = () => {
    setSubscribed(!subscribed);

    if (subscribed) {
      toast(`You have Unsubscribed from ${name}`);
    } else {
      toast(`Thank you for subscribing to ${name}`);
    }
  };

  return (
    <div className="flex flex-col justify-center max-w-xs p-6 shadow-md rounded-xl mx-auto">
      {userImg ? (
        <img src={userImg} className="w-32 h-32 mx-auto rounded-full" />
      ) : (
        <FaUserAlt className="text-black text-4xl w-32 h-32 mx-auto rounded-full" />
      )}

      <div className="text-center mt-4">
        <h2 className="text-xl font-semibold mb-3">{name}</h2>

        {!subscribed ? (
          <button onClick={handleClick} className="btn bg-gray-900 text-white">
            Subscribe
          </button>
        ) : (
          <button onClick={handleClick} className="btn btn-primary">
            Unsubscribe
          </button>
        )}

        <ToastContainer />
      </div>
    </div>
  );
};

AuthorCard.propTypes = {
  blog: PropTypes.shape({
    name: PropTypes.string.isRequired,
    userImg: PropTypes.string,
  }).isRequired,
};

export default AuthorCard;
