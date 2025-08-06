# Next.js Data Fetching & Updating Showcase

A comprehensive demonstration of data fetching and updating patterns in Next.js App Router, built for presentations and learning.

## 🚀 Features

This showcase demonstrates the following Next.js patterns:

### Data Fetching Patterns

- **Sequential Fetching** - Data requests that depend on each other
- **Parallel Fetching** - Multiple simultaneous requests for better performance
- **Data Preloading** - Starting requests early to improve perceived performance
- **Streaming with Suspense** - Progressive content loading

### Data Updating Patterns

- **Basic Forms** - Server Actions with validation and error handling
- **Optimistic Updates** - Instant UI feedback while server processes requests
- **Mutations & Revalidation** - Updating data and refreshing cached content
- **Complex Workflows** - Multi-step forms with state management

### Loading States

- **Route Loading** - Page-level loading states with loading.js
- **Suspense Boundaries** - Component-level loading with React Suspense
- **Loading Patterns** - Various loading UI patterns and best practices

## 🛠 Tech Stack

- **Next.js 15** with App Router
- **React 18** with Server Components
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Zod** for form validation
- **Lucide React** for icons

## 📁 Project Structure

```
nextjs-data-showcase/
├── app/
│   ├── fetching/           # Data fetching examples
│   │   ├── sequential/     # Sequential data fetching
│   │   ├── parallel/       # Parallel data fetching
│   │   ├── preloading/     # Data preloading
│   │   └── streaming/      # Streaming with Suspense
│   ├── updating/           # Data updating examples
│   │   ├── forms/          # Basic forms with Server Actions
│   │   ├── optimistic/     # Optimistic updates
│   │   ├── mutations/      # Mutations and revalidation
│   │   └── workflows/      # Complex multi-step workflows
│   └── loading/            # Loading states examples
│       ├── route-loading/  # Route-level loading
│       └── suspense/       # Suspense boundaries
├── components/             # Shared components
├── lib/
│   ├── actions.ts         # Server Actions
│   └── data.ts           # Mock data and API functions
└── README.md
```

## 🏃‍♂️ Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd nextjs-data-showcase
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Key Learning Points

### Data Fetching

- **Server Components** can fetch data directly without client-side requests
- **Promise.all()** enables parallel data fetching for better performance
- **Preloading** improves perceived performance by starting requests early
- **Streaming** allows progressive content loading with Suspense boundaries

### Data Updating

- **Server Actions** eliminate the need for API routes in many cases
- **Progressive Enhancement** ensures forms work without JavaScript
- **Optimistic Updates** provide instant feedback for better UX
- **Cache Revalidation** keeps data fresh after mutations

### Loading States

- **loading.js** files provide automatic route-level loading states
- **Suspense boundaries** enable component-level loading control
- **Skeleton screens** are better than spinners for content preview
- **Nested loading** allows different parts of the page to load independently

## 📖 Documentation References

This showcase is based on the official Next.js documentation:

- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Updating Data](https://nextjs.org/docs/app/getting-started/updating-data)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Forms Guide](https://nextjs.org/docs/app/guides/forms)

## 🎨 Presentation Tips

When using this for presentations:

1. **Start with the home page** to explain the overall structure
2. **Demonstrate sequential vs parallel** fetching to show performance impact
3. **Show network tab** while navigating to see actual request patterns
4. **Use browser refresh** on route-loading example to see loading states
5. **Interact with forms** to demonstrate Server Actions in real-time
6. **Try optimistic updates** to show instant UI feedback

## 🔧 Customization

To adapt this showcase for your needs:

1. **Update mock data** in `lib/data.ts`
2. **Modify styling** in Tailwind classes throughout components
3. **Add new examples** by creating new route folders
4. **Customize loading states** by editing skeleton components
5. **Extend Server Actions** in `lib/actions.ts`

## 🚀 Deployment

This project can be deployed to any platform that supports Next.js:

```bash
npm run build
npm start
```

Or deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/nextjs-data-showcase)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ for the Next.js community
