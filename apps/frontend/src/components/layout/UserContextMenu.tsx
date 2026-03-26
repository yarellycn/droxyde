import * as ContextMenu from "@radix-ui/react-context-menu";
import UserInfo from "./UserInfo";
import { Role, UserContextMenuProps } from "@repo/types";
import { useState } from "react";

export default function UserContextMenu({
  user,
  roles,
  roomServer,
  handleToggleRole,
  handleKickUser,
  handleBan,
}: UserContextMenuProps) {
  const [dateBan, setDateBan] = useState<Date | undefined>();

  return (
    <ContextMenu.Root key={user.id}>
      <ContextMenu.Trigger className="bg-gray-700 text-white rounded">
        <li>
          <UserInfo name={user.name} />
        </li>
      </ContextMenu.Trigger>

      <ContextMenu.Content className="bg-gray-800 text-white rounded shadow-lg min-w-50">
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger className="flex justify-between items-center px-4 py-2 hover:bg-gray-700 cursor-pointer">
            <span>Rôles</span> {">"}
          </ContextMenu.SubTrigger>

          <ContextMenu.SubContent className="bg-gray-800 text-white rounded shadow-lg min-w-45">
            {(roles ?? []).map((rl: Role) => (
              <ContextMenu.Item
                key={rl.id}
                onSelect={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  const newChecked = (rl.users ?? []).some(
                    (usr) => usr.id === user.id,
                  );

                  handleToggleRole(!newChecked, rl.id, user.id);
                }}
              >
                {rl.name}
                <input
                  type="checkbox"
                  checked={(rl.users ?? []).some((usr) => usr.id === user.id)}
                  onChange={() => {}}
                />
              </ContextMenu.Item>
            ))}
          </ContextMenu.SubContent>
        </ContextMenu.Sub>
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger className="flex justify-between items-center px-4 py-2 hover:bg-gray-700 cursor-pointer">
            <span>Bannir .{user.name}</span> {">"}
          </ContextMenu.SubTrigger>
          <ContextMenu.SubContent className="bg-gray-800 text-white rounded shadow-lg min-w-45">
            <ContextMenu.Item onSelect={() => handleBan(user.id, roomServer)}>
              Définitivement
            </ContextMenu.Item>
            <ContextMenu.Item
              onSelect={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <input
                type="datetime-local"
                value={dateBan ? dateBan.toISOString().slice(0, 16) : ""}
                onChange={(e) => setDateBan(new Date(e.target.value))}
              />
              <button
                type="button"
                onClick={() => {
                  if (!dateBan) return;

                  handleBan(user.id, roomServer, dateBan);
                }}
              >
                Bannir
              </button>
            </ContextMenu.Item>
            <ContextMenu.Item
              onSelect={() =>
                handleBan(
                  user.id,
                  roomServer,
                  new Date(new Date().setDate(new Date().getDate() + 1)),
                )
              }
            >
              1 Jour
            </ContextMenu.Item>
            <ContextMenu.Item
              onSelect={() =>
                handleBan(
                  user.id,
                  roomServer,
                  new Date(new Date().setMonth(new Date().getMonth() + 1)),
                )
              }
            >
              1 Mois
            </ContextMenu.Item>
            <ContextMenu.Item
              onSelect={() =>
                handleBan(
                  user.id,
                  roomServer,
                  new Date(
                    new Date().setFullYear(new Date().getFullYear() + 1),
                  ),
                )
              }
            >
              1 An
            </ContextMenu.Item>
          </ContextMenu.SubContent>
        </ContextMenu.Sub>

        <ContextMenu.Item onSelect={() => handleKickUser(user.id)}>
          Expulser .{user.name}
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}
