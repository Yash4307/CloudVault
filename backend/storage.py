import os
import httpx
from urllib.parse import quote
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

# Supabase configuration
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_KEY")  # Use service key for server-side operations
STORAGE_BUCKET = os.getenv("STORAGE_BUCKET", "cloudvault-files")

# Create Supabase client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)


def upload_file(stream, file_path: str, content_type: str, size: int):
    # Send the spooled multipart file in chunks instead of building a bytes object.
    response = httpx.post(
        f"{SUPABASE_URL.rstrip('/')}/storage/v1/object/{quote(STORAGE_BUCKET)}/{quote(file_path)}",
        headers={"apikey": SUPABASE_KEY, "Authorization": f"Bearer {SUPABASE_KEY}",
                 "Content-Type": "application/octet-stream", "Content-Length": str(size)},
        content=iter(lambda: stream.read(128 * 1024), b""), timeout=30,
    )
    response.raise_for_status()


def download_file(file_path: str) -> bytes:
    """
    Download a file from Supabase Storage.
    Returns file data as bytes.
    """
    try:
        response = supabase.storage.from_(STORAGE_BUCKET).download(file_path)
        return response
    
    except Exception as e:
        raise Exception(f"Failed to download file: {str(e)}")


def delete_file(file_path: str) -> bool:
    """
    Delete a file from Supabase Storage.
    Returns True if successful.
    """
    try:
        supabase.storage.from_(STORAGE_BUCKET).remove([file_path])
        return True
    
    except Exception as e:
        raise Exception(f"Failed to delete file: {str(e)}")


def rename_file(old_path: str, new_path: str) -> bool:
    """
    Rename/move a file in Supabase Storage.
    Returns True if successful.
    """
    try:
        # Download the file
        file_data = download_file(old_path)
        
        # Upload with new path
        supabase.storage.from_(STORAGE_BUCKET).upload(
            path=new_path,
            file=file_data
        )
        
        # Delete old file
        supabase.storage.from_(STORAGE_BUCKET).remove([old_path])
        
        return True
    
    except Exception as e:
        raise Exception(f"Failed to rename file: {str(e)}")


def ensure_bucket_exists():
    """
    Create storage bucket if it doesn't exist.
    Call this on app startup.
    """
    try:
        buckets = supabase.storage.list_buckets()
        bucket_names = [bucket.name for bucket in buckets]
        
        if STORAGE_BUCKET not in bucket_names:
            supabase.storage.create_bucket(
                id=STORAGE_BUCKET,
                options={"public": False}  # Private bucket
            )
            print(f"Bucket '{STORAGE_BUCKET}' created successfully")
        else:
            print(f"Bucket '{STORAGE_BUCKET}' already exists")
    
    except Exception as e:
        print(f"Warning: Could not create/verify bucket: {str(e)}")
