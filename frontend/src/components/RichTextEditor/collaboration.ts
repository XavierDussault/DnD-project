import { HocuspocusProvider } from "@hocuspocus/provider";
import { Provider } from "@lexical/yjs";
import { Doc } from "yjs";

const WEBSOCKET_URL = import.meta.env
  .VITE_HOCUSPOCUS_WEBSOCKET_ORIGIN as string;

export function createWebsocketProvider(
  id: string,
  yjsDocMap: Map<string, Doc>,
  token: string,
): Provider {
  const doc = new Doc();
  yjsDocMap.set(id, doc);

  return new HocuspocusProvider({
    url: WEBSOCKET_URL,
    name: id,
    document: doc,
    token,
  }) as unknown as Provider;
}
