from __future__ import annotations

from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    _ROOT = Path(__file__).resolve().parents[2]
    model_config = SettingsConfigDict(
        env_file=(str(_ROOT / ".env"), str(_ROOT / ".env.local")),
        extra="ignore",
    )

    DATABASE_URL: str

    # Example: https://api.example.com
    API_PUBLIC_BASE_URL: str = ""

    # Comma-separated list, e.g. "https://admin.example.com,https://app.example.com"
    ALLOWED_ORIGINS: str = ""

    SESSION_COOKIE_NAME: str = "session"

    # Example: ".example.com" to share cookie between subdomains.
    # You may leave empty in local dev.
    COOKIE_DOMAIN: str = ""

    COOKIE_SECURE: bool = True
    COOKIE_SAMESITE: str = "none"  # must be 'none' for cross-subdomain

    ADMIN_USERNAME: str = "admin"
    ADMIN_PASSWORD: str = "admin123"

    # security
    BCRYPT_ROUNDS: int = 12


settings = Settings()
