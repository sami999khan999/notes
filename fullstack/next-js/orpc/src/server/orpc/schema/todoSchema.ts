import z from "zod";

export const createTodoSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
});

export type CreateTodoType = z.infer<typeof createTodoSchema>;

export const todoSChema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  completed: z.boolean(),
});

export type TodoType = z.infer<typeof todoSChema>;
