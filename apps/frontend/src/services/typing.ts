import { UserTypingMessageData } from "@repo/types";

interface RoomTypingUsers {
  roomId: string;
  users: UserTypingMessageData[];
}

// Permet que les données restents persistantes dans le navigateur
const typingUsers = new Map<string, UserTypingMessageData[]>();

export function getTypingUsers(roomId: string): UserTypingMessageData[] {
  return typingUsers.get(roomId) || [];
}

export function addTypingUser(roomId: string, userId: string, name: string) {
  // Récupère la liste existante ou crée une nouvelle
  const users = typingUsers.get(roomId) ?? [];

  // Ajoute le user seulement s'il n'existe pas déjà
  if (!users.some((u) => u.userId === userId)) {
    users.push({ userId, name });
  }

  // Met à jour la room dans le store
  typingUsers.set(roomId, users);

  console.log("current typing users", users);
}

export function removeTypingUser(roomId: string, userId: string) {
  const users = typingUsers.get(roomId);
  if (!users) return;

  const updatedUsers = users.filter((u) => u.userId !== userId);

  if (updatedUsers.length === 0) {
    // Suppression de la room si elle est vide
    typingUsers.delete(roomId);
  } else {
    typingUsers.set(roomId, updatedUsers);
  }
}
