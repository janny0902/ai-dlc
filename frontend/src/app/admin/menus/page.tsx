"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { getAdminMenus, createMenu, updateMenu, deleteMenu, getCategories } from "@/lib/api/menuApi";
import { Menu, Category } from "@/types";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import MenuForm from "@/components/admin/MenuForm";
import Loading from "@/components/common/Loading";

export default function MenusPage() {
  const { storeId } = useSelector((s: RootState) => s.auth);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editMenu, setEditMenu] = useState<Menu | null>(null);

  const fetchData = async () => {
    if (!storeId) return;
    const [menuRes, catRes] = await Promise.all([getAdminMenus(storeId), getCategories(storeId)]);
    setMenus(menuRes.data);
    setCategories(catRes.data);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [storeId]);

  const handleCreate = async (data: Record<string, unknown>) => {
    if (!storeId) return;
    await createMenu(storeId, data);
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Record<string, unknown>) => {
    if (!editMenu) return;
    await updateMenu(editMenu.id, data);
    setEditMenu(null);
    fetchData();
  };

  const handleDelete = async (menuId: number) => {
    if (!confirm("이 메뉴를 삭제하시겠습니까?")) return;
    await deleteMenu(menuId);
    fetchData();
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">메뉴 관리</h1>
        <Button onClick={() => setShowForm(true)} data-testid="menu-add-btn">메뉴 추가</Button>
      </div>

      <div className="space-y-3">
        {menus.map((menu) => (
          <div key={menu.id} className="card flex items-center gap-4" data-testid={`admin-menu-${menu.id}`}>
            {menu.image_url && <img src={menu.image_url} alt={menu.name} className="w-16 h-16 rounded-lg object-cover" />}
            <div className="flex-1">
              <h3 className="font-medium">{menu.name}</h3>
              <p className="text-primary font-bold">{menu.price.toLocaleString()}원</p>
              <p className="text-xs text-gray-400">{categories.find((c) => c.id === menu.category_id)?.name}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" className="text-xs" onClick={() => setEditMenu(menu)} data-testid={`admin-menu-edit-${menu.id}`}>수정</Button>
              <Button variant="danger" className="text-xs" onClick={() => handleDelete(menu.id)} data-testid={`admin-menu-delete-${menu.id}`}>삭제</Button>
            </div>
          </div>
        ))}
        {menus.length === 0 && <p className="text-center text-gray-400 py-8">등록된 메뉴가 없습니다</p>}
      </div>

      {showForm && (
        <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="메뉴 추가">
          <MenuForm categories={categories} onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </Modal>
      )}

      {editMenu && (
        <Modal isOpen={!!editMenu} onClose={() => setEditMenu(null)} title="메뉴 수정">
          <MenuForm menu={editMenu} categories={categories} onSubmit={handleUpdate} onCancel={() => setEditMenu(null)} />
        </Modal>
      )}
    </div>
  );
}
