"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import type { MenuProps } from "antd";
import { ConfigProvider, Dropdown, Space } from "antd";

interface ServerMenuProps {
  serverName?: string;
  onOpenProfile: () => void;
}

const ServerMenu: React.FC<ServerMenuProps> = ({
  serverName,
  onOpenProfile,
}) => {
  const items: MenuProps["items"] = [
    {
      label: "Profil du serveur",
      key: "0",
      onClick: onOpenProfile,
    },
    {
      type: "divider",
    },
    {
      label: "Supprimer serveur",
      key: "1",
      danger: true,
    },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 19,
          colorBgElevated: "var(--text-color-dark)",
          colorText: "white",
        },
      }}
    >
      <Dropdown menu={{ items }} trigger={["click"]}>
        <a onClick={(e) => e.preventDefault()}>
          <Space className="flex items-center justify-center cursor-pointer">
            <span className="text-white text-2xl leading-none">
              {serverName}
            </span>
            <ChevronDown className="text-white" />
          </Space>
        </a>
      </Dropdown>
    </ConfigProvider>
  );
};

export default ServerMenu;
