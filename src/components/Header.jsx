import UserInfo from "./UserInfo";

export default function Header() {
    // Render
    return (
        <div id="header">
            <a href="/">
                <h1>PostBoard</h1>
            </a>
            <UserInfo />
        </div>
    );
}
