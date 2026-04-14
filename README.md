# Simple API Deployment

## 📌 Project Overview

This project is a minimal REST API built with Node.js and Express, deployed on an AWS EC2 instance and served publicly using Nginx as a reverse proxy.

The goal of this project is to demonstrate:

* Basic API development
* Running a backend service on a Linux server
* Reverse proxy configuration using Nginx
* Process management using PM2

---

## 🚀 Live URL

```
http://YOUR_EC2_PUBLIC_IP
```

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* Nginx (Reverse Proxy)
* PM2 (Process Manager)
* AWS EC2 (Ubuntu)

---

## 📂 Project Structure

```
/home/ubuntu/
│── index.js
│── package.json
│── package-lock.json
```

---

## ⚙️ How to Run Locally

### 1. Clone the repository

```
git clone https://github.com/yourusername/your-repo.git
cd your-repo
```

### 2. Install dependencies

```
npm install
```

### 3. Run the application

```
node index.js
```

### 4. Test endpoints

```
http://127.0.0.1:8000/
http://127.0.0.1:8000/health
http://127.0.0.1:8000/me
```

---

## 📡 API Endpoints

### 1. GET /

Response:

```
{
  "message": "API is running"
}
```

---

### 2. GET /health

Response:

```
{
  "message": "healthy"
}
```

---

### 3. GET /me

Response:

```
{
  "name": "Your Full Name",
  "email": "you@example.com",
  "github": "https://github.com/yourusername"
}
```

---

## 🌐 Deployment Details

### Application Setup

* The Node.js app runs on:

```
127.0.0.1:8000
```

* It is not publicly exposed.

---

### Process Management (PM2)

Start the app:

```
pm2 start index.js --name hng-api
```

Enable auto-start on reboot:

```
pm2 startup
pm2 save
```

---

### Nginx Reverse Proxy

Nginx listens on port 80 and forwards traffic to the Node.js app.

Config file:

```
/etc/nginx/sites-available/hng
```

Configuration:

```
server {
    listen 80;
    server_name _;

    location / {
        proxy_pass http://127.0.0.1:8000;
    }
}
```

Enable config:

```
sudo ln -s /etc/nginx/sites-available/hng /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
```

Restart Nginx:

```
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🔐 Security Configuration

* Only port **80 (HTTP)** is exposed publicly via EC2 Security Group
* Application runs on **localhost (127.0.0.1)** to prevent direct access
* Reverse proxy handles all external requests

---

## ⚡ Performance

* All endpoints respond in under **500ms**
* Lightweight Express server ensures fast response times

---

## ✅ Validation Checklist

* [x] All endpoints return **HTTP 200**
* [x] All responses are **JSON**
* [x] `/me` contains real personal details
* [x] App runs on a **local port (8000)**
* [x] Nginx proxies public traffic
* [x] Service persists using PM2
* [x] Public URL does not expose port 8000

---

## 👤 Author

**Your Name**
Email: [you@example.com](mailto:you@example.com)
GitHub: https://github.com/yourusername

