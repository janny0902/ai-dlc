"use client";

import { useDispatch } from "react-redux";
import { addItem } from "@/store/slices/cartSlice";
import { Menu } from "@/types";

interface Props {
  menu: Menu;
  onDetail: (menu: Menu) => void;
}

export default function MenuCard({ menu, onDetail }: Props) {
  const dispatch = useDispatch();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addItem({ menuId: menu.id, name: menu.name, price: menu.price, quantity: 1, imageUrl: menu.image_url }));
  };

  return (
    <div className="card cursor-pointer flex gap-3" onClick={() => onDetail(menu)} data-testid={`menu-card-${menu.id}`}>
      {menu.image_url && (
        <img src={menu.image_url} alt={menu.name} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium truncate">{menu.name}</h3>
        <p className="text-sm text-gray-500 truncate">{menu.description}</p>
        <p className="text-primary font-bold mt-1">{menu.price.toLocaleString()}원</p>
      </div>
      <button onClick={handleAdd} className="btn-primary self-center text-xl px-3" data-testid={`menu-add-${menu.id}`}>+</button>
    </div>
  );
}
