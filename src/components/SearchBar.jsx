import { Search, User } from "lucide-react";

export default function SearchBar({ setQuery, userData, setUserFilter }) {
    // Handlers
    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    const handleUserFilterChange = (e) => {
        setUserFilter(e.target.value);
    };

    // Render
    return (
        <div className="search-bar">
            <div className="search-field">
                <Search className="icon" />
                <input
                    type="text"
                    placeholder="Search posts"
                    onChange={handleInputChange}
                />
            </div>
            <div className="search-field">
                <User className="icon" />
                <select
                    id="user-filter-select"
                    onChange={handleUserFilterChange}
                >
                    <option key={0} value="">
                        None
                    </option>
                    {userData.map((user) => (
                        <option key={user.id} value={user.id}>
                            {user.name}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
