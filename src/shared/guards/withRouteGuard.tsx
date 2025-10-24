import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

interface RouteGuardOptions {
  storageKey: string;
  validationSchema: z.ZodSchema<any>;
  redirectPath: string;
  clearOnInvalid?: boolean;
}

export function withRouteGuard<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: RouteGuardOptions
) {
  const GuardedComponent: React.FC<P> = (props) => {
    const navigate = useNavigate();
    const [isValid, setIsValid] = useState<boolean | null>(null);

    useEffect(() => {
      const validateData = () => {
        try {
          const storedData = localStorage.getItem(options.storageKey);
          if (!storedData) {
            console.warn(
              `No data found in localStorage with key: ${options.storageKey}`
            );
            navigate(options.redirectPath, { replace: true });
            return;
          }
          const parsedData = JSON.parse(storedData);
          const validationResult =
            options.validationSchema.safeParse(parsedData);

          if (validationResult.success) {
            console.log("Data validation successful:", validationResult.data);
            setIsValid(true);
          } else {
            console.warn(
              "Data validation failed:",
              validationResult.error.issues
            );

            if (options.clearOnInvalid) {
              localStorage.removeItem(options.storageKey);
            }

            navigate(options.redirectPath, { replace: true });
          }
        } catch (error) {
          console.error(
            `Error parsing data from localStorage (key: ${options.storageKey}):`,
            error
          );
          if (options.clearOnInvalid) {
            localStorage.removeItem(options.storageKey);
          }
          navigate(options.redirectPath, { replace: true });
        }
      };

      validateData();
    }, [navigate]);

    if (isValid === null) {
      return null;
    }
    if (isValid) {
      return <WrappedComponent {...props} />;
    }
    return null;
  };

  GuardedComponent.displayName = `withRouteGuard(${
    WrappedComponent.displayName || WrappedComponent.name
  })`;

  return GuardedComponent;
}

export const createStorageUtils = (storageKey: string) => ({
  save: <T extends unknown>(data: T): void => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      console.log(`Data saved to localStorage with key: ${storageKey}`);
    } catch (error) {
      console.error(
        `Error saving data to localStorage (key: ${storageKey}):`,
        error
      );
    }
  },

  get: <T extends unknown>(): T | null => {
    try {
      const storedData = localStorage.getItem(storageKey);
      if (!storedData) return null;
      return JSON.parse(storedData);
    } catch (error) {
      console.error(
        `Error getting data from localStorage (key: ${storageKey}):`,
        error
      );
      return null;
    }
  },

  clear: (): void => {
    try {
      localStorage.removeItem(storageKey);
      console.log(`Data cleared from localStorage with key: ${storageKey}`);
    } catch (error) {
      console.error(
        `Error clearing data from localStorage (key: ${storageKey}):`,
        error
      );
    }
  },

  exists: (): boolean => {
    return localStorage.getItem(storageKey) !== null;
  },
});
