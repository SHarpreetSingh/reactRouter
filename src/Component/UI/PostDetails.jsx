
import { NavLink } from 'react-router-dom'
import './post.css'

function PostDetails({ post, delePostData, handleUpdateData }) {
    // console.log("psot", delePostData())

    return (
        <li>
            <p > Title: {post.title} </p>
            <p > Des:{post.body} </p>

            <button onClick={() => handleUpdateData(post)}>Edit
            </button>
            <button className='btn-del'
                onClick={() => delePostData(post.id)}
            >Delete </button>
        </li>
    )
}

export default PostDetails
