import router from "@/server/orpc/rpcRouter";
import { RPCHandler } from "@orpc/server/fetch";

const handler = new RPCHandler(router);

const handleRequest = async (request: Request) => {
  const { response } = await handler.handle(request, {
    prefix: "/orpc",
    context: {},
  });

  return response ?? new Response(null, { status: 404 });
};

export const HEAD = handleRequest;
export const GET = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
