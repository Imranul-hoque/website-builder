import { createTRPCRouter } from "../init";
import { editorRouter } from "./editor";
import { pagesRouter } from "./pages";
import { userRoute } from "./user";
import { websiteRouter } from "./website";
export const appRouter = createTRPCRouter({
  website: websiteRouter,
  page: pagesRouter,
  editor: editorRouter,
  user : userRoute
});
export type AppRouter = typeof appRouter;
