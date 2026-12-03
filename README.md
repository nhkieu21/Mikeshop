# 🛍️ MikeShop – E-commerce Website

MikeShop là hệ thống website thương mại điện tử được xây dựng nhằm cung cấp nền tảng mua sắm trực tuyến cho khách hàng và công cụ quản lý dành cho quản trị viên. Dự án tích hợp chatbot AI nhằm hỗ trợ tư vấn và giải đáp thắc mắc của khách hàng.

## ✨ Chức năng chính

- **Customer Website:** Giao diện dành cho khách hàng, hỗ trợ truy cập và trải nghiệm mua sắm trực tuyến.
- **Admin Dashboard:** Giao diện quản trị, hỗ trợ quản lý và theo dõi hoạt động của cửa hàng.
- **Backend API:** Xử lý nghiệp vụ và kết nối giữa frontend, dashboard và cơ sở dữ liệu.
- **AI Chatbot:** Tích hợp Rasa để tự động tư vấn, trả lời câu hỏi và hỗ trợ khách hàng.

## 📸 Website Interfaces

### 1. Customer Website

**Homepage – Trang chủ**

![Homepage](img-readme/homepage.png)

**Products – Danh sách sản phẩm**

![Products](img-readme/products.png)

### 2. Shopping & Payment

**Shopping Cart – Giỏ hàng**

![Shopping Cart](img-readme/cart.png)

**Payment Page – Trang thanh toán**

![Payment Page](img-readme/paymentpage.png)

### 3. AI Chatbot

Chatbot tích hợp Rasa hỗ trợ khách hàng trong quá trình mua sắm.

![Chatbot](img-readme/chatbot.png)

### 4. Admin Dashboard

**Dashboard – Tổng quan quản trị**

![Admin Dashboard](img-readme/Dashboard(admin).png)

**Product Management – Quản lý sản phẩm**

![Add Product](img-readme/add-product(admin).png)

**User Management – Quản lý người dùng**

![User Management](img-readme/list-of-users.png)

**Order Management – Quản lý đơn hàng**

![Order Information](img-readme/order-information(admin).png)

## 🛠️ Technologies

| Thành phần | Công nghệ |
|---|---|
| Frontend | ReactJS |
| Admin Dashboard | ReactJS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Chatbot | Python, Rasa |
| API | RESTful API |


## ⚙️ Installation

### 1. Clone project

```bash
git clone https://github.com/nhkieu21/Mikeshop.git
cd Mikeshop
```

### 2. Backend

```bash
cd mikeshop-backend
npm install
npm start
```

### 3. Frontend

```bash
cd mikeshop-frontend
npm install
npm start
```

### 4. Admin Dashboard

```bash
cd mikeshop-dashboard
npm install
npm start
```

### 5. Chatbot – Rasa

```bash
cd chatbot
rasa train
rasa run
```
