import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMenu } from "../../redux/mobile-menu/mobilemenuSlice";

const MobileMenuWrapper = () => {
  const [open, setOpen] = useState(false);
  const { mobilemenu, loading, error } = useSelector(
    (state) => state.mobilemenu
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchMenu());
  }, [dispatch]);

  
  const [openItems, setOpenItems] = useState(() => new Set());

  const toggleItem = (key) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const isItemOpen = (key) => openItems.has(key);

  
  const renderSubItems = (items, path = []) => {
    if (!items || !Array.isArray(items) || items.length === 0) return null;

    return (
      <div className="w-full">
        {items.map((itm, idx) => {
          const currentPath = [...path, idx];
          const key = currentPath.join("-");
          
          let title = "";
          let children = null;

          if (typeof itm === "string") {
            title = itm;
            children = null;
          } else if (typeof itm === "object" && itm !== null) {
            // brand item (fa/en) detection
            if (itm.fa && itm.en && Object.keys(itm).length === 2) {
              title = itm.fa;
              children = null;
            } else {
              title = itm.name || itm.title || "";
              children = itm.subcategories && Array.isArray(itm.subcategories) ? itm.subcategories : null;
            }
          }

          const openState = isItemOpen(key);

          return (
            <div key={key} className="">
              <div
                className={`w-full flex justify-between items-center pr-4 pl-4 py-3 cursor-pointer select-none ${
                  children && children.length > 0 ? "hover:bg-gray-100" : ""
                }`}
                onClick={() => {
                  
                  if (children && children.length > 0) {
                    toggleItem(key);
                  } else {
                    
                  }
                }}
              >
                <span className="text-sm text-right">{title}</span>
                {children && children.length > 0 && (
                  <span className="text-xs text-left ml-2">{openState ? "˅" : "›"}</span>
                )}
              </div>

              {/* children (recursive) */}
              {children && children.length > 0 && (
                <div
                  className={`overflow-hidden transition-all  duration-200 ease-in-out ${
                    openState ? "maxh py-2" : "max-h-0"
                  }`}
                >
                  <span className="mr-7 hover:text-black hover:cursor-pointer text-[11px] font-bold text-gray-500">همه موارد این دسته</span>
                  <div className="pr-4 pl-2">
                    {/* indent بیشتر برای سطوح پایین‌تر */}
                    <div className="border-r border-amber-600">
                      {renderSubItems(children, currentPath)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };
  

  return (
    <div className="md:hidden relative mt-3">
      {/* دکمه باز/بسته کردن */}
      <button
        onClick={() => setOpen(!open)}
        className="focus:outline-none text-gray-600 hover:text-gray-900"
      >
        <svg
          className="h-7 w-7 ml-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* منو */}
      {open && (
        <div
          className="absolute top-full right-0 w-[300px] bg-gray-50 shadow-md z-50 mt-[-45px] h-[910px] overflow-y-auto"
          onMouseLeave={() => setOpen(false)} // وقتی موس از منو خارج شد، منو بسته شود
        >
          <div>
            <div>
                <img className="w-[150px] mt-7 mx-auto" src="../../../public/images/logo.png" alt="logo" />
            </div>

            {}
            <div className="flex flex-wrap gap-7 text-[14px] mt-7 border-t border-b text-gray-500 border-gray-300">
                <div className="p-4 mx-auto flex flex-wrap gap-5">
                <span >خانه</span>
                <span>درباره ما</span>
                <span>تماس با ما</span>
                <span>بلاگ</span>
                </div>
            </div>

            {}
            <div className="px-3 py-3 h-[500px] overflow-y-auto">
              {loading && <div className="text-sm text-gray-500 py-2">در حال بارگذاری...</div>}
              {error && <div className="text-sm text-red-500 py-2">خطا در دریافت منو</div>}

              {}
              {mobilemenu && (mobilemenu.categories || Array.isArray(mobilemenu)) ? (
                <>
                  <nav className="mt-2 h-[100px]">
                    {}
                    {(
                      mobilemenu.categories && Array.isArray(mobilemenu.categories)
                        ? mobilemenu.categories
                        : Array.isArray(mobilemenu)
                        ? mobilemenu
                        : []
                        .filter(cat => (typeof cat === "string" ? cat !== "خانه" : cat.name !== "خانه"))
                    ).map((cat, idx) => {
                      
                      const title = typeof cat === "string" ? cat : cat.name || "";
                      const children = typeof cat === "object" && cat.subcategories ? cat.subcategories : null;
                      const key = `${idx}`;

                      return (
                        <div key={key} className="">
                          
                          <div
                          
                            className={`w-full flex justify-between items-center pr-4 pl-4 py-3 cursor-pointer select-none ${
                              children && children.length > 0 ? "hover:bg-gray-100" : ""
                            }`}
                            onClick={() => {
                              if (children && children.length > 0) {
                                toggleItem(key);
                              } else {
                                // بدون لینک: فقط بسته/باز نشود (طبق خواسته)
                                // برای دسته بدون زیرمنو، کاری انجام نمیدیم (فقط span)
                              }
                            }}
                          >
                            
                            <span className="text-sm text-right">{title}</span>
                            {children && children.length > 0 && (
                              <span className="text-xs text-left ml-2">{isItemOpen(key) ? "˅" : "›"}</span>
                            )}
                            
                          </div>
                            
                          {/* اگر ساب‌کیتگوری وجود داشت، رندر کن (recursive) */}
                          {children && children.length > 0 && (
                            <div
                              className={`overflow-hidden transition-all duration-200 ease-in-out ${
                                isItemOpen(key) ? " py-2" : "max-h-0"
                              }`}
                            >
                              <span className="mr-7 hover:text-black hover:cursor-pointer text-[11px] font-bold text-gray-500">همه موارد این دسته</span>
                              <div className="pr-4 pl-2 border-r border-gray-100">
                                
                                {renderSubItems(children, [idx])}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </nav>

                  {/* یک بخش جدا برای برندها (اگر وجود داشته باشد، ولی طبق خواست تو فقط fa نمایش داده می‌شود) */}
                  {(() => {
                    const cats = mobilemenu.categories && Array.isArray(mobilemenu.categories) ? mobilemenu.categories : [];
                    const brandsCat = cats.find(c => (typeof c === "object" && c.name && c.name.includes("برند")) || (typeof c === "string" && c.includes("برند")));
                    if (!brandsCat) return null;

                    const brands = brandsCat.subcategories && Array.isArray(brandsCat.subcategories) ? brandsCat.subcategories : [];
                    if (!brands || brands.length === 0) return null;

                    return (
                      <div className="mt-4 px-2">
                        <h4 className="text-sm text-gray-600 text-right mb-2">برندها</h4>
                        <div className="flex flex-wrap gap-2">
                          {brands.map((b, i) => {
                            const label = (typeof b === "object" && b.fa) ? b.fa : (typeof b === "string" ? b : (b.name || ""));
                            return (
                              <span key={i} className="text-xs px-2 py-1 rounded bg-gray-100">
                                {label}
                              </span>
                            );
                          })}
                        </div>

                        {}
                        

                      </div>
                    );
                  })()}
                </>
              ) : (
                <div className="text-sm text-gray-500">منویی برای نمایش موجود نیست</div>
              )}
              
            </div>
            <div className="flex justify-center mt-3">
                          <button className="w-[80%] hover:cursor-pointer bg-blue-800 h-[60px] text-white py-2 rounded text-sm">
                            ورود به باشگاه مشتریان
                          </button>
                        </div>
            {/* ----- END: continuation ----- */}
          </div>
          
        </div>
      )}
    </div>
  );
};

export default MobileMenuWrapper;




