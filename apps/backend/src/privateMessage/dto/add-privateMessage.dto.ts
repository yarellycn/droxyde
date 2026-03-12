import { IsString } from "class-validator";

export class AddPrivateMessageDTO {
    @IsString()
    readonly receiverId: string;
    
    @IsString()
    readonly message: string

    @IsString()
    readonly name: string
}