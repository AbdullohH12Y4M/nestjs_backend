import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator";
import { UserRole } from '@prisma/client';

export class CreateUserDto {
    @IsNotEmpty({ message: 'Name harus diisi' })
    @IsString({ message: 'Name harus berupa string' })
    name: string;

    @IsNotEmpty({ message: 'Email harus diisi' })
    @IsEmail({}, { message: 'Email tidak valid' })
    email: string;

    @IsNotEmpty({ message: 'Password harus diisi' })

    password: string;

    @IsNotEmpty()
    @IsString()
    role: UserRole;
}