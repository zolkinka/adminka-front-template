import { IsEmail, IsOptional, IsString, Length } from 'class-validator';

export class UpdateUserFormDto {
  @IsOptional()
  @IsEmail({}, { message: 'Некорректный email' })
  email?: string;

  @IsOptional()
  @IsString({ message: 'Имя должно быть строкой' })
  @Length(2, 100, { message: 'Имя 2-100 символов' })
  name?: string;

  @IsOptional()
  @IsString({ message: 'roleUuid строка' })
  roleUuid?: string;
}
