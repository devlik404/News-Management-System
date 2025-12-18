CREATE DATABASE IF NOT EXISTS mini_news;
USE mini_news;

CREATE TABLE IF NOT EXISTS news (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(100) NOT NULL,
    source VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional index untuk pencarian & sorting
CREATE INDEX idx_news_created_at ON news(created_at);
CREATE INDEX idx_news_author ON news(author);
