import { NavLink, useLocation } from "react-router-dom";
import { Home, Gamepad2, Route, Users, LayoutGrid } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navItems = [
  {
    title: "Home",
    path: "/",
    icon: Home,
  },
  {
    title: "Who Are Ya?",
    path: "/who-are-ya",
    icon: Gamepad2,
  },
  {
    title: "Career Path",
    path: "/career-path",
    icon: Route,
  },
  {
    title: "Missing XI",
    path: "/missing-xi",
    icon: Users,
  },
  {
    title: "Football Wordle",
    path: "/wordle",
    icon: LayoutGrid,
  },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="h-14 flex items-center border-b border-sidebar-border px-4">
        <span className="text-lg font-bold">Football Quiz</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Games</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.path}
                  >
                    <NavLink to={item.path}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
