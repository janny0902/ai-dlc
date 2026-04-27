"use client";

import { useState } from "react";
import { Menu, Category } from "@/types";
import Button from "@/components/common/Button";

interface Props {
  menu?: Menu | null;
  categories: Category[];
  onSubmit: (data: Record<string, unknown>) => void;
  onCancel: () => void;
}

export default function MenuForm({ menu, categories, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(menu?.name || "");
  const [price, setPrice] = useState(menu?.price?.toString() || "");
  const [description, setDescription] = useState(menu?.description || "");
  const [categoryId, setCategoryId] = useState(menu?.category_id?.toString() || "");
  const [imageUrl, setImageUrl] = useState(menu?.image_url || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      price: parseInt(price),
      description: description || null,
      category_id: parseInt(categoryId),
      image_url: imageUrl || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-testid="menu-form">
      <div>
        <label className="block text-sm font-medium mb-1">메뉴명 *</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required
          className="w-full border rounded-lg px-4 py-3" data-testid="menu-form-name" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">가격 *</label>
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required min="0"
          className="w-full border rounded-lg px-4 py-3" data-testid="menu-form-price" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">설명</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2}
          className="w-full border rounded-lg px-4 py-3" data-testid="menu-form-description" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">카테고리 *</label>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required
          className="w-full border rounded-lg px-4 py-3" data-testid="menu-form-category">
          <option value="">선택</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">이미지 URL</label>
        <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
          className="w-full border rounded-lg px-4 py-3" data-testid="menu-form-image" />
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" type="button" onClick={onCancel} className="flex-1">취소</Button>
        <Button type="submit" className="flex-1" data-testid="menu-form-submit">{menu ? "수정" : "등록"}</Button>
      </div>
    </form>
  );
}
