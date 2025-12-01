# 🛒 Giftos E-commerce

> Complete web platform for small businesses to manage and sell products online

[![Laravel](https://img.shields.io/badge/Laravel-10-red?logo=laravel)](https://laravel.com/)
[![PHP](https://img.shields.io/badge/PHP-8.2-blue?logo=php)](https://www.php.net/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-brightgreen?logo=mysql)](https://www.mysql.com/)
[![Docker](https://img.shields.io/badge/Docker-24-blue?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

---

## 📖 Description

**Giftos** is a modern web application that allows small businesses to create an online store with ease.  
The platform ensures a **secure, easy-to-manage system** for administrators while providing users with a **simple shopping experience**.

### ✨ Main Features

- 🛍️ **User Features**: Registration & login, browse categories/products, add to cart, place orders, view order history  
- ⚙️ **Admin Features**: Manage categories/products/orders, update order status, dashboard overview  
- 🔒 Secure login and session management  
- 📦 Dockerized for easy deployment  

---

## 🚀 Quick Start

### Prerequisites

- Docker Desktop  
- PHP 8+ (optional if using Docker)  
- Composer (optional if using Docker)  
- Node.js (optional for frontend assets)  

---

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/giftos.git
cd giftos
Copy the environment file

cp .env.example .env


Update .env for Docker

DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=edoc
DB_USERNAME=root
DB_PASSWORD=root


Start Docker containers

docker-compose up -d --build


Enter Laravel container

docker exec -it laravel_app bash


Install PHP dependencies

composer install


Generate application key

php artisan key:generate


Set folder permissions

chmod -R 777 storage bootstrap/cache


Run migrations

php artisan migrate

🐳 Docker Setup

The project runs three main containers:

web (Nginx) — Serves Laravel application

app (Laravel/PHP) — Executes PHP code

db (MySQL) — Stores application data

Volumes ensure code updates sync instantly.

Website: http://localhost:8080

phpMyAdmin: http://localhost:8081

🗂 Project Structure
giftos/
├── app/                       # Laravel application
├── bootstrap/
├── config/
├── database/
│   └── migrations/            # Database migrations
├── public/
├── resources/
├── routes/
├── storage/
├── tests/
├── docker-compose.yml
└── .env

🛠 Technology Stack
Frontend

Laravel Blade templates

Optional: Vue.js/React integration

Backend

Laravel 10 - Framework

PHP 8.2 - Runtime

MySQL 8 - Database

Docker & Docker Compose - Containerization

Composer - Dependency management

🎯 Detailed Features
🔐 Authentication

User registration and login

Session management

Secure password hashing

🛍️ Users

Browse categories and products

Add products to cart and place orders

View order history

⚙️ Admin

Manage products and categories

Update order status

View dashboard overview

📡 Database

To import an existing database into Docker MySQL container:

docker exec -i laravel_mysql mysql -u root -proot edoc < your_database_dump.sql

🧪 Testing

Run tests inside the Laravel container:

php artisan test

🗺 Roadmap
✅ Current Version

Complete user & admin features

Dockerized deployment

🔄 Next Version

Email notifications

Advanced reporting dashboard

Payment gateway integration

🤝 Contribution

Contributions are welcome!

Fork the repository

Create a feature branch (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add AmazingFeature')

Push branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License

MIT License - see LICENSE

👨‍💻 Author

Wiem Akrouti

Email: wiemakrouti58@gmail.com

📞 Support

Email: your.email@example.com

Issues: GitHub Issues

<div align="center">

⭐ If you like this project, give it a star! ⭐

Made with ❤️ using Laravel & Docker

</div> ```
