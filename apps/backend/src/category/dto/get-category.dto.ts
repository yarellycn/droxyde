export class GetCategoryResponseDto {
  id: string;
  name: string;
  channels: {
    id: string;
    name: string;
    type: boolean;
  }[];
}
