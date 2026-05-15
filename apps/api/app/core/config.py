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


settings = Settings()
