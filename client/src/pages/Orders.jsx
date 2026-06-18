import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {

    const [orders, setOrders] = useState([]);
    const [clients, setClients] = useState([]);
    const [masters, setMasters] = useState([]);

    const [clientId, setClientId] = useState("");
    const [masterId, setMasterId] = useState("");
    const [deviceType, setDeviceType] = useState("");
    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [problem, setProblem] = useState("");

    useEffect(() => {
        loadOrders();
        loadClients();
        loadMasters();
    }, []);

    async function loadOrders() {
        const res = await api.get("/orders");
        setOrders(res.data);
    }

    async function loadClients() {
        const res = await api.get("/clients");
        setClients(res.data);
    }

    async function loadMasters() {
        const res = await api.get("/test/users");
        setMasters(res.data);
    }

    async function createOrder(e) {
        e.preventDefault();

        await api.post("/orders", {
            clientId,
            masterId,
            deviceType,
            brand,
            model,
            problem
        });

        setClientId("");
        setMasterId("");
        setDeviceType("");
        setBrand("");
        setModel("");
        setProblem("");

        loadOrders();
    }

    async function changeStatus(id, status) {
        await api.put(`/orders/${id}`, { status });
        loadOrders();
    }

    const statusColors = {
        new: "secondary",
        accepted: "primary",
        in_progress: "warning",
        waiting_parts: "info",
        completed: "success",
        issued: "dark",
        cancelled: "danger"
    };

    return (
        <div>

            <h1>Заявки</h1>

            {/* ФОРМА */}
            <form className="mb-4 p-3 border rounded" onSubmit={createOrder}>

                <select
                    className="form-control mb-2"
                    value={clientId}
                    onChange={(e) => setClientId(e.target.value)}
                >
                    <option value="">Клиент</option>
                    {clients.map(c => (
                        <option key={c.id} value={c.id}>
                            {c.fullname}
                        </option>
                    ))}
                </select>

                <select
                    className="form-control mb-2"
                    value={masterId}
                    onChange={(e) => setMasterId(e.target.value)}
                >
                    <option value="">Мастер (необязательно)</option>
                    {masters.map(m => (
                        <option key={m.id} value={m.id}>
                            {m.fullname} ({m.role})
                        </option>
                    ))}
                </select>

                <input
                    className="form-control mb-2"
                    placeholder="Тип техники"
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value)}
                />

                <input
                    className="form-control mb-2"
                    placeholder="Бренд"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                />

                <input
                    className="form-control mb-2"
                    placeholder="Модель"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                />

                <textarea
                    className="form-control mb-2"
                    placeholder="Проблема"
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                />

                <button className="btn btn-primary">
                    Создать заявку
                </button>

            </form>

            {/* ТАБЛИЦА */}
            <table className="table table-striped">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Техника</th>
                        <th>Клиент</th>
                        <th>Мастер</th>
                        <th>Статус</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map(o => (
                        <tr key={o.id}>

                            <td>{o.id}</td>
                            <td>{o.deviceType}</td>
                            <td>{o.Client?.fullname}</td>
                            <td>{o.User?.fullname}</td>

                            <td>
                                <select
                                    className={`form-select bg-${statusColors[o.status]} text-white`}
                                    value={o.status}
                                    onChange={(e) =>
                                        changeStatus(o.id, e.target.value)
                                    }
                                >
                                    <option value="new">Новая</option>
                                    <option value="accepted">Принята</option>
                                    <option value="in_progress">В работе</option>
                                    <option value="waiting_parts">Ожидание</option>
                                    <option value="completed">Готова</option>
                                    <option value="issued">Выдана</option>
                                    <option value="cancelled">Отменена</option>
                                </select>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Orders;