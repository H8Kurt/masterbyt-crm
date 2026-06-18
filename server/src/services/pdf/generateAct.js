const PDFDocument = require("pdfkit");
const path = require("path");

function generateActPDF(order, res) {

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
        "Content-Disposition",
        `attachment; filename=act_${order.id}.pdf`
    );

    const doc = new PDFDocument({ size: "A4", margin: 40 });

    doc.pipe(res);

    // =========================
    // ШРИФТ (если есть файл)
    // =========================
    try {
        doc.registerFont(
            "Rus",
            path.join(__dirname, "../../fonts/Roboto-Regular.ttf")
        );
        doc.font("Rus");
    } catch (e) {
        doc.font("Helvetica"); // fallback
    }

    // =========================
    // НОМЕР АКТА
    // =========================
    const actNumber = `AKT-${String(order.id).padStart(6, "0")}`;

    // =========================
    // ШАПКА
    // =========================
    doc.fontSize(18).text("МАСТЕРБЫТ СЕРВИС", { align: "center" });
    doc.moveDown(0.3);

    doc.fontSize(10).text("Сервисный центр по ремонту техники", { align: "center" });
    doc.text("Тел: +7 (999) 123-45-67 | г. Москва", { align: "center" });

    doc.moveDown(1.5);

    doc.fontSize(14).text("АКТ ПРИЁМА ТЕХНИКИ В РЕМОНТ", { align: "center" });

    doc.moveDown(0.5);
    doc.fontSize(12).text(`Номер акта: ${actNumber}`);
    doc.text(`Дата: ${new Date().toLocaleString()}`);

    doc.moveDown(1);

    // =========================
    // БЛОК КЛИЕНТА
    // =========================
    doc.fontSize(13).text("1. ДАННЫЕ КЛИЕНТА", { underline: true });
    doc.moveDown(0.5);

    doc.fontSize(11);
    doc.text(`ФИО: ${order.Client?.fullname || "-"}`);
    doc.text(`Телефон: ${order.Client?.phone || "-"}`);

    doc.moveDown(1);

    // =========================
    // БЛОК ТЕХНИКИ
    // =========================
    doc.fontSize(13).text("2. ПРИНЯТАЯ ТЕХНИКА", { underline: true });
    doc.moveDown(0.5);

    doc.fontSize(11);
    doc.text(`Тип устройства: ${order.deviceType}`);
    doc.text(`Бренд: ${order.brand || "-"}`);
    doc.text(`Модель: ${order.model || "-"}`);

    doc.moveDown(1);

    // =========================
    // ПРОБЛЕМА
    // =========================
    doc.fontSize(13).text("3. ОПИСАНИЕ НЕИСПРАВНОСТИ", { underline: true });
    doc.moveDown(0.5);

    doc.fontSize(11);
    doc.text(order.problem || "Не указано", {
        width: 500
    });

    doc.moveDown(1);

    // =========================
    // МАСТЕР
    // =========================
    doc.fontSize(13).text("4. ПРИНИМАЮЩИЙ МАСТЕР", { underline: true });
    doc.moveDown(0.5);

    doc.fontSize(11);
    doc.text(`Мастер: ${order.User?.fullname || "-"}`);
    doc.text(`Статус: ${order.status}`);

    doc.moveDown(2);

    // =========================
    // ПОДПИСИ
    // =========================
    doc.fontSize(11);

    doc.text("Подпись клиента: __________________________");
    doc.moveDown(1);
    doc.text("Подпись мастера: __________________________");

    // =========================
    // FOOTER
    // =========================
    doc.moveDown(2);
    doc.fontSize(9).text(
        "Документ сформирован автоматически системой MasterByt CRM",
        { align: "center", color: "gray" }
    );

    doc.end();
}

module.exports = generateActPDF;