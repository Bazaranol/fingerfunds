## Cтек технологий
**Frontend:** React + TypeScript + Vite  
**Backend:** PHP 8.2 + SQLite (PDO)  
**Инфраструктура:** Docker + Nginx + PHP-FPM


## Запуск через Docker

```bash
cd fingerfunds

cp .env.example .env
# в .env поменять JWT_SECRET - но можно и без этого

docker-compose up --build

#Или

docker compose up --build

# Работает на http://localhost:80
```

Остановка:
```bash
docker-compose down
```

Остановка с удалением данных БД:
```bash
docker-compose down -v
```


##  API 

### `POST /api/register.php`

Тело запроса:
```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

Успех `200`:
```json
{
  "message": "Account created successfully",
  "token": "<JWT>"
}
```

Ошибки: `400` — невалидный JSON, `422` — ошибки валидации, `409` — email уже занят.
