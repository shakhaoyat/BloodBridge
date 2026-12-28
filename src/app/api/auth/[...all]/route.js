import { getAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

let cachedHandler;

function getHandler() {
      if (!cachedHandler) {
            cachedHandler = toNextJsHandler(getAuth());
      }
      return cachedHandler;
}

export async function GET(request) {
      return getHandler().GET(request);
}

export async function POST(request) {
      return getHandler().POST(request);
}
