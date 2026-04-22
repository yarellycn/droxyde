import { Injectable } from '@nestjs/common';

interface TypingUser {
  flag: string;
  data: {
    userId: string;
    name: string;
  };
}

@Injectable()
export class TypingService {
  private typingUsers = new Map<string, Map<string, TypingUser>>();
  private timeouts = new Map<string, Map<string, NodeJS.Timeout>>();

  startTyping(
    roomId: string,
    userId: string,
    name: string,
    flag: string,
    onExpire?: (payload: TypingUser) => void,
  ) {
    if (!this.typingUsers.has(roomId)) {
      this.typingUsers.set(roomId, new Map());
      this.timeouts.set(roomId, new Map());
    }

    const room = this.typingUsers.get(roomId)!;

    const isNew = !room.has(userId);

    const typingUser: TypingUser = {
      flag,
      data: { userId, name },
    };

    room.set(userId, typingUser);

    const roomTimeouts = this.timeouts.get(roomId)!;

    const existingTimeout = roomTimeouts.get(userId);
    if (existingTimeout) {
      clearTimeout(existingTimeout);
    }

    const timeout = setTimeout(() => {
      this.stopTyping(roomId, userId);

      onExpire?.({
        flag: 'typing_stop',
        data: { userId, name },
      });
    }, 5000);

    roomTimeouts.set(userId, timeout);

    return { isNew };
  }

  stopTyping(roomId: string, userId: string) {
    const room = this.typingUsers.get(roomId);
    const roomTimeouts = this.timeouts.get(roomId);

    if (!room) return [];

    const user = room.get(userId);

    room.delete(userId);

    const timeout = roomTimeouts?.get(userId);
    if (timeout) {
      clearTimeout(timeout);
      roomTimeouts?.delete(userId);
    }

    if (room.size === 0) {
      this.typingUsers.delete(roomId);
      this.timeouts.delete(roomId);
    }
  }
}
