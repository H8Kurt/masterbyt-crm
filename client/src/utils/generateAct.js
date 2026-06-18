import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import roboto from "../fonts/Roboto-Regular.ttf?base64";

export function generateAct(order) {

    const doc = new jsPDF();

    // 🔥 подключаем шрифт
    doc.addFileToVFS("Roboto.ttf", roboto);
    doc.addFont("Roboto.ttf", "Roboto", "normal");
    doc.setFont("Roboto");

    doc.setFontSize(16);
    doc.text("АКТ ПРИЁМА ТЕХНИКИ В РЕМОНТ", 20, 20);

    doc.setFontSize(10);
    doc.text(`Дата: ${new Date().toLocaleString()}`, 20, 30);

    autoTable(doc, {
        startY: 40,
        styles: {
            font: "Roboto"
        },
        head: [["Поле", "Значение"]],
        body: [
            ["Номер заявки", order.id],
            ["Клиент", order.Client?.fullname || "-"],
            ["Телефон", order.Client?.phone || "-"],
            ["Техника", order.deviceType || "-"],
            ["Бренд", order.brand || "-"],
            ["Модель", order.model || "-"],
            ["Проблема", order.problem || "-"],
            ["Мастер", order.User?.fullname || "-"],
            ["Статус", order.status || "-"]
        ]
    });

    const y = doc.lastAutoTable.finalY || 100;

    doc.text("Подпись клиента: ____________________", 20, y + 20);
    doc.text("Подпись мастера: ____________________", 20, y + 35);

    doc.save(`act_${order.id}.pdf`);
}