import * as ContextMenu from "@radix-ui/react-context-menu";
import UserInfo from "./UserInfo";
import { Role, UserContextMenuProps } from "@repo/types";

export default function UserContextMenu({
  user,
  roles,
  handleToggleRole,
  handleKickUser,
}: UserContextMenuProps) {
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

        <ContextMenu.Item onSelect={() => handleKickUser(user.id)}>
          Expulser {user.name}
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}
