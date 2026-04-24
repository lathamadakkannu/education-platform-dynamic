 "use client"

import React, { useEffect, useState } from "react";
import "./Footer.scss";

import Link from "next/link";

import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { setActiveSection } from "@/app/redux/slice/searchSlice";

const Footer = () => {
    const router = useRouter();

    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    console.log("Redux auth state:", isAuthenticated);

    const dispatch = useDispatch();
   
    const navigateToSection = (section) => {
        if (!isAuthenticated) {
            router.push("/component/SignIn");
            return;
        }
    
        dispatch(setActiveSection("")); 
    
        setTimeout(() => {
            dispatch(setActiveSection(section));
            router.replace(`/component/ProfilePage?section=${section}`);
        }, 50);

        // Remove query params after navigation 
        setTimeout(() => {
            router.replace("/component/ProfilePage", undefined, { shallow: true });
        }, 300);
    };
    

      const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/categories/getAll`);
                if (!response.ok) throw new Error("Failed to fetch categories");
                
                const data = await response.json();
                setCategories(data); 
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    return (
        <div className="footerContainer">
            <div className="contactDetails">
                <div className="footerLogo">    
                    <img src="/image/Component 1.png" alt="Logo" width={200} height={65} />
                   
                </div>
                <p>Call Us</p>
                <h4>+91 12345 67890</h4>
                <p>123 AnnaSalai street, North Side of Ganapathy Temple, Tamil nadu.</p>
                <p>educationplateform@gmail.com</p>

                <div className="footerIcons">
                    <FaFacebook />
                    <FaInstagram />
                    <FaTwitter />
                    <FaLinkedinIn />
                </div>
            </div>

            <div className="aboutDetail">
                <h3>ABOUT</h3>
                <Link href="/"><p>Home</p></Link>
                <Link href="/pages/About"><p>About Us</p></Link>
                <Link href="/pages/Courses"><p>Courses</p></Link>
                <Link href="/pages/Blog"><p>Blog</p></Link>
                <Link href="/pages/Career"><p>Careers</p></Link>
            </div>

            {/* <div className="categoriesDetail">
                <h3>CATEGORIES</h3>
                <Link href="/"><p>Development</p></Link>
                <Link href="/pages/Business"><p>Business</p></Link>
                <Link href="/"><p>Finance & Accounting</p></Link>
                <Link href="/"><p>IT & Software</p></Link>
                <Link href="/"><p>Office Productivity</p></Link>
                <Link href="/"><p>Marketing</p></Link>
            </div> */}

            <div className="categoriesDetail">
                <h3>CATEGORIES</h3>
                <Link href="/pages/Business"><p>Business</p></Link>
                {categories.map((category) => (
                        <p key={category.id}>{category.name}</p>
                ))}
            </div>


            <div className="supportDetail">
                <h3>SUPPORT</h3>
                <button onClick={() => navigateToSection("dashboard")}>Dashboard</button>
                <button  onClick={() => navigateToSection("my-courses")}>My Courses</button>
                <Link href="/pages/FAQ"><p>FAQs</p></Link>
                <Link href="/pages/Contact"><p>Contact Us</p></Link>
            </div>
        </div>        
    )
}

export default Footer;
