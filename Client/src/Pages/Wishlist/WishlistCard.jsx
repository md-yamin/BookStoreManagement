import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const WishlistCard = ({ oneWish, handleDelete }) => {

    const { id, title, image, short_description, category } = oneWish;

    return (
        <div className="card bg-base-300 shadow-xl image-full w-96 mx-auto">

            <figure>
                <img src={image} alt="blog" />
            </figure>

            <div className="card-body">
                <h2>{title}</h2>
                <p>{category}</p>
                <p>{short_description}</p>

                <div className="card-actions">
                    <Link to={`/blog-details/${id}`}>
                        <button className="btn btn-primary">Details</button>
                    </Link>

                    <button onClick={() => handleDelete(id)} className="btn btn-error">
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
};

WishlistCard.propTypes = {
    oneWish: PropTypes.object,
    handleDelete: PropTypes.func,
};

export default WishlistCard;