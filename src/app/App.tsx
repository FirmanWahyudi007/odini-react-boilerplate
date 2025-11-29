import { AppQueryProvider } from "./providers/query-provider";
import { AppRouterProvider } from "./providers/router-provider";

export const App = () => {
  return (
    <AppQueryProvider>
      <AppRouterProvider />
    </AppQueryProvider>
  );
};
