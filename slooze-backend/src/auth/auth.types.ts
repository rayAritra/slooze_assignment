import { Field, ObjectType, InputType } from '@nestjs/graphql';
import { IsEmail, IsString, IsNotEmpty, IsEnum, MinLength } from 'class-validator';
import { User } from '../users/users.types';
import { Country, Role } from '../common/enums';

@ObjectType()
export class AuthPayload {
  @Field()
  accessToken: string;

  @Field(() => User)
  user: User;
}

@InputType()
export class LoginInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  password: string;
}

@InputType()
export class RegisterInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  @MinLength(6)
  password: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field(() => Role)
  @IsEnum(Role)
  role: Role;

  @Field(() => Country)
  @IsEnum(Country)
  country: Country;
}
