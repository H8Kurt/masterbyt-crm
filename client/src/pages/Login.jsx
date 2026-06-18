import { useState } from "react";
import api from "../services/api";

function Login() {

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response = await api.post(
                "/auth/login",
                {
                    login,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            window.location.href = "/";

        } catch {

            alert("Ошибка входа");

        }

    }

    return (
        <div className="container">

            <div
                className="row vh-100 justify-content-center align-items-center"
            >

                <div className="col-md-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h3 className="mb-4 text-center">
                                MasterByt CRM
                            </h3>

                            <form onSubmit={handleSubmit}>

                                <input
                                    className="form-control mb-3"
                                    placeholder="Логин"
                                    value={login}
                                    onChange={e =>
                                        setLogin(e.target.value)
                                    }
                                />

                                <input
                                    type="password"
                                    className="form-control mb-3"
                                    placeholder="Пароль"
                                    value={password}
                                    onChange={e =>
                                        setPassword(e.target.value)
                                    }
                                />

                                <button
                                    className="btn btn-primary w-100"
                                >
                                    Войти
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;