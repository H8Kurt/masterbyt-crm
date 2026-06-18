import { useEffect, useState } from "react";
import api from "../services/api";
import { generateAct } from "../utils/generateAct";

import {
    DndContext,
    useDraggable,
    useDroppable
} from "@dnd-kit/core";

/* =========================
   CARD (DRAGGABLE)
========================= */

function OrderCard({ order }) {

    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: order.id.toString()
    });

    const style = {
        transform: transform
            ? `translate(${transform.x}px, ${transform.y}px)`
            : undefined,
        cursor: "grab"
    };

    return (
        <div
            ref={setNodeRef}
            className="card p-2 mb-2"
            style={style}
        >

            {/* 🔥 ТОЛЬКО ЭТО ДЕЛАЕМ DRAG ЗОНОЙ */}
            <div {...listeners} {...attributes} style={{ cursor: "grab" }}>
                <b>#{order.id}</b>
                <div>{order.deviceType}</div>
                <div className="small text-muted">
                    {order.Client?.fullname}
                </div>
            </div>

            {/* 🔥 КНОПКИ ВНЕ DRAG ЗОНЫ */}
            <div
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
            >
               <button
    className="btn btn-dark btn-sm mt-2"
    onClick={(e) => {
        e.stopPropagation();
        window.open(`http://localhost:5000/api/orders/${order.id}/act`, "_blank");
    }}
>
    📄 Акт
</button>
            </div>

        </div>
    );
}

/* =========================
   COLUMN (DROP ZONE)
========================= */

function Column({ status, title, orders }) {

    const { setNodeRef } = useDroppable({
        id: status
    });

    return (
        <div
            ref={setNodeRef}
            className="p-2 border rounded bg-light"
            style={{ width: "250px", minHeight: "500px" }}
        >
            <h5 className="text-center">{title}</h5>

            {orders.map(o => (
                <OrderCard key={o.id} order={o} />
            ))}
        </div>
    );
}

/* =========================
   MAIN KANBAN
========================= */

function Kanban() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    async function loadOrders() {
        const res = await api.get("/orders");
        setOrders(res.data);
    }

    async function updateStatus(id, status) {
        await api.put(`/orders/${id}`, { status });
        loadOrders();
    }

    function handleDragEnd(event) {

        const { active, over } = event;

        if (!over) return;

        updateStatus(active.id, over.id);
    }

    const columns = [
        { key: "new", title: "🆕 Новые" },
        { key: "in_progress", title: "🟡 В работе" },
        { key: "waiting_parts", title: "⏳ Ожидание" },
        { key: "completed", title: "✅ Готово" },
        { key: "issued", title: "📦 Выдано" }
    ];

    return (
        <div>
            <h1>Канбан заявок</h1>

            <DndContext onDragEnd={handleDragEnd}>

                <div className="d-flex gap-3 overflow-auto">

                    {columns.map(col => (
                        <Column
                            key={col.key}
                            status={col.key}
                            title={col.title}
                            orders={orders.filter(o => o.status === col.key)}
                        />
                    ))}

                </div>

            </DndContext>

        </div>
    );
}

export default Kanban;