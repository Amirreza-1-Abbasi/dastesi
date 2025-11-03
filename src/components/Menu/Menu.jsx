import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchMenu } from "../../redux/Menu/MenuSlice"
import "./menu.css"
const Menu = () => {
    const {menu , loading , error} = useSelector(state => state.menu)
    const dispatch = useDispatch()
    useEffect (()=>{
        dispatch(fetchMenu())
    } , [])
   return (
  <>
    {menu?.map((item, index) => {
      
      if (item.name === "برندها") {
  return (
    <div key={index} className="dropdown hidden 2xl:block relative group">
      <a
        href="#"
        className="text-gray-600 hover:text-orange-600 text-sm py-3 border-b-2 border-transparent hover:border-orange-600 flex items-center"
      >
        {item.name}
        <svg
          className="w-3 h-3 mr-1"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </a>

      <div className="absolute z-50 left-0 hidden group-hover:flex dropdown-menu bg-white shadow-lg rounded w-[1250px] h-[245px] flex-col">
        
        <div className="flex flex-row justify-between flex-1 px-2">
          
          
          <div className="flex flex-col border-l border-b border-gray-300 w-1/5">
            {item.subcategories.slice(0, 6).map((brand, i) => (
              <a
                key={i}
                href="#"
                className="flex text-[12px] text-gray-600 justify-between p-[8px] hover:text-blue-500 hover:bg-gray-100"
              >
                <span>{brand.fa}</span>
                <span>{brand.en}</span>
              </a>
            ))}
          </div>

          
          <div className="flex flex-col border-l border-b border-gray-300 w-1/5">
            {item.subcategories.slice(6, 12).map((brand, i) => (
              <a
                key={i}
                href="#"
                className="flex text-[12px] text-gray-600 justify-between p-[8px] hover:text-blue-500 hover:bg-gray-100"
              >
                <span>{brand.fa}</span>
                <span>{brand.en}</span>
              </a>
            ))}
          </div>

          
          <div className="flex flex-col border-l border-b border-gray-300 w-1/5">
            {item.subcategories.slice(12, 18).map((brand, i) => (
              <a
                key={i}
                href="#"
                className="flex text-[12px] text-gray-600 justify-between p-[8px] hover:text-blue-500 hover:bg-gray-100"
              >
                <span>{brand.fa}</span>
                <span>{brand.en}</span>
              </a>
            ))}
          </div>

          
          <div className="flex flex-col border-l border-b border-gray-300 w-1/5">
            {item.subcategories.slice(18, 24).map((brand, i) => (
              <a
                key={i}
                href="#"
                className="flex text-[12px] text-gray-600 justify-between p-[8px] hover:text-blue-500 hover:bg-gray-100"
              >
                <span>{brand.fa}</span>
                <span>{brand.en}</span>
              </a>
            ))}
          </div>

          
          <div className="flex flex-col border-b border-gray-300 w-1/5">
            {item.subcategories.slice(24, 30).map((brand, i) => (
              <a
                key={i}
                href="#"
                className="flex text-[12px] text-gray-600 justify-between p-[8px] hover:text-blue-500 hover:bg-gray-100"
              >
                <span>{brand.fa}</span>
                <span>{brand.en}</span>
              </a>
            ))}
          </div>
        </div>

        
        <div className="h-[18%] p-[14px]">
          <a
            className="text-[12px] text-orange-500 flex hover:text-blue-400"
            href="#"
          >
            مشاهده دیگر برند ها
            <svg
              className="w-3 h-3 ml-1 mt-[4px] rotate-90"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}


      // ✅ سایر منوها
      return (
        <div key={index} className="dropdown hidden 2xl:block relative group">
          <a
            href="#"
            className="text-gray-600 hover:text-orange-600 text-sm py-3 border-b-2 border-transparent hover:border-orange-600 flex items-center"
          >
            {item.name}
            <svg
              className="w-3 h-3 mr-1"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </a>

          {item.subcategories?.length > 0 && (
            <div className="dropdown-content bg-white shadow-lg rounded-lg py-3 z-50 absolute hidden group-hover:block">
              {item.subcategories.map((sub, subIndex) => {
                if (typeof sub === "string") {
                  return (
                    <a
                      key={subIndex}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-600"
                    >
                      {sub}
                    </a>
                  );
                }

                if (sub.subcategories?.length > 0) {
                  return (
                    <div key={subIndex} className="relative group/sub">
                      <a
                        href="#"
                        className="flex justify-between items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-600"
                      >
                        {sub.name}
                        <svg
                          className="w-3 h-3 ml-1"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </a>

                      <div className="absolute right-full top-0 bg-white shadow-lg rounded-lg py-2 hidden group-hover/sub:block min-w-[200px]">
                        {sub.subcategories.map((child, childIndex) => (
                          <a
                            key={childIndex}
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-600"
                          >
                            {typeof child === "string" ? child : child.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <a
                    key={subIndex}
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-600"
                  >
                    {sub.name}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      );
    })}
  </>
);



}

export default Menu
