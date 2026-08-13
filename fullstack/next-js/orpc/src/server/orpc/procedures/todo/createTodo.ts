import { createTodoSchema, todoSChema } from "@/server/orpc/schema/todoSchema";
import { os } from "@orpc/server";

export const createTodo = os
  .input(createTodoSchema)
  .output(todoSChema)
  .handler(async ({ context, input }) => {
    const todo = {
      id: "1",
      completed: false,
      ...input,
    };

    return todo;
  });
