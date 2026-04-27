"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setMenus, setCategories, setLoading } from "@/store/slices/menuSlice";
import { getCategories, getMenus } from "@/lib/api/menuApi";
import CategoryNav from "@/components/customer/CategoryNav";
import MenuCard from "@/components/customer/MenuCard";
import MenuDetail from "@/components/customer/MenuDetail";
import Loading from "@/components/common/Loading";
import { Menu } from "@/types";

export default function CustomerMenuPage() {
  const dispatch = useDispatch();
  const { menus, categories, loading } = useSelector((s: RootState) => s.menu);
  const { storeId } = useSelector((s: RootState) => s.auth);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [detailMenu, setDetailMenu] = useState<Menu | null>(null);

  useEffect(() => {
    if (!storeId) return;
    dispatch(setLoading(true));
    Promise.all([getCategories(storeId), getMenus(storeId)]).then(([catRes, menuRes]) => {
      dispatch(setCategories(catRes.data));
      dispatch(setMenus(menuRes.data));
    });
  }, [storeId, dispatch]);

  const handleCategoryChange = async (catId: number | null) => {
    setSelectedCategory(catId);
    if (!storeId) return;
    dispatch(setLoading(true));
    const res = await getMenus(storeId, catId ?? undefined);
    dispatch(setMenus(res.data));
  };

  if (!storeId) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">테이블 설정이 필요합니다</p>
        <a href="/customer/setup" className="btn-primary inline-block">테이블 설정</a>
      </div>
    );
  }

  if (loading) return <Loading />;

  return (
    <div>
      <CategoryNav categories={categories} selected={selectedCategory} onSelect={handleCategoryChange} />
      <div className="space-y-3">
        {menus.map((menu) => (
          <MenuCard key={menu.id} menu={menu} onDetail={setDetailMenu} />
        ))}
        {menus.length === 0 && <p className="text-center text-gray-400 py-8">메뉴가 없습니다</p>}
      </div>
      {detailMenu && <MenuDetail menu={detailMenu} onClose={() => setDetailMenu(null)} />}
    </div>
  );
}
