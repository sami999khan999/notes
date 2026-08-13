import { RPCLink } from "@orpc/client/fetch";
import { createORPCClient } from "@orpc/client";
import router from "@/server/orpc/rpcRouter";
import { RouterClient } from "@orpc/server";

const link = new RPCLink({
  url: () => {
    if (typeof window === "undefined") {
      throw new Error("RPCLink is not allowed on the server side.");
    }

    return `${window.location.origin}/orpc`;
  },
});

const borwserClient: RouterClient<typeof router> = createORPCClient(link);

export default borwserClient;
