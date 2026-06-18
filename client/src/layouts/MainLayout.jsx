import { Link } from "react-router-dom";
import { getUser, logout } from "../services/api";

function MainLayout({ children }) {

    const user = getUser();

    return (
        <div className="d-flex">

            {/* SIDEBAR */}
            <div
                className="bg-dark text-white p-3 d-flex flex-column"
                style={{ width: "250px", height: "100vh" }}
            >

                <h4 className="mb-4">🛠 MasterByt CRM</h4>

                <nav className="nav flex-column">

                    <Link className="nav-link text-white" to="/">
                        📊 Панель
                    </Link>

                    <Link className="nav-link text-white" to="/clients">
                        👥 Клиенты
                    </Link>

                    <Link className="nav-link text-white" to="/orders">
                        🔧 Заявки
                    </Link>
                    <Link className="nav-link text-white" to="/kanban">
                        📋 Канбан
                    </Link>
                     <Link className="nav-link text-white" to="/users">
                        📋 Сотрудники
                    </Link>

                </nav>

                {/* РАЗДЕЛИТЕЛЬ */}
                <div className="mt-auto">

                    <hr className="text-white" />

                    {/* ПОЛЬЗОВАТЕЛЬ */}
                    <div className="mb-2 small">
                        👤 {user?.login} ({user?.role})
                    </div>

                    {/* КНОПКА ВЫХОДА */}
                    <button
                        className="btn btn-danger w-100"
                        onClick={logout}
                    >
                        🚪 Выйти
                    </button>

                </div>

            </div>

            {/* CONTENT */}
            <div className="p-4 w-100">
                {children}
            </div>

        </div>
    );
}

export default MainLayout;