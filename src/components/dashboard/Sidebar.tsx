"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Utensils, Dumbbell, Droplets,
  Trophy, Users, FileText, Settings, LogOut,
  Sparkles, ChevronLeft, ChevronRight, Crown,
  Stethoscope, Apple, BarChart3, Bell
} from "lucide-react";
import { cn, getInitials, generateAvatarColor } from "@/lib/utils";

interface NavItem {
  href: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
  roles?: string[];
}

const navItems: NavItem[] = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Início" },
  { href: "/dashboard/progresso", icon: BarChart3, label: "Progresso" },
  { href: "/dashboard/dieta", icon: Apple, label: "Minha Dieta" },
  { href: "/dashboard/treinos", icon: Dumbbell, label: "Treinos" },
  { href: "/dashboard/hidratacao", icon: Droplets, label: "Hidratação" },
  { href: "/dashboard/conquistas", icon: Trophy, label: "Conquistas" },
  { href: "/dashboard/comunidade", icon: Users, label: "Comunidade", badge: 3 },
  { href: "/dashboard/exames", icon: FileText, label: "Exames" },
];

const staffNavItems: NavItem[] = [
  { href: "/nutricionista", icon: Apple, label: "Nutricionista", roles: ["nutritionist"] },
  { href: "/medica", icon: Stethoscope, label: "Área Médica", roles: ["doctor"] },
  { href: "/admin", icon: Crown, label: "Admin", roles: ["admin"] },
];

interface SidebarProps {
  userName?: string;
  userRole?: string;
  userPlan?: string;
}

export function Sidebar({ userName = "Ana Clara", userRole = "patient", userPlan = "premium" }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const initials = getInitials(userName);
  const avatarColor = generateAvatarColor(userName);

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative flex flex-col h-full bg-white border-r border-brand-100/50 shadow-sm flex-shrink-0 overflow-hidden"
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-2.5 p-5 border-b border-gray-100", collapsed && "justify-center")}>
        <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="font-display font-bold text-lg text-gray-900 whitespace-nowrap overflow-hidden"
            >
              Projeto <span className="text-gradient">Decole</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative",
                isActive
                  ? "bg-gradient-to-r from-brand-50 to-violet-50 text-brand-600 border border-brand-100/50"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                collapsed && "justify-center"
              )}>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-brand rounded-r-full" />
                )}
                <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-brand-500" : "text-gray-400 group-hover:text-gray-600")} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-medium whitespace-nowrap overflow-hidden flex-1"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!collapsed && item.badge && (
                  <span className="bg-brand-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                    {item.badge}
                  </span>
                )}
              </div>
            </Link>
          );
        })}

        {/* Staff section */}
        {(userRole === "admin" || userRole === "nutritionist" || userRole === "doctor") && (
          <>
            {!collapsed && (
              <div className="pt-3 pb-1 px-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Área Profissional</p>
              </div>
            )}
            {staffNavItems
              .filter((item) => !item.roles || item.roles.includes(userRole) || userRole === "admin")
              .map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <div className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
                      isActive ? "bg-violet-50 text-violet-600" : "text-gray-600 hover:bg-gray-50",
                      collapsed && "justify-center"
                    )}>
                      <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-violet-500" : "text-gray-400")} />
                      {!collapsed && (
                        <span className="text-sm font-medium">{item.label}</span>
                      )}
                    </div>
                  </Link>
                );
              })}
          </>
        )}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-gray-100">
        {/* Settings */}
        <Link href="/dashboard/configuracoes">
          <div className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50 transition-all mb-1",
            collapsed && "justify-center"
          )}>
            <Settings className="w-5 h-5 text-gray-400 flex-shrink-0" />
            {!collapsed && <span className="text-sm font-medium">Configurações</span>}
          </div>
        </Link>

        {/* User card */}
        <div className={cn(
          "flex items-center gap-3 px-3 py-3 rounded-xl bg-gradient-to-r from-brand-50 to-violet-50 border border-brand-100/50 mt-2",
          collapsed && "justify-center"
        )}>
          <div className={cn(
            "w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold flex-shrink-0",
            avatarColor
          )}>
            {initials}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-1 overflow-hidden min-w-0"
              >
                <p className="text-sm font-semibold text-gray-900 truncate">{userName}</p>
                <p className="text-xs text-brand-500 font-medium capitalize">{userPlan}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!collapsed && (
            <button className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all z-10"
      >
        {collapsed ? <ChevronRight className="w-3 h-3 text-gray-500" /> : <ChevronLeft className="w-3 h-3 text-gray-500" />}
      </button>
    </motion.aside>
  );
}
