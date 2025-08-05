import { ArrayNotEmpty, IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class UrlGroupDto {
  @IsNotEmpty()
  urls: string[];
}
