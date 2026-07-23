import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Workspace from "./Workspace";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Workspace />
    </QueryClientProvider>
  );
}
