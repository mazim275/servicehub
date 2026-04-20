import { useNavigate } from "react-router-dom";

export default function Footer() {
    const navigate = useNavigate();

    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8 mt-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* BRAND */}
                <div>
                    <h2 className="text-2xl font-bold text-blue-500 mb-4 cursor-pointer" onClick={() => navigate("/")}>
                        ServiceHUB
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Connecting you with top-rated professionals for all your home service needs.
                        Quality, trust, and convenience guaranteed.
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer transition" onClick={() => navigate("/")}>Home</li>
                        <li className="hover:text-white cursor-pointer transition" onClick={() => navigate("/")}>Services</li>
                        <li className="hover:text-white cursor-pointer transition">About Us</li>
                        <li className="hover:text-white cursor-pointer transition">Contact</li>
                    </ul>
                </div>

                {/* LEGAL */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">Legal</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
                        <li className="hover:text-white cursor-pointer transition">Terms of Service</li>
                        <li className="hover:text-white cursor-pointer transition">Cookie Policy</li>
                    </ul>
                </div>

                {/* CONTACT */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="flex items-center gap-2">
                            <span>📧</span>
                            <span>support@servicehub.com</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <span>📞</span>
                            <span>+1 (555) 123-4567</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <span>📍</span>
                            <span>123 Service Ln, Tech City</span>
                        </li>
                    </ul>
                </div>

            </div>

            <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} ServiceHUB. All rights reserved.
            </div>
        </footer>
    );
}
