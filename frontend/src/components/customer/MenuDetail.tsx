"use client";

import { useDispatch } from "react-redux";
import { addItem } from "@/store/slices/cartSlice";
import { Menu } from "@/types";
import Button from "@/components/common/Button";

interface Props {
  menu: Menu;
  onClose: () => void;
}

export default function MenuDetail({ menu, onClose }: Props) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addItem({ menuId: menu.id, name: menu.name, price: menu.price, quantity: 1, imageUrl: menu.image_url }));
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-end" onClick={onClose}>
      <div className="bg-white w-full max-w-lg mx-auto rounded-t-2xl p-6" onClick={(e) => e.stopPropagation()} data-testid="menu-detail">
        {menu.image_url && <img src={menu.image_url} alt={menu.name} className="w-full h-48 rounded-xl object-cover mb-4" />}
        <h2 className="text-xl font-bold">{menu.name}</h2>
        <p className="text-gray-500 mt-2">{menu.description}</p>
        <p className="text-2xl font-bold text-primary mt-4">{menu.price.toLocaleString()}원</p>
        <Button onClick={handleAdd} className="w-full mt-6" data-testid="menu-detail-add">장바구니에 담기</Button>
      </div>
    </div>
  );
}
