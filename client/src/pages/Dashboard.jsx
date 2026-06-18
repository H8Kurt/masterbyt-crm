import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {
        loadStats();
    }, []);

    async function loadStats() {
        const res = await api.get("/stats");
        setStats(res.data);
    }

    if (!stats) return <h3>Загрузка...</h3>;

    return (
        <div>

            <h1>Панель управления</h1>

            <div className="row mt-4">

                <div className="col-md-4">
                    <div className="card text-bg-primary mb-3">
                        <div className="card-body">
                            <h5>Всего заявок</h5>
                            <h2>{stats.totalOrders}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card text-bg-warning mb-3">
                        <div className="card-body">
                            <h5>В работе</h5>
                            <h2>{stats.inProgress}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card text-bg-success mb-3">
                        <div className="card-body">
                            <h5>Завершено</h5>
                            <h2>{stats.completed}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card text-bg-secondary mb-3">
                        <div className="card-body">
                            <h5>Новые заявки</h5>
                            <h2>{stats.newOrders}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card text-bg-dark mb-3">
                        <div className="card-body">
                            <h5>Клиенты</h5>
                            <h2>{stats.clients}</h2>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;