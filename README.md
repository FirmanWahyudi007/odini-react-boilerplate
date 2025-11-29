# Odini React Boilerplate

A modern, production-ready React TypeScript boilerplate built with Vite, featuring the latest tools and best practices for scalable web applications.

## ✨ Features

- **⚡ Fast Development** - Vite for lightning-fast HMR and builds
- **🎯 Type-Safe** - Full TypeScript support with strict configuration
- **🛣️ Modern Routing** - TanStack Router with type-safe navigation
- **🔄 Data Management** - TanStack React Query for server state
- **🎨 Beautiful UI** - Tailwind CSS with dark mode support
- **📝 Forms** - Formik + Yup for form handling and validation
- **🔔 Notifications** - Sonner for elegant toast notifications
- **📦 HTTP Client** - Axios with pre-configured instance
- **✅ Code Quality** - ESLint + Prettier with pre-commit hooks
- **🔧 Development Tools** - Husky, lint-staged, and comprehensive scripts

## 🚀 Quick Start

### Create New Project

```bash
# Create a new project using bunx degit
bunx degit FirmanWahyudi007/odini-react-boilerplate new-project-name

# Navigate to your new project
cd new-project-name

# Install dependencies
bun install
# or
npm install
```

### Prerequisites

- Node.js 18+
- Bun (recommended) or npm/yarn

### Development

```bash
# Start development server
bun dev
# or
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view your application.

## 📁 Project Structure

```
src/
├── main.tsx                      # Application entry point
├── index.css                     # Global styles
├── app/                          # Application core
│   ├── App.tsx                   # Main app component with providers
│   └── providers/
│       ├── query-provider.tsx    # React Query provider
│       └── router-provider.tsx   # TanStack Router setup
├── shared/                       # Shared utilities and configurations
│   └── lib/
│       ├── axios.ts             # Axios instance configuration
│       └── react-query.ts       # Query client configuration
├── features/                     # Feature modules (create your features here)
└── assets/                       # Static assets
```

## 🛠️ Available Scripts

| Script        | Description                             |
| ------------- | --------------------------------------- |
| `bun dev`     | Start development server with HMR       |
| `bun build`   | Build for production with type checking |
| `bun preview` | Preview production build locally        |
| `bun lint`    | Run ESLint on source files              |
| `bun format`  | Format code with Prettier               |
| `bun check`   | Run both linting and formatting checks  |

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:2000
VITE_APP_NAME=Odini React App
```

### Path Aliases

The project includes configured path aliases:

- `@/` → `src/`
- `@/app` → `src/app/`
- `@/shared` → `src/shared/`
- `@/features` → `src/features/`

## 📚 Usage Guide

### Adding New Routes

1. Create your route components in the `features/` directory
2. Import and add routes to the router configuration in `src/app/providers/router-provider.tsx`:

```typescript
import { createRoute } from "@tanstack/react-router";
import { MyNewPage } from "@/features/my-feature/my-page";

const newRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "my-feature",
  component: MyNewPage,
});

// Add to routeTree
const routeTree = rootRoute.addChildren([
  // ... existing routes
  newRoute,
]);
```

### API Calls with React Query

1. Create API functions using the configured axios instance:

```typescript
// src/features/user/api.ts
import { axiosInstance } from "@/shared/lib/axios";

export const getUsers = async () => {
  const response = await axiosInstance.get("/users");
  return response.data;
};
```

2. Use in components with React Query:

```typescript
// src/features/user/components/user-list.tsx
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api";

export const UserList = () => {
  const { data: users, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {users?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};
```

### Form Handling with Formik

```typescript
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(8, "Too short").required("Required"),
});

const MyForm = () => {
  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      <Form>
        <Field name="email" type="email" />
        <ErrorMessage name="email" />

        <Field name="password" type="password" />
        <ErrorMessage name="password" />

        <button type="submit">Submit</button>
      </Form>
    </Formik>
  );
};
```

### Styling with Tailwind CSS

```typescript
// Using Tailwind classes
const MyComponent = () => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md dark:bg-gray-800">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
        Hello World
      </h2>
    </div>
  );
};
```

## 🧪 Development Workflow

### Pre-commit Hooks

The project includes pre-commit hooks that automatically:

- Run ESLint fixes
- Format code with Prettier
- Ensure code quality before commits

### Code Quality

- **ESLint**: Configured with React and TypeScript rules
- **Prettier**: Consistent code formatting
- **TypeScript**: Strict type checking enabled
- **Husky**: Git hooks for quality control

## 🌍 Dark Mode

The boilerplate includes dark mode support out of the box. Tailwind CSS classes work seamlessly with both light and dark themes.

## 📦 Building for Production

```bash
# Build the application
bun build

# Preview the production build
bun preview
```

The build outputs to the `dist/` directory and is optimized for production deployment.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [Vite Documentation](https://vitejs.dev/)
- [TanStack Router](https://tanstack.com/router/latest)
- [TanStack Query](https://tanstack.com/query/latest)
- [Tailwind CSS](https://tailwindcss.com/)
- [Formik](https://formik.org/)
- [React Documentation](https://react.dev/)
