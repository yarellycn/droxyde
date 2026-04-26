import { inter, rajdhani } from "@/app/font";
import { getInitials } from "@/services/initial.service";
import { Role, UserFromServerData } from "@repo/types";
import { ConfigProvider, Dropdown } from "antd";
import { Check, Send } from "lucide-react";
import { reputationService } from "@/services/reputation.service";
import { useTranslations } from "next-intl";

export default function UserItem({
  user,
  roleList,
  onlineUsers,
  handleAddRoleToUser,
  handleRemoveRoleToUser,
  handleBan,
  handlekick,
  banDate,
  setBanDate,
}: any) {
  const t = useTranslations("contextMenu");
  const tGlobal = useTranslations("global");

  return (
    <ConfigProvider
      theme={{
        token: {
          colorBgElevated: "#2f1c3d",
          colorText: "white",
          colorSplit: "rgba(121,121,121,0.3)",
          controlItemBgHover: "#3e2550",
        },
      }}
    >
      <Dropdown
        trigger={["contextMenu"]}
        placement="bottomRight"
        menu={{
          items: [
            {
              key: "roles",
              label: t("contextmenu-role"),
              children: roleList.map((role: Role) => {
                const hasRole = role.users?.some(
                  (u: UserFromServerData) => u.id === user.id,
                );

                return {
                  key: role.id,
                  label: (
                    <button
                      className="flex w-32 items-center justify-between cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!hasRole) {
                          handleAddRoleToUser(role.id, user.id);
                        } else {
                          handleRemoveRoleToUser(role.id, user.id);
                        }
                      }}
                    >
                      {role.name}

                      <div
                        className={`flex items-center justify-center w-4.5 h-4.5 rounded-sm border border-blue-500 ${
                          hasRole
                            ? "bg-blue-500 shadow-[0_0_10px_#3b82f6aa]"
                            : "bg-[#1e1a2e]"
                        }`}
                      >
                        {hasRole && <Check size={14} className="text-white" />}
                      </div>
                    </button>
                  ),
                };
              }),
            },

            { type: "divider" },
            {
              key: "hero",
              label: "✨ Heroxydien",
              onClick: () => reputationService.vote(user.id, 1),
            },
            {
              key: "dark",
              label: "💀 Darkoxydien",
              danger: true,
              onClick: () => reputationService.vote(user.id, -1),
            },
            {
              key: "ban",
              label: `${t("contextmenu-ban")} .${user.name}`,
              children: [
                {
                  key: "date",
                  label: (
                    <form className="flex flex-col">
                      <div className="flex items-center gap-1">
                        <input
                          type="date"
                          value={banDate.toISOString().split("T")[0]}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setBanDate(new Date(e.target.value))}
                          className="border border-blue-500 rounded-md bg-transparent text-white"
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleBan(user.id, banDate);
                          }}
                        >
                          <Send size={14} />
                        </button>
                      </div>
                    </form>
                  ),
                },
                {
                  key: "1d",
                  label: `1 ${t("contextmenu-kick-day")}`,
                  onClick: () =>
                    handleBan(
                      user.id,
                      new Date(new Date().setDate(new Date().getDate() + 1)),
                    ),
                },
                {
                  key: "7d",
                  label: `1 ${t("contextmenu-kick-week")}`,
                  onClick: () =>
                    handleBan(
                      user.id,
                      new Date(new Date().setDate(new Date().getDate() + 7)),
                    ),
                },
                {
                  key: "1m",
                  label: `1 ${t("contextmenu-kick-month")}`,
                  onClick: () =>
                    handleBan(
                      user.id,
                      new Date(new Date().setMonth(new Date().getMonth() + 1)),
                    ),
                },
                {
                  key: "perm",
                  label: t("contextmenu-kick-definitely"),
                  onClick: () => handleBan(user.id),
                },
              ],
            },

            {
              key: "kick",
              label: `${t("contextmenu-kick")} .${user.name}`,
              danger: true,
              onClick: () => handlekick(user.id),
            },
          ],
        }}
      >
        <div className="group flex items-center w-full gap-3 hover:bg-[#242c3f] p-2 rounded-xl">
          <div
            className={`flex ${rajdhani.className} relative items-center justify-center w-8 h-8 text-[#895af6] font-bold text-[.75rem] leading-4 bg-[linear-gradient(to_bottom_right,hsl(258_90%_66%/.4),hsl(185_90%_50%/.2))] border border-[#895af64d] rounded-xl`}
          >
            {getInitials(user.name)}
            <span
              className={`absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 ${onlineUsers.includes(user.id) ? "bg-[#26d971]" : "bg-[#8a94a8]"} border-2 border-[#151823] rounded-[100%]`}
            ></span>
          </div>

          <div>
            <p
              className={`${inter.className} font-semibold text-[.75rem] leading-4 m-0 text-[#f2f5f8]`}
            >
              {user.name}
            </p>
            <p
              className={`${inter.className} h-4 leading-4 ${onlineUsers.includes(user.id) ? "text-[#26d971]" : "text-[#8a94a8]"} text-[10px] m-0 whitespace-nowrap`}
            >
              {onlineUsers.includes(user.id)
                ? tGlobal("user-status-online")
                : tGlobal("user-status-offline")}
            </p>
          </div>
        </div>
      </Dropdown>
    </ConfigProvider>
  );
}
