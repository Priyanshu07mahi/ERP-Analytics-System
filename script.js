// ================= LOAD DATA =================
let stock = JSON.parse(localStorage.getItem("stock")) || {};
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let cash = JSON.parse(localStorage.getItem("cash")) || 0;
let vendors = JSON.parse(localStorage.getItem("vendors")) || [];
let customers = JSON.parse(localStorage.getItem("customers")) || [];

let costPrices = JSON.parse(localStorage.getItem("costPrices")) || {};
let sellPrices = JSON.parse(localStorage.getItem("sellPrices")) || {};
let invoices = JSON.parse(localStorage.getItem("invoices")) || [];

// ================= SAVE =================
function saveAll() {
    localStorage.setItem("stock", JSON.stringify(stock));
    localStorage.setItem("transactions", JSON.stringify(transactions));
    localStorage.setItem("cash", JSON.stringify(cash));
    localStorage.setItem("vendors", JSON.stringify(vendors));
    localStorage.setItem("customers", JSON.stringify(customers));
    localStorage.setItem("costPrices", JSON.stringify(costPrices));
    localStorage.setItem("sellPrices", JSON.stringify(sellPrices));
    localStorage.setItem("invoices", JSON.stringify(invoices));
}

// ================= NOTIFICATION =================
function notify(msg) {
    let n = document.createElement("div");
    n.innerText = msg;
    n.style.position = "fixed";
    n.style.bottom = "20px";
    n.style.right = "20px";
    n.style.background = "#2563eb";
    n.style.color = "white";
    n.style.padding = "10px 15px";
    n.style.borderRadius = "6px";
    n.style.zIndex = "1000";
    document.body.appendChild(n);

    setTimeout(() => n.remove(), 2000);
}

// ================= DATE =================
function getDate(inputId) {
    let input = document.getElementById(inputId);
    return input && input.value
        ? input.value
        : new Date().toISOString().split("T")[0];
}

// ================= PRICE =================
function setCostPrice(item, price) {
    costPrices[item] = price;
    saveAll();
}

function setSellPrice(item, price) {
    sellPrices[item] = price;
    saveAll();
}

// ================= MM =================
function addMaterial(name, qty, vendor, date) {
    if (!name || qty <= 0) {
        notify("Invalid input");
        return;
    }

    stock[name] = (stock[name] || 0) + qty;

    let cp = costPrices[name] || 100;

    addTransaction("Expense", qty * cp, vendor, name, date);

    saveAll();
    notify("Material added");
}

// ================= SD =================
function sellProduct(name, qty, customer, date) {
    if (!stock[name] || stock[name] < qty) {
        notify("Not enough stock for " + name);
        return false;
    }

    stock[name] -= qty;

    let sp = sellPrices[name] || 200;

    addTransaction("Revenue", qty * sp, customer, name, date);

    checkLowStock();

    saveAll();
    return true;
}

// ================= FI =================
function addTransaction(type, amount, party, item, date) {
    transactions.push({
        type,
        amount,
        party,
        item,
        date: date || new Date().toISOString().split("T")[0]
    });

    if (type === "Revenue") cash += amount;
    if (type === "Expense") cash -= amount;
}

// ================= MASTER =================
function addVendor(name) {
    if (!name) return;
    vendors.push(name);
    saveAll();
    notify("Vendor added");
}

function addCustomer(name) {
    if (!name) return;
    customers.push(name);
    saveAll();
    notify("Customer added");
}

// ================= LOW STOCK =================
function checkLowStock() {
    for (let item in stock) {
        if (stock[item] < 3) {
            notify(item + " low stock!");
        }
    }
}

// ================= ADVANCED INVOICE =================
function generateInvoice(cart, customer, date) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let invoiceNo = "INV-" + (invoices.length + 1);

    let y = 20;

    // Header
    doc.setFontSize(18);
    doc.text("ERP SALES INVOICE", 60, y);

    y += 10;
    doc.setFontSize(12);
    doc.text("Invoice No: " + invoiceNo, 20, y);
    doc.text("Date: " + date, 140, y);

    y += 10;
    doc.text("Customer: " + customer, 20, y);

    y += 10;
    doc.line(20, y, 190, y);

    y += 10;

    // Table header
    doc.text("Item", 20, y);
    doc.text("Qty", 90, y);
    doc.text("Price", 120, y);
    doc.text("Total", 160, y);

    y += 5;
    doc.line(20, y, 190, y);

    let grandTotal = 0;

    // Items
    cart.forEach(item => {
        let total = item.qty * item.price;
        grandTotal += total;

        y += 10;
        doc.text(item.name, 20, y);
        doc.text(String(item.qty), 90, y);
        doc.text("₹" + item.price, 120, y);
        doc.text("₹" + total, 160, y);
    });

    y += 10;
    doc.line(20, y, 190, y);

    y += 10;
    doc.setFontSize(14);
    doc.text("Grand Total: ₹" + grandTotal, 120, y);

    y += 15;
    doc.setFontSize(10);
    doc.text("Thank you for your business!", 60, y);

    // Save invoice
    invoices.push({
        invoiceNo,
        customer,
        date,
        items: cart,
        total: grandTotal
    });

    saveAll();

    doc.save(invoiceNo + ".pdf");
}

// ================= EXPORT =================
function exportJSON() {
    let data = { stock, transactions, cash, vendors, customers };

    let blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json"
    });

    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "erp.json";
    a.click();
}

function exportCSV() {
    let csv = "Type,Amount,Party,Item,Date\n";

    transactions.forEach(t => {
        csv += `${t.type},${t.amount},${t.party},${t.item},${t.date}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });

    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "erp.csv";
    a.click();
}

function exportPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.text("ERP Report", 20, 20);

    let y = 40;

    transactions.forEach((t, i) => {
        doc.text(`${i+1}. ${t.type} | ${t.party} | ₹${t.amount}`, 20, y);
        y += 10;
    });

    doc.save("report.pdf");
}

// ================= RESET =================
function resetSystem() {
    if (confirm("Reset system?")) {
        localStorage.clear();
        location.reload();
    }
}

// ================= ANALYTICS =================
function getTotalStock() {
    return Object.values(stock).reduce((a,b)=>a+b,0);
}

function getRevenueExpense() {
    let revenue = 0, expense = 0;

    transactions.forEach(t => {
        if (t.type === "Revenue") revenue += t.amount;
        if (t.type === "Expense") expense += t.amount;
    });

    return { revenue, expense };
}

function getProfit() {
    let { revenue, expense } = getRevenueExpense();
    return revenue - expense;
}

function getKPIs() {
    let revenue = 0, expense = 0, orders = 0;

    transactions.forEach(t => {
        if (t.type === "Revenue") {
            revenue += t.amount;
            orders++;
        }
        if (t.type === "Expense") expense += t.amount;
    });

    let profit = revenue - expense;
    let avgOrder = orders ? (revenue / orders).toFixed(0) : 0;
    let margin = revenue ? ((profit / revenue) * 100).toFixed(1) : 0;

    return { revenue, expense, profit, avgOrder, margin };
}

function getTopProduct() {
    let map = {};

    transactions.forEach(t => {
        if (t.type === "Revenue") {
            map[t.item] = (map[t.item] || 0) + t.amount;
        }
    });

    let top = Object.entries(map).sort((a,b)=>b[1]-a[1])[0];
    return top ? top[0] : "N/A";
}

function getDailySales() {
    let map = {};

    transactions.forEach(t => {
        if (t.type === "Revenue") {
            map[t.date] = (map[t.date] || 0) + t.amount;
        }
    });

    return map;
}

function generateInsights() {
    let { revenue, expense } = getRevenueExpense();
    let profit = revenue - expense;

    let insights = [];

    if (profit > 0) insights.push("Business is profitable");
    else insights.push("Business is in loss");

    let top = getTopProduct();
    if (top !== "N/A") insights.push("Top product: " + top);

    if (getTotalStock() < 5) insights.push("Low inventory risk");

    return insights;
}

// ================= DARK MODE =================
function toggleDark() {
    document.body.classList.toggle("dark");
}