"use client";

import { Dispatch, SetStateAction } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { serverService } from "@/services/callback/server.service";
import { useServer } from "@/hooks/useServerSocket";
import { Trash2 } from "lucide-react";

type Item = { id: string; priority: string; label: string };

function SortableItem({
  item,
  handleDeleteRole,
}: {
  item: Item;
  handleDeleteRole: (roleId: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.priority });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    cursor: isDragging ? "grabbing" : "grab",
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="flex gap-3 items-center py-2.5 px-3 bg-[#262b40] border border-[#353a50] rounded-lg"
    >
      <div {...listeners} className="cursor-grab text-[#8a94a8]">
        ⠿
      </div>

      <span className="flex-1 text-[#f2f5f8]">{item.label}</span>

      <button
        className="cursor-pointer"
        onClick={() => handleDeleteRole(item.id)}
      >
        <Trash2 size={16} color="#8a94a8" />
      </button>
    </li>
  );
}

export default function DragList({
  items,
  setItems,
  handleDeleteRole,
}: {
  items: { id: string; priority: string; label: string }[];
  setItems: Dispatch<
    SetStateAction<{ id: string; priority: string; label: string }[]>
  >;
  handleDeleteRole: (roleId: string) => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const { setUserList, serverInfo } = useServer();

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    let updated: Item[] = [];

    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((i) => i.priority === active.id);
        const newIndex = prev.findIndex((i) => i.priority === over.id);

        const reordered = arrayMove(prev, oldIndex, newIndex);

        updated = reordered.map((item, index) => ({
          ...item,
          priority: String(index),
        }));

        return updated;
      });

      await Promise.all(
        updated.map((item) =>
          serverService.updateRoleData(item.id, {
            priority: Number(item.priority),
          }),
        ),
      );

      const fresh = await serverService.getUsersFromServer(
        serverInfo?.id ?? "",
      );

      setUserList(fresh);
    }
  };

  return (
    <div className="max-h-75 overflow-y-auto">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map((i) => i.priority)}
          strategy={verticalListSortingStrategy}
        >
          <ul className="flex flex-col gap-2 w-full max-w-md">
            {items.map((item) => (
              <SortableItem
                key={item.priority}
                item={item}
                handleDeleteRole={() => handleDeleteRole(item.id)}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}
