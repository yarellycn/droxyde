import { Injectable } from '@nestjs/common';

interface TypingUser {
  userId: string;
  name: string;
}

@Injectable()
export class TypingService {
  private typingUsers = new Map<string, Map<string, TypingUser>>();

  addTyping(roomId: string, userId: string, name: string) {
    if (!this.typingUsers.has(roomId)) {
      this.typingUsers.set(roomId, new Map());
    }

    this.typingUsers.get(roomId)!.set(userId, { userId, name });
  }

  removeTyping(roomId: string, userId: string) {
    const room = this.typingUsers.get(roomId);
    if (!room) return;

    room.delete(userId);

    if (room.size === 0) {
      this.typingUsers.delete(roomId);
    }
  }

  getTyping(roomId: string): TypingUser[] {
    const room = this.typingUsers.get(roomId);
    if (!room) return [];

    return Array.from(room.values());
  }

  clearRoom(roomId: string) {
    this.typingUsers.delete(roomId);
  }
}
