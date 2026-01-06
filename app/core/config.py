from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "sqlite+aiosqlite:///./tasks.db"
    project_name: str = "To-Do Task Manager"
    
    class Config:
        env_file = ".env"


settings = Settings()

