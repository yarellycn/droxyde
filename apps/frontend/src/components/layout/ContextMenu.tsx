"use client";

import React, { useState, useEffect, useRef } from "react";

export interface MenuOption {
  condition?: boolean;
  label?: string;
  onClick?: () => void;
}

interface ContextMenuProps {
  children: React.ReactNode;
  options?: MenuOption[];
  className?: string;
}

export default function ContextMenu({
  children,
  options,
  className = "",
}: ContextMenuProps) {
  const [menu, setMenu] = useState({ visible: false, x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const event = new CustomEvent("closeAllContextMenus");
    window.dispatchEvent(event);

    setMenu({ visible: true, x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menu.visible &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setMenu({ ...menu, visible: false });
      }
    };

    const handleCloseAll = () => {
      if (menu.visible) setMenu({ ...menu, visible: false });
    };

    document.addEventListener("click", handleClickOutside);
    window.addEventListener("closeAllContextMenus", handleCloseAll);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("closeAllContextMenus", handleCloseAll);
    };
  }, [menu, menu.visible]);

  return (
    <>
      <div
        ref={containerRef}
        onContextMenu={handleContextMenu}
        className={`h-full ${className}`}
      >
        {children}
      </div>

      {menu.visible && (
        <ul
          className="fixed z-9999 bg-[#2f1c3d] border border-[rgba(121,121,121,0.3)] rounded-lg shadow-lg min-w-37.5 text-white"
          style={{ top: `${menu.y}px`, left: `${menu.x}px` }}
        >
          {(options ?? [])?.filter((item: MenuOption) => (item.condition) || (item.condition == undefined))
          .map((opt, idx) => (
            <li
              key={idx}
              className="px-4 py-2 hover:bg-[#3e2550] cursor-pointer first:rounded-t-lg last:rounded-b-lg text-[rgb(224,224,224)]"
              onClick={() => {
                if(opt.onClick)
                opt.onClick();
                setMenu({ ...menu, visible: false });
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
