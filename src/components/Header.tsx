import './Header.css';

export const Header = () => {
    return (
        <header className="header">
            <div className="container header-content">
                <div className="logo">
                    EduCompass
                </div>
                <nav className="nav">
                    <a href="#" className="nav-link">Home</a>
                    <a href="#institutions" className="nav-link">Institutions</a>
                    <a href="#funding" className="nav-link">Funding</a>
                </nav>
            </div>
        </header>
    );
};
