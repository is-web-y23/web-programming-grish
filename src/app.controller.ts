import {
  Body,
  Controller,
  Get,
  Post,
  Redirect,
  Render,
  Res,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiExcludeController,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { LoginUserDto } from './user/dto/login-user.dto';
import { AuthResponse } from './auth/auth.response';
import { AuthService } from './auth/auth.service';
import { CreateUserDto } from './user/dto/create-user.dto';
import { Response } from 'express';
import { AuthenticationInterceptor } from './auth.interceptor';

@UseInterceptors(AuthenticationInterceptor)
@ApiTags('index')
@Controller()
export class AppController {
  constructor(private readonly authSerivce: AuthService) {}
  @ApiOperation({ summary: 'get index page' })
  @ApiOkResponse({ description: 'HTML text' })
  @Get()
  @Render('index')
  root() {
    return { user: 'player' };
  }

  @Get('/login')
  @Render('login')
  getLoginPage() {
    return {};
  }

  @Get('/register')
  @Render('register')
  getRegisterPage() {
    return {};
  }

  @Post('login')
  @Redirect('/')
  async login(
    @Body() dto: LoginUserDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthResponse> {
    console.log(dto);
    return this.authSerivce.login(dto, response);
  }

  @Post('register')
  @Redirect('/login')
  async register(
    @Body() dto: CreateUserDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthResponse> {
    console.log(dto);
    console.log('he he');
    return this.authSerivce.register(dto, response);
  }

  @Get('logout')
  @Redirect('/login')
  async logout(@Res({ passthrough: true }) response: Response) {
    return this.authSerivce.logout(response);
  }
}
