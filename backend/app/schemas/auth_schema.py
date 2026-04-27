from pydantic import BaseModel, Field


class AdminLoginRequest(BaseModel):
    store_code: str = Field(..., min_length=1, max_length=50)
    username: str = Field(..., min_length=1, max_length=50)
    password: str = Field(..., min_length=4)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int


class TableAuthRequest(BaseModel):
    store_code: str = Field(..., min_length=1, max_length=50)
    table_number: int = Field(..., gt=0)
    password: str = Field(..., min_length=1)


class TableAuthResponse(BaseModel):
    store_id: int
    table_id: int
    table_number: int
    session_id: str | None = None
