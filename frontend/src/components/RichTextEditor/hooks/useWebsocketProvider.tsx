import { HocuspocusProvider } from "@hocuspocus/provider";
import { Provider } from "@lexical/yjs";
import { useMemo } from "react";
import { Doc } from "yjs";

const WEBSOCKET_URL = import.meta.env
  .VITE_HOCUSPOCUS_WEBSOCKET_ORIGIN as string;

function useWebsocketProvider(documentId: string, token: string) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const doc = useMemo(() => new Doc(), [documentId, token]);
  const provider = useMemo(
    () =>
      new HocuspocusProvider({
        url: WEBSOCKET_URL,
        name: documentId,
        document: doc,
        token,
      }) as unknown as Provider,
    [doc, documentId, token],
  );

  return { provider, doc };
}

export default useWebsocketProvider;
