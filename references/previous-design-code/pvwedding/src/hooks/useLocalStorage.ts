import { useCallback, useState } from "react";
import { readLocal, writeLocal } from "@/lib/utils";

export function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => readLocal<T>(key, initial));

  const update = useCallback(
    (next: T) => {
      setValue(next);
      writeLocal(key, next);
    },
    [key]
  );

  return [value, update];
}
