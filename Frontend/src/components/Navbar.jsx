const Navbar = ({ activeTab, onTabChange, userCount, onRefresh }) => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <span className="navbar-logo">Form-fillup</span>
                <span className="navbar-subtitle">User Management</span>
            </div>

            <div className="navbar-links">
                <button
                    type="button"
                    className={activeTab === "all" ? "nav-btn active" : "nav-btn"}
                    onClick={() => onTabChange("all")}
                >
                    All
                </button>
                <button
                    type="button"
                    className={activeTab === "register" ? "nav-btn active" : "nav-btn"}
                    onClick={() => onTabChange("register")}
                >
                    Register
                </button>
                <button
                    type="button"
                    className={activeTab === "users" ? "nav-btn active" : "nav-btn"}
                    onClick={() => onTabChange("users")}
                >
                    Users ({userCount})
                </button>
                <button
                    type="button"
                    className="nav-btn nav-refresh"
                    onClick={onRefresh}
                >
                    Refresh
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
