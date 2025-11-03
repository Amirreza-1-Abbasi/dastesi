import { useEffect } from "react";

const MenuScripts = () => {
  useEffect(() => {
    const toggle = (btnId, menuId) => {
      document.getElementById(btnId)?.addEventListener("click", () => {
        document.getElementById(menuId)?.classList.toggle("hidden");
      });
    };

    toggle("menu-btn", "mobile-menu");
    toggle("mobadel-btn", "mobadel-menu");
    toggle("mobile-btn", "mobile-btn-menu");
    toggle("tajhizat-btn", "menu-tajhizat-z");
    toggle("handsfree-btn", "handsfree-menu");
    toggle("cablsharg-btn", "cablsharg-menu");
    toggle("adaptor-btn", "adaptor-menu");
    toggle("shabake-btn", "shabake-menu");
    toggle("consol-btn", "consol-menu");
    toggle("khanegi-btn", "khanegi-menu");
    toggle("battery-btn", "battery-menu");
    toggle("mohtava-btn", "mohtava-menu");
  }, []);

  return null; // چیزی رندر نمی‌کنیم
};

export default MenuScripts;
