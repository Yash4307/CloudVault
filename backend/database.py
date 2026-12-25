from sqlalchemy import create_engine
from sqlalchemy.engine import make_url
import ssl
from pathlib import Path
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Get database URL from environment variable
DATABASE_URL = os.getenv("DATABASE_URL")

# Create SQLAlchemy engine
url = make_url(DATABASE_URL)
if os.name == "nt" and url.drivername in ("postgresql", "postgresql+psycopg2"):
    # Windows Application Control can block the native libpq bundled with psycopg2.
    url = url.set(drivername="postgresql+pg8000").difference_update_query(["sslmode"])
    tls = ssl.create_default_context()
    if (url.host or "").endswith((".supabase.co", ".pooler.supabase.com")):
        for year in (2021, 2025):
            tls.load_verify_locations(cafile=str(Path(__file__).with_name(f"supabase-ca-{year}.pem")))
    engine = create_engine(url, connect_args={"ssl_context": tls, "timeout": 15})
else:
    engine = create_engine(url)

# Create SessionLocal class for database sessions
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create Base class for models
Base = declarative_base()

# Dependency to get database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
