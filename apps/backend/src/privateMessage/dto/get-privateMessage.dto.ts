import { IsString } from "class-validator";

export class GetPrivateMessageDTO {
    @IsString()
    readonly receiverId: string;

    @IsString()
    readonly messageId: string
}