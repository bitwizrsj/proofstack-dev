import { useEffect, useRef } from "react";
import { useSandpack } from "@codesandbox/sandpack-react";
import { saveFiles } from "../utils/storage";

// Mounted inside a SandpackProvider. Has no visual output — just watches
// `sandpack.files` and debounce-saves editable files to localStorage so
// a solution survives a refresh even though there's no user account.
export default function FileSync({ slug }) {
  const { sandpack } = useSandpack();
  const timer = useRef(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      saveFiles(slug, sandpack.files);
    }, 600);
    return () => clearTimeout(timer.current);
  }, [sandpack.files, slug]);

  return null;
}
