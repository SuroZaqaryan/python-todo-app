# To-Do Task Manager

Полнофункциональный менеджер задач с backend на FastAPI и frontend на vanilla JavaScript.

## Технологии

### Backend
- Python 3.11+
- FastAPI
- SQLAlchemy 2.x (async)
- Pydantic
- SQLite (aiosqlite)

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## Установка

### Требования
- Python 3.11 или выше
- [uv](https://github.com/astral-sh/uv) (менеджер пакетов) - опционально, можно использовать pip

### Установка зависимостей

**С использованием uv (рекомендуется):**
```bash
uv sync
```

**С использованием pip:**
```bash
pip install -e .
```

или установите зависимости вручную:
```bash
pip install fastapi uvicorn[standard] sqlalchemy aiosqlite pydantic pydantic-settings
```

## Запуск проекта

### Способ 1: Через main.py (рекомендуется)
```bash
python main.py
```

### Способ 2: Через uvicorn напрямую
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Способ 3: С использованием uv
```bash
uv run python main.py
```

или

```bash
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

После запуска сервер будет доступен по адресу `http://localhost:8000`

### Открытие приложения

Откройте в браузере один из следующих адресов:
- `http://localhost:8000/` - автоматический редирект на главную страницу
- `http://localhost:8000/static/index.html` - прямая ссылка на frontend
- `http://localhost:8000/docs` - Swagger документация API

## API Endpoints

- `POST /tasks` - Создать задачу
- `GET /tasks` - Получить список задач (с пагинацией: `?skip=0&limit=100`)
- `GET /tasks/{id}` - Получить задачу по ID
- `PUT /tasks/{id}` - Обновить задачу
- `DELETE /tasks/{id}` - Удалить задачу

## Swagger документация

После запуска сервера доступна по адресу:
```
http://localhost:8000/docs
```

## Структура проекта

```
.
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI приложение
│   ├── database.py          # Настройка БД и сессий
│   ├── models.py            # SQLAlchemy модели
│   ├── schemas.py           # Pydantic схемы
│   ├── core/
│   │   ├── __init__.py
│   │   └── config.py        # Конфигурация
│   └── routers/
│       ├── __init__.py
│       └── tasks.py         # CRUD эндпоинты
├── frontend/
│   ├── index.html           # Главная страница
│   ├── style.css            # Стили
│   └── script.js            # JavaScript логика
├── main.py                  # Точка входа
└── pyproject.toml           # Зависимости
```

## Функционал

- ✅ Создание задач с названием, описанием и приоритетом
- ✅ Просмотр списка всех задач
- ✅ Редактирование задач
- ✅ Отметка задач как выполненных
- ✅ Удаление задач
- ✅ Пагинация на backend
- ✅ Адаптивный дизайн
- ✅ Swagger документация

