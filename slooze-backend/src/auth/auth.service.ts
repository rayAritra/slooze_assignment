import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { LoginInput, RegisterInput, AuthPayload } from './auth.types';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user && await bcrypt.compare(pass, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(loginInput: LoginInput): Promise<AuthPayload> {
    const user = await this.validateUser(loginInput.email, loginInput.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user: user as any,
    };
  }

  async register(registerInput: RegisterInput): Promise<AuthPayload> {
    const hashedPassword = await bcrypt.hash(registerInput.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: registerInput.email,
        password: hashedPassword,
        name: registerInput.name,
        role: registerInput.role,
        country: registerInput.country,
      },
    });
    
    const payload = { email: user.email, sub: user.id, role: user.role };
    const { password, ...result } = user;
    
    return {
      accessToken: this.jwtService.sign(payload),
      user: result as any,
    };
  }
}
