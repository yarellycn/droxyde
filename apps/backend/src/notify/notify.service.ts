import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class NotifyService {

  constructor(private prisma: PrismaService){}

  // Ajoute une notification à la liste de l'utilisateur
  async addNotification(userId: string, notificationId: string, type: string) {
    if(type == 'friend_request') {
      await this.prisma.notified.create({
        data: {
          notificationId: notificationId,
          userId: userId,
          type: type
        }
      })
    }
  }

  // Récupérer toutes les notifications
  async getAllNotifications() {
    return await this.prisma.notified.findMany({
      select: {
        id: true,
        notificationId: true,
        type: true,
      }
    })
  }

  // Récupérer un type de notification d'un user
  async getUserTypeNotifications(id: string, type: string) {
    return await this.prisma.notified.findMany({
      where: { 
        notificationId: id,
        type: type,
      },
      
      select: {
        id: true,
        notificationId: true,
        type: true,
      }
    })
  }

  // Supprimer une notification
  async deleteNotification(id: string) {
    await this.prisma.notified.deleteMany({
      where: { notificationId: id }
    })
  }
}