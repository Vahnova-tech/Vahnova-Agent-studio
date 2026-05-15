import os

from dotenv import load_dotenv

load_dotenv()


class Settings:
    app_name: str = "Vahnova Agent Studio API"
    openai_api_key: str | None = os.getenv("OPENAI_API_KEY")
    database_url: str = os.getenv(
        "DATABASE_URL",
        "postgresql://postgres:password@localhost/vahnova",
    )
    cors_origins: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "http://localhost:3000,http://127.0.0.1:3000,http://localhost:8080,http://127.0.0.1:8080",
        ).split(",")
        if origin.strip()
    ]


settings = Settings()
