# Mini Project – Sistem Manajemen Berita

## Tech Stack
- Node.js (Express)
- MySQL
- RabbitMQ
- Elasticsearch
- Docker & Docker Compose

## Arsitektur
Client → API → MySQL  
Client → API → Elasticsearch (search)  
API → RabbitMQ → Worker → Elasticsearch

## ENDPOINT 
GET /api/news?page=1&limit=10

GET /api/search?q=bitcoin

## Request 
{
  "title": "contoh",
  "content": "contoh...",
  "author": "Admin",
  "source": "contoh"
}

## Cara Menjalankan
```bash
git clone <repo>
cd mini-news-system
docker compose up --build
