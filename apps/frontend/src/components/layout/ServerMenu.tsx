"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import type { MenuProps } from "antd";
import { ConfigProvider, Dropdown, Space } from "antd";
import { useTranslations } from "next-intl";

interface ServerMenuProps {
  serverName?: string;
  onOpenProfile?: () => void;
  inviteLink?: () => void;
  onDeleteServer?: () => void;
}

const ServerMenu: React.FC<ServerMenuProps> = ({
  serverName,
  onOpenProfile,
  inviteLink,
  onDeleteServer,
}) => {
  const t = useTranslations("serverMenu");

  const items: MenuProps["items"] = [
    {
      label: t("serverSettings"),
      key: "0",
      onClick: onOpenProfile,
    },
    {
      label: t("invitePeople"),
      key: "1",
      onClick: inviteLink,
    },
    {
      type: "divider",
    },
    {
      label: t("deleteServer"),
      key: "2",
      danger: true,
      onClick: onDeleteServer,
    },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 19,
          colorBgElevated: "#2f1c3d",
          colorText: "white",
          colorSplit: "rgba(121,121,121,0.3)",
          controlItemBgHover: "#3e2550",
        },
      }}
    >
      <Dropdown menu={{ items }} trigger={["click"]}>
        <button>
          <Space className="flex items-center justify-center cursor-pointer">
            <span className="text-white text-2xl leading-none">
              {serverName}
            </span>
            <ChevronDown className="text-white" />
          </Space>
        </button>
      </Dropdown>
    </ConfigProvider>
  );
};

export default ServerMenu;
