import axios from "axios";
import { useEffect, useState } from "react";

export default function Post({ postData, active, setActivePost }) {
    // State
    const [comments, setComments] = useState([]);

    // Effects
    useEffect(() => {
        const fetchComments = () => {
            axios
                .get(
                    `https://jsonplaceholder.typicode.com/posts/${postData.id}/comments`
                )
                .then((response) => {
                    setComments(response.data);
                });
        };

        if (active) {
            fetchComments();
        }
    }, [active, postData.id]);

    // Handlers
    const onPostClick = () => {
        setActivePost(postData.id);
    };

    const showComments = comments.length > 0 && active;

    // Render
    return (
        <div className={`post ${active ? "active" : ""}`} onClick={onPostClick}>
            <h2>{postData.title}</h2>
            <p>{showComments ? postData.body : postData.truncatedBody}</p>
            <div className="metadata">
                <span className="author">
                    Posted by {postData.userData.name}
                </span>
                {showComments && (
                    <span className="comments-title">
                        Comments({comments.length})
                    </span>
                )}
            </div>
            <div className={`comments ${showComments && "visible"}`}>
                {showComments && (
                    <>
                        {comments.map((comment) => (
                            <div className="comment" key={comment.id}>
                                <span className="body">{comment.body}</span>
                                <span className="author">
                                    by {comment.email}
                                </span>
                            </div>
                        ))}
                    </>
                )}
            </div>
        </div>
    );
}
