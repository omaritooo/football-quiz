import { RouterProvider } from "react-router-dom";
import { router } from "./routes/config";
import { ThemeProvider } from "./components/theme-provider";

const App = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

export default App;
