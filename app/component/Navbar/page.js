"use client";
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { IoIosMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { IoIosArrowDown } from "react-icons/io";
import { CiShoppingCart } from "react-icons/ci";
import { IoSearch } from "react-icons/io5";
import "./Navbar.scss";
import Link from "next/link";
import { clearAuthState } from "@/app/redux/slice/authSlice";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useRouter } from "next/navigation";
import { setSearchData } from "@/app/redux/slice/searchSlice";

const Navbar = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  // console.log(isAuthenticated);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const dispatch = useDispatch();
  const searchDatas = useSelector((state) => state.search.searchData);
  //console.log(searchDatas);
 
  useEffect(() => {
    setSearchTerm(searchDatas);
    // console.log(searchDatas);
    
  }, [searchDatas]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
 
// console.log(searchTerm);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearch = () => {
    dispatch(setSearchData(searchTerm));

    router.push("/pages/Courses"); 
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };


  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  const handleClear = () => {
    setSearchTerm(""); // Clear the local search term
    dispatch(setSearchData("")); // Reset the Redux search state
  };
  
  const openPage = (link) => {
    toggleMenu();
    router.push(link);  
  };
  
  const handleLogout = () => {
    dispatch(clearAuthState());
    setIsUserDropdownOpen(false);
  };

  const [isOpen1, setIsOpen1] = useState(false); // Dropdown 1 state
  const [isOpen2, setIsOpen2] = useState(false); // Dropdown 2 state
  const [isOpen3, setIsOpen3] = useState(false);

  const toggleDropdown1 = () => {
    setIsOpen1(!isOpen1);
    setIsOpen2(false); // Ensure the second dropdown is closed
    setIsOpen3(false);
  };

  const toggleDropdown2 = () => {
    setIsOpen2(!isOpen2);
    setIsOpen1(false); // Ensure the first dropdown is closed
    setIsOpen3(false);
  };

  const toggleDropdown3 = () => {
    setIsOpen3(!isOpen3);
    setIsOpen1(false);
    setIsOpen2(false);
  };
  const closeDropdowns = () => {
    setIsOpen1(false);
    setIsOpen2(false);
    setIsOpen3(false);
  };
  return (
    <div className="navbarMain" onMouseLeave={closeDropdowns}>
      <div className="navbarContainer">
        <nav className="navbar">
          <div className="navIcons">
            <div className="logo">
                <img
                  src="/image/CareerScaling-logo.png"
                  alt="Logo"
                  width={200}
                  height={65}
                  onClick={() => openPage("/")}
                />
            </div>

            <div className="menuToggle" onClick={toggleMenu}>
              {!isMenuOpen ? (
                <IoIosMenu className="icon" />
              ) : (
                <IoClose className="icon" />
              )}
            </div>

            <ul className={`navItems ${isMenuOpen ? "active" : ""}`}>
              <li>
                <p onClick={() => openPage("/")}>Home</p>
              </li>
              <li
                className="hasDropdown"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDropdown1();
                }}
              >
                About <IoIosArrowDown />
                <ul className={`dropdown ${isOpen1 ? "open" : ""}`}>
                  <li>
                    <p onClick={() => openPage("/pages/About")}>About Us</p>
                  </li>
                  <li>
                    <p onClick={() => openPage("/pages/Events")}>Event</p>
                  </li>
                  <li >
                    <p onClick={() => openPage("/pages/Contact")}>Contact</p>
                  </li>
                </ul>
              </li>
              <li
                className="hasDropdown"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDropdown2();
                }}
              >
                Programs <IoIosArrowDown />
                <ul className={`dropdown ${isOpen2 ? "open" : ""}`}>
                  <li>
                    <p onClick={() => openPage("/pages/SubProgram1")}>SubProgram1</p>
                  </li>
                  <li>
                    <p onClick={() => openPage("/pages/SubProgram2")}>SubProgram2</p>
                  </li>
                  <li >
                    <p onClick={() => openPage("/pages/SubProgram3")}>SubProgram3</p>
                  </li>
                </ul>
              </li>
              <li>
              <p onClick={() => openPage("/pages/Courses")}> 
                  Courses
                </p>
              </li>
              <li><p onClick={() => openPage("/pages/Blog")}> 
               Blog</p>
              </li>
              {/* <li>
                <Link href="/pages/Career">Careers</Link>
              </li> */}
            </ul>
          </div>

          <div className="userSection">
            <button className="search-icon" onClick={handleSearchToggle}>
              {isSearchOpen ? (
                <IoIosCloseCircleOutline />
              ) : (
                <IoSearch /> // React Icon
              )}
            </button>

            <div className={`search-box ${isSearchOpen ? "active" : ""}`}>
          <div>
              <IoSearch />
              <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={handleInputChange} 
              onKeyPress={handleKeyPress}
            />
            </div>
            <div>
              {searchTerm && (
                <button className="clear-btn" onClick={handleClear}>
                  Clear
                </button>
              )}
              <button onClick={handleSearch} className="search-btn">Search</button>

            </div>
            </div>

            {isAuthenticated ? (
              <div className="navIconsUpdate">
                <Link href="/pages/Cart">
                  <CiShoppingCart />
                </Link>

                <span
                  className="hasDropdown"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDropdown3();
                  }}
                >
                  <CgProfile />
                  <ul className={`dropdown ${isOpen3 ? "open" : ""}`}>
                    <li onClick={toggleMenu}>
                      <Link href="/component/ProfilePage">Dashboard</Link>
                    </li>
                    <li onClick={handleLogout}>
                      <Link href="/">Logout</Link>
                    </li>
                  </ul>
                </span>
              </div>
            ) : (
              <div className="navIconBefore">
                <Link href="/pages/Cart">
                  <CiShoppingCart />
                </Link>
                <div className="signinDiv">
                  <Link href="/component/SignIn">
                    <CgProfile />
                    <p className="signInText">Sign In</p>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
