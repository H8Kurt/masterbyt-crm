import { useEffect, useState } from "react";
import api, { getUser } from "../services/api";

function Clients() {

    const user = getUser();

    const [clients, setClients] = useState([]);

    const [fullname, setFullname] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    useEffect(() => {
        loadClients();
    }, []);

    async function loadClients() {

        const res = await api.get("/clients");
        setClients(res.data);

    }

    async function createClient(e) {
        e.preventDefault();

        try {

            await api.post("/clients", {
                fullname,
                phone,
                email,
                address
            });

            setFullname("");
            setPhone("");
            setEmail("");
            setAddress("");

            loadClients();

        } catch (error) {
            alert("Ошибка создания клиента");
        }
    }

    return (
        <div>

            <h1>Клиенты</h1>

            {/* ФОРМА */}
            {(user?.role === "admin" || user?.role === "manager") && (
                <form
                    onSubmit={createClient}
                    className="mb-4 p-3 border rounded"
                >

                    <input
                        className="form-control mb-2"
                        placeholder="ФИО"
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Телефон"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Адрес"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />

                    <button className="btn btn-primary">
                        Добавить клиента
                    </button>

                </form>
            )}

            {/* ТАБЛИЦА */}
            <table className="table table-striped">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>ФИО</th>
                        <th>Телефон</th>
                        <th>Email</th>
                    </tr>
                </thead>

                <tbody>

                    {clients.map(c => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td>{c.fullname}</td>
                            <td>{c.phone}</td>
                            <td>{c.email}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Clients;