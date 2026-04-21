# 🚀 ERP Analytics System  
### Mini Enterprise Resource Planning System with Dashboard & Invoice Generation  

---

## 🌐 Live Demo

🔗 [https://github.com/Priyanshu07mahi/ERP-Analytics-System/](https://priyanshu07mahi.github.io/ERP-Analytics-System/)

---

## 📌 Overview

This project is a web-based ERP system that integrates:

- Procurement (MM)  
- Sales (SD)  
- Finance (FI)  
- Analytics Dashboard  

It simulates real-world business operations including inventory, sales, finance, and analytics.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A[User] --> B[Login System]
    B --> C[Dashboard]

    C --> D[Procurement MM]
    C --> E[Sales SD]
    C --> F[Finance FI]

    D --> G[Inventory Storage]
    E --> G
    F --> G

    E --> H[Invoice PDF Generator]

    G --> I[localStorage Database]
    H --> I

    I --> C
```

---

## 🔄 System Flow

```mermaid
flowchart LR
    A[User Login] --> B[Dashboard]

    B --> C[Procurement MM]
    B --> D[Sales SD]
    B --> E[Finance FI]

    C --> F[Add Materials]
    F --> G[Update Stock]

    D --> H[Add to Cart]
    H --> I[Process Sale]
    I --> J[Generate Invoice PDF]
    I --> G

    E --> K[Record Transactions]
    K --> L[Update Cash / Profit]

    G --> M[localStorage]
    L --> M
    J --> M

    M --> B
```

---

## 📁 Project Structure

```
Mini-ERP/
│
├── index.html        # Home / Overview page
├── dashboard.html    # Analytics dashboard
├── mm.html           # Procurement module (MM)
├── sd.html           # Sales module (SD)
├── fi.html           # Finance module (FI)
├── login.html        # Authentication page
├── style.css         # UI styling (premium dashboard theme)
└── script.js         # Core logic (ERP operations, storage, analytics)
```

---

## 🧩 Modules

### 📦 Procurement (MM)
- Vendor management  
- Material addition  
- Inventory tracking  
- Stock updates  
- Inventory valuation  

---

### 💰 Sales (SD)
- Customer management  
- Multi-product cart system  
- Bulk product selling  
- Automatic stock updates  
- Revenue tracking  
- Professional invoice generation (PDF)  

---

### 🏦 Finance (FI)
- Transaction records  
- Revenue & expense tracking  
- Profit calculation  
- Search & filtering  

---

### 📊 Dashboard

#### KPI Cards:
- Total Stock  
- Revenue  
- Profit  
- Margin  

#### Charts:
- Revenue vs Expense  
- Sales Trend  
- Stock Distribution  

#### Insights:
- Business insights generation  

---

## 🧠 Key Features

- Multi-module ERP architecture  
- Real-time data updates  
- Interactive analytics dashboard  
- Cart-based sales system  
- Automated invoice generation  
- Clean UI with dark mode  
- Fully client-side (no backend)  

---

## 📊 Tech Stack

| Category | Technology |
|--------|-----------|
| Frontend | HTML, CSS, JavaScript |
| Charts | Chart.js |
| PDF | jsPDF |
| Storage | localStorage |
| UI Design | Custom Dashboard UI |

---

## 📸 Screenshots

### 🔐 Login Page
![Login](screenshots/login.png)

### 📊 Dashboard
![Dashboard](screenshots/dashboard.png)

### 📦 Procurement Module
![MM](screenshots/mm.png)

### 💰 Sales Module
![SD](screenshots/sd.png)

### 🏦 Finance Module
![FI](screenshots/fi.png)

### 🧾 Invoice PDF
![Invoice](screenshots/invoice.png)

---

## 💡 Unique Points

- Combines ERP + Data Analytics in one system  
- Supports multi-product cart checkout  
- Generates structured business invoices automatically  
- Implements real-world workflow logic  
- Works completely without backend  
- Designed with modular architecture  

---

## 🔮 Future Improvements

- Backend integration (Node.js / Firebase)  
- Authentication system  
- Cloud database (MongoDB / MySQL)  
- Role-based access (Admin / Manager)  
- AI-based insights  
- Email invoice system  
- Mobile responsiveness  

---

## 👨‍💻 Author

Priyanshu Aryan Panda  
B.Tech CSE — KIIT University  

---

## ⚠️ Notes

- Data is stored in browser localStorage  
- No backend/database is used  
- Clearing browser data resets system  

---

## ⭐ Support

If you like this project, consider giving it a star ⭐
