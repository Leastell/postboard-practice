import { useState } from "react";
import Post from "../components/Post";
import SearchBar from "../components/SearchBar";

export default function PostsPage({ posts, userData }) {
    // State
    const [searchQuery, setSearchQuery] = useState("");
    const [userFilter, setUserFilter] = useState("");
    const [activePost, setActivePost] = useState();

    const normalizedQuery = searchQuery.toLowerCase();

    // Filtering
    let filteredPosts = [...posts];

    // Filter by user
    if (userFilter !== "") {
        console.log("filtering by: ", userFilter);

        filteredPosts = filteredPosts.filter(
            (post) => post.userId == userFilter
        );
    }

    // Filter by search query
    filteredPosts = filteredPosts.filter((post) => {
        const normalizedTitle = post.title.toLowerCase();
        const normalizedBody = post.body.toLowerCase();
        return (
            normalizedTitle.includes(normalizedQuery) ||
            normalizedBody.includes(normalizedQuery)
        );
    });

    return (
        <div id="PostPage" className="page">
            <SearchBar
                setQuery={setSearchQuery}
                userData={userData}
                setUserFilter={setUserFilter}
            />
            {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                    <Post
                        key={post.id}
                        postData={post}
                        active={activePost == post.id}
                        setActivePost={setActivePost}
                    ></Post>
                ))
            ) : (
                <span className="no-posts">No posts found...</span>
            )}
        </div>
    );
}
