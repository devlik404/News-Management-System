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
GET /health  > Testing for connection

POST /api/news 
{
"title": "Breaking News docker",
"content": "Testing end to end API integration",
"author": "Malik Fajar",
"source": "docker"
}

GET /api/news?page=1&limit=10

GET /api/search?q=docker


## Cara Menjalankan
```bash
git clone <repo>
cd news-management-system
docker compose up --build
