"""AWS S3 client for menu image uploads."""

import uuid

import boto3
from fastapi import UploadFile

from app.config import settings


class S3Client:
    """Wrapper around boto3 S3 client for image upload/delete."""

    def __init__(self):
        self._client = None

    @property
    def client(self):
        if self._client is None:
            self._client = boto3.client(
                "s3",
                aws_access_key_id=settings.aws_access_key_id,
                aws_secret_access_key=settings.aws_secret_access_key,
                region_name=settings.aws_region,
            )
        return self._client

    async def upload_image(self, file: UploadFile, store_id: int) -> str:
        """Upload image to S3 and return the public URL."""
        ext = file.filename.rsplit(".", 1)[-1] if file.filename else "jpg"
        key = f"stores/{store_id}/menus/{uuid.uuid4()}.{ext}"
        content = await file.read()

        self.client.put_object(
            Bucket=settings.s3_bucket_name,
            Key=key,
            Body=content,
            ContentType=file.content_type or "image/jpeg",
        )

        return f"https://{settings.s3_bucket_name}.s3.{settings.aws_region}.amazonaws.com/{key}"

    async def delete_image(self, image_url: str) -> None:
        """Delete image from S3 by URL."""
        if not image_url or settings.s3_bucket_name not in image_url:
            return
        key = image_url.split(f"{settings.s3_bucket_name}.s3.{settings.aws_region}.amazonaws.com/")[-1]
        self.client.delete_object(Bucket=settings.s3_bucket_name, Key=key)


s3_client = S3Client()
