import { useEffect, useState } from "react";
import api from "../services/api";

function Users() {

    const [users, setUsers] = useState([]);

    const [form, setForm] = useState({
        fullname: "",
        login: "",
        password: "",
        role: "master"
    });

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {

        const res = await api.get("/users");

        setUsers(res.data);
    }

    async function createUser() {

        try {

            await api.post("/users", form);

            setForm({
                fullname: "",
                login: "",
                password: "",
                role: "master"
            });

            loadUsers();

            const modal =
                bootstrap.Modal.getInstance(
                    document.getElementById("addUserModal")
                );

            modal.hide();

        } catch (e) {

            alert(
                e.response?.data?.message ||
                "Ошибка"
            );

        }

    }

    async function deleteUser(id) {

        if (!window.confirm("Удалить сотрудника?"))
            return;

        await api.delete(`/users/${id}`);

        loadUsers();
    }

    async function changeRole(user) {

        const newRole =
            user.role === "admin"
                ? "master"
                : "admin";

        await api.put(`/users/${user.id}`, {
            role: newRole
        });

        loadUsers();
    }

    return (
        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Сотрудники</h2>

                <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#addUserModal"
                >
                    ➕ Добавить сотрудника
                </button>

            </div>

            <div className="card shadow">

                <div className="card-body">

                    <table className="table table-hover align-middle">

                        <thead>

                        <tr>
                            <th>ID</th>
                            <th>ФИО</th>
                            <th>Логин</th>
                            <th>Роль</th>
                            <th>Действия</th>
                        </tr>

                        </thead>

                        <tbody>

                        {users.map(user => (

                            <tr key={user.id}>

                                <td>{user.id}</td>

                                <td>{user.fullname}</td>

                                <td>{user.login}</td>

                                <td>

                                    <span
                                        className={
                                            user.role === "admin"
                                                ? "badge bg-danger"
                                                : "badge bg-primary"
                                        }
                                    >
                                        {user.role}
                                    </span>

                                </td>

                                <td>

                                    <div className="d-flex gap-2">

                                        <button
                                            className="btn btn-warning btn-sm"
                                            onClick={() =>
                                                changeRole(user)
                                            }
                                        >
                                            Сменить роль
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                deleteUser(user.id)
                                            }
                                        >
                                            Удалить
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* MODAL */}

            <div
                className="modal fade"
                id="addUserModal"
                tabIndex="-1"
            >
                <div className="modal-dialog">

                    <div className="modal-content">

                        <div className="modal-header">

                            <h5>
                                Добавить сотрудника
                            </h5>

                            <button
                                className="btn-close"
                                data-bs-dismiss="modal"
                            />

                        </div>

                        <div className="modal-body">

                            <input
                                className="form-control mb-2"
                                placeholder="ФИО"
                                value={form.fullname}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        fullname: e.target.value
                                    })
                                }
                            />

                            <input
                                className="form-control mb-2"
                                placeholder="Логин"
                                value={form.login}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        login: e.target.value
                                    })
                                }
                            />

                            <input
                                type="password"
                                className="form-control mb-2"
                                placeholder="Пароль"
                                value={form.password}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        password: e.target.value
                                    })
                                }
                            />

                            <select
                                className="form-select"
                                value={form.role}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        role: e.target.value
                                    })
                                }
                            >
                                <option value="master">
                                    Мастер
                                </option>

                                <option value="admin">
                                    Администратор
                                </option>

                            </select>

                        </div>

                        <div className="modal-footer">

                            <button
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Отмена
                            </button>

                            <button
                                className="btn btn-success"
                                onClick={createUser}
                            >
                                Создать
                            </button>

                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
}

export default Users;