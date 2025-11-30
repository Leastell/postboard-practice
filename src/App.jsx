import { BrowserRouter, Route, Routes } from "react-router";
import axios from "axios";
import { useEffect, useState } from "react";

import Header from "./components/Header";
import PostsPage from "./pages/PostsPage";

const MAX_BODY_PREVIEW_LENGTH = 100;

function App() {
    // State
    const [userData, setUserData] = useState([]);
    const [postsData, setPostsData] = useState([]);

    // Effects
    useEffect(() => {
        async function loadData() {
            const [postsResponse, usersResponse] = await Promise.all([
                axios.get("https://jsonplaceholder.typicode.com/posts"),
                axios.get("https://jsonplaceholder.typicode.com/users"),
            ]);

            const posts = postsResponse.data;
            const users = usersResponse.data;

            // Create a user lookup map
            const userMap = new Map(users.map((user) => [user.id, user]));

            // Enrich posts with the user data
            const enrichedPosts = posts.map((post) => ({
                ...post,
                truncatedBody:
                    post.body.length > MAX_BODY_PREVIEW_LENGTH
                        ? post.body.slice(0, MAX_BODY_PREVIEW_LENGTH - 3) +
                          "..."
                        : post.body,
                userData: userMap.get(post.userId),
            }));

            setUserData(users);
            setPostsData(enrichedPosts);
        }

        loadData();
    }, []);

    return (
        <>
            <Header />
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <PostsPage posts={postsData} userData={userData} />
                        }
                    />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
