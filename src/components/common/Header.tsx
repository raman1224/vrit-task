'use client';

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
    { href: '/', label: 'Home'},
    {href: '/task1', label: 'Animation '},
    { href: '/users', label: 'Dashboard' },
];

export default function Header() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const isActive = (path: string) => pathname === path;

    return (
        <header className="bg-gray-100 shadow-sm sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href='/' className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    SkillsJourney
                    </Link>

                    <div className="hidden md:flex gap-8">
                        {navItems.map((item) => (
                            <Link
                            key= {item.href}
                            href={item.href}
                            className={`px-3 py-2 text-sm font-medium transition-colors ${isActive(item.href)
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-700 hover:text-blue-600'
                                }`}
                                >
                                    {item.label}
                                </Link>
                        ))}

                    </div>
<button
   onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
   className="md:hidden p-2 rounded-lg hover:bg-gray-100"
>
    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
</button>

                </div>
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t" >
                        {navItems.map((item) => (
                            <Link 
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`block px-3 py-2 text-sm font-medium ${
                                isActive(item.href)
                                ? 'text-blue-600 bg-blue-50'
                                : 'text-gray-700 hover:text-blue-600'
                                }`}
                                >
                                    {item.label}
                                </Link>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    )
}