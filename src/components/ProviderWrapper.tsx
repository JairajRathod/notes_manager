import { MantineProvider } from "@mantine/core";
import { ReactNode } from "react";
import "@mantine/core/styles.css";

interface ProviderWrapperInterface {
  children: ReactNode;
}

export default function ProviderWrapper({
  children,
}: ProviderWrapperInterface) {
  return (
    <MantineProvider defaultColorScheme="dark">{children}</MantineProvider>
  );
}
