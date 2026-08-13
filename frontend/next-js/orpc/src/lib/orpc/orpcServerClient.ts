// import "server-only";

import { headers } from "next/headers";
import { createRouterClient } from "@orpc/server";
import router from "@/server/orpc/rpcRouter";

const serverClient = createRouterClient(router, {
  context: async () => ({
    headers: await headers(),
  }),
});

export default serverClient;
