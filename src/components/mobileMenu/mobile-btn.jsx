import { useState } from "react";
import { Provider } from "react-redux";
import store from "../../redux/store";
import MobileMenu from "./mobileMenu";

const MobileMenuWrapper = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="md:hidden px-4  pb-4">
      {/* دکمه باز/بسته کردن */}
      <button
        onClick={() => setOpenMenu(!openMenu)}
        className="focus:outline-none text-gray-600 hover:text-gray-900"
      >
        <svg className="h-7 w-7 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* منو */}
      {openMenu && (
        <div className="w-[300px] bg-gray-50 mt-2 shadow-md">
          <Provider store={store}>
            <MobileMenu />
          </Provider>
        </div>
      )}
    </div>
  );
};

export default MobileMenuWrapper;