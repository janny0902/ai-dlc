from pydantic import BaseModel, Field


class CategoryResponse(BaseModel):
    id: int
    name: str
    sort_order: int


class MenuResponse(BaseModel):
    id: int
    name: str
    price: int
    description: str | None = None
    image_url: str | None = None
    category_id: int
    sort_order: int


class MenuDetailResponse(MenuResponse):
    category_name: str
    is_available: bool


class MenuCreateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    price: int = Field(..., ge=0)
    description: str | None = None
    category_id: int
    image_url: str | None = None


class MenuUpdateRequest(BaseModel):
    name: str | None = Field(None, min_length=1, max_length=100)
    price: int | None = Field(None, ge=0)
    description: str | None = None
    category_id: int | None = None
    image_url: str | None = None
    is_available: bool | None = None


class MenuOrderUpdateItem(BaseModel):
    menu_id: int
    sort_order: int


class MenuOrderUpdateRequest(BaseModel):
    items: list[MenuOrderUpdateItem]
