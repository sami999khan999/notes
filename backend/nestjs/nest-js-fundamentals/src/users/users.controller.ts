import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get() // GET /users
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id') // GET /users/:id
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Get(':id') // GET /users/:id
  findOneV2(@Param(ParseIntPipe) params: { id: string }) {
    return `This action returns a todo #${params.id}`;
  }

  @Get(':id/todo/:todoId') // GET /users/:id/todo/:todoId
  findOneTodo(
    @Param(ParseIntPipe) params: { todoId: string; id: string },
    @Query() query: { completed: string; limit: string },
  ) {
    return `This action returns a todo #${params.todoId} by user #${params.id} with completed #${query.completed} and limit #${query.limit}`;
  }

  @Get(':id/todo/:todoId') // GET /users/:id/todo/:todoId
  findOneTodoV2(@Param('id') id: string, @Param('todoId') todoId: string) {
    return `This action returns a todo #${todoId} by user #${id} from v2`;
  }

  @Post('create') // POST /users/create
  create(@Body() body: { name: string; email: string }) {
    return this.usersService.create(body);
  }

  @Patch('update/:id') // PATCH /users/update/:id
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { name: string; email: string },
  ) {
    return this.usersService.update(id, body);
  }

  @Delete('delete/:id') // DELETE /users/delete/:id
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.delete(id);
  }
}
