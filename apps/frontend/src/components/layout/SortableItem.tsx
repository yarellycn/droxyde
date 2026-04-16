"use client";

import { useEffect, useState } from "react";
import { DndContext, closestCenter, DragEndEvent } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { RolePriority } from "@repo/types";
import { api } from "../../../api/axios";
import { socketSendUser } from "@/lib/socket";
import { useServer } from "@/hooks/useServerSocket";

// Item draggable
const SortableItem = ({ id, name }: RolePriority) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: "12px",
    marginBottom: "8px",
    background: "#eee",
    borderRadius: "8px",
    cursor: "grab",
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {name}
    </div>
  );
};

export default function RoleSorter({
  serverId,
  roles,
  title,
  className,
}: {
  serverId: string;
  roles: RolePriority[];
  title: string;
  className: string;
}) {
  const [items, setItems] = useState<RolePriority[]>([]);
  const { setRolePriority } = useServer();

  // Toujours trier par priorité
  useEffect(() => {
    const sorted = [...roles].sort(
      (a, b) => Number(a.priority) - Number(b.priority),
    );

    const addItems = () => {
      setItems(sorted);
    };
    addItems();
  }, [roles]);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over.id);

      const newItems = arrayMove(items, oldIndex, newIndex);

      // Recalcul des priorités après drag
      const updated = newItems.map((item, index) => ({
        ...item,
        priority: (index + 1).toString(),
      }));

      setItems(updated);

      await api.patch("/roles", {
        roles: updated.map((r) => ({
          id: r.id,
          priority: r.priority,
        })),
      });

      setRolePriority(updated);
      socketSendUser(serverId, "role_priority_update");
    }
  };

  return (
    <div className={className}>
      <h2>{title}</h2>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((role) => (
              <li key={role.id}>
                <SortableItem
                  id={role.id}
                  name={role.name}
                  priority={role.priority}
                />
              </li>
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}
