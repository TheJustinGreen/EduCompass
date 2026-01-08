import './Header.css';

export const Header = () => {
    return (
        <header className="header">
            <div className="container header-content">
                <div className="logo">
                    EduCompass
                </div>
                <nav className="nav">
                    {/* Navigation links removed for single page app feel */}
                </nav>
            </div>
        </header>
    );
};
