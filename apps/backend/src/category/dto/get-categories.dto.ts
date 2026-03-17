export class GetCategoriesResponseDto {
  id: string;
  name: string;
  channels: {
    id: string;
    name: string;
    type: boolean;
  }[];
}
