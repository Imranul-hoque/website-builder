"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { ClientPageSchema } from "@/@schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import UploadImage from "@/components/upload-image";
import { useTRPC } from "@/trpc/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Page } from "@prisma/client";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Edit,
  LayoutGrid,
  List,
  Loader,
  PlusCircle,
  Search,
  Trash,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export default function PageComponent() {
  const params = useParams();

  const trpc = useTRPC();
  const pageData = useQuery(
    trpc.page.getAll.queryOptions({ websiteId: params.websiteId as string })
  );

  const { mutate, isPending } = useMutation(trpc.page.create.mutationOptions());
  const updateMutation = useMutation(trpc.page.update.mutationOptions());
  const deleteMutation = useMutation(trpc.page.delete.mutationOptions());

  const [open, setOpen] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const form = useForm<z.infer<typeof ClientPageSchema>>({
    resolver: zodResolver(ClientPageSchema),
    defaultValues: {
      name: "",
      image: "",
      description: "",
    },
  });

  const handleSubmit = async (values: z.infer<typeof ClientPageSchema>) => {
    mutate(
      {
        name: values.name,
        description: values.description,
        image: values.image,
        websiteId: params.websiteId as string,
      },
      {
        onSuccess(data) {
          toast.success("Page Created!");
          router.push(
            `/dashboard/website/${params.websiteId}/page/${data.id}/editor`
          );
        },
        onError(err) {
          toast.error(err.message);
        },
      }
    );
  };

  const handleEditSubmit = async (values: z.infer<typeof ClientPageSchema>) => {
    try {
      updateMutation.mutate(
        {
          name: values.name,
          image: values.image,
          description: values.description,
          id: currentId,
          websiteId: params.websiteId as string,
        },
        {
          onSuccess(data) {
            toast.success("Page updated successfully!");
            setEditModal(false);
            window.location.reload();
          },
          onError(error) {
            toast.error(error.message);
          },
        }
      );
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleDeleteSubmit = () => {
    try {
      deleteMutation.mutate(
        {
          id: currentId,
        },
        {
          onSuccess(data) {
            toast.success("Page has been deleted!");
            setDeleteModal(false);
            window.location.reload();
          },
          onError(error) {
            toast.error(error.message);
          },
        }
      );
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleEdit = (page: Page) => {
    setEditModal(true);
    form.reset({
      name: page.name,
      image: page.image,
      description: page.description,
    });
    setCurrentId(page.id);
  };
  const handleDelete = (id: string) => {
    setDeleteModal(true);
    setCurrentId(id);
  };

  // Animation for welcome message
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const filteredPages = pageData.data?.filter(
    (page) =>
      page.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="container mx-auto py-10 px-4 overflow-x-hidden">
      {/* Welcome message */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            className="mb-8 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl p-6 border border-primary/20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl font-semibold mb-2">
              Welcome to your Pages
            </h2>
            <p className="text-muted-foreground">
              This is where you can manage all your pages and create new ones.
              Get started by creating your first page.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pages</h1>
          <p className="text-muted-foreground mt-1">
            Manage your pages and create new ones.
          </p>
        </div>
        {/* Create Modal */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Page
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create a new page</DialogTitle>
              <DialogDescription>
                Fill in the details below to create your new page.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)}>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <FormField
                      name="name"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="'Home page'"
                              {...field}
                              required
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <FormField
                      name="description"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="A brief description of your page"
                              {...field}
                              required
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <FormField
                      name="image"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Image</FormLabel>
                          <FormControl>
                            <UploadImage
                              endPoint="pageImage"
                              value={field.value}
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting || isPending}
                    className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
                  >
                    {form.formState.isSubmitting || isPending ? (
                      <Loader className="animate-spin size-5" />
                    ) : (
                      "Create Page"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
        {/* Edit Modal */}
        <Dialog open={editModal} onOpenChange={setEditModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit page</DialogTitle>
              <DialogDescription>
                Provide data for updating your website page
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleEditSubmit)}>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <FormField
                      name="name"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="'Home page'"
                              {...field}
                              required
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <FormField
                      name="description"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="A brief description of your page"
                              {...field}
                              required
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <FormField
                      name="image"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Image</FormLabel>
                          <FormControl>
                            <UploadImage
                              endPoint="pageImage"
                              value={field.value}
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    disabled={
                      form.formState.isSubmitting || updateMutation.isPending
                    }
                    className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
                  >
                    {form.formState.isSubmitting || updateMutation.isPending ? (
                      <Loader className="animate-spin size-5" />
                    ) : (
                      "update Page"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
        {/* Delete Modal */}
        <Dialog open={deleteModal} onOpenChange={setDeleteModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Are you sure?</DialogTitle>
              <DialogDescription>
                This action can not be undone or recover in fututre.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center justify-end gap-x-4">
              <Button variant={"outline"} onClick={() => setDeleteModal(false)}>
                Cancel
              </Button>
              <Button variant={"destructive"} onClick={handleDeleteSubmit}>
                Confirm
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search websites..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
            className={
              viewMode === "grid" ? "bg-primary text-primary-foreground" : ""
            }
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="sr-only">Grid view</span>
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
            className={
              viewMode === "list" ? "bg-primary text-primary-foreground" : ""
            }
          >
            <List className="h-4 w-4" />
            <span className="sr-only">List view</span>
          </Button>
        </div>
      </div>

      {pageData.data?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="rounded-full bg-muted p-6 mb-6">
            <PlusCircle className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No Pages yet</h2>
          <p className="text-muted-foreground max-w-md mb-6">
            Create your first page by clicking the &quot;Create Page&quot;
            button above.
          </p>
          <Button
            onClick={() => setOpen(true)}
            className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Create page
          </Button>
        </div>
      ) : viewMode === "grid" ? (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {filteredPages?.map((page) => (
              <motion.div
                key={page.id}
                className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border/50 dashboard-card"
                variants={itemVariants}
                layout
                exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="relative h-40 bg-muted overflow-hidden group">
                  <Image
                    src={page.image || "/placeholder.svg"}
                    alt={page.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4 w-full">
                      <Button
                        onClick={() => handleEdit(page)}
                        size="sm"
                        className="flex items-center gap-x-2 w-full bg-white/20 backdrop-blur-sm text-white border-white/10 hover:bg-white/30"
                      >
                        <Edit className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="absolute transition-all duration-300 top-4 right-4 opacity-0 group-hover:opacity-100">
                    <Button
                      onClick={() => handleDelete(page.id)}
                      variant={"destructive"}
                      className="cursor-pointer"
                    >
                      <Trash className="size-5 text-white" />
                    </Button>
                  </div>
                </div>
                <div
                  className="p-6 cursor-pointer"
                  onClick={() =>
                    router.push(
                      `/dashboard/website/${params.websiteId}/page/${page.id}/editor`
                    )
                  }
                >
                  <h3 className="text-xl font-semibold mb-2">{page.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {page.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {filteredPages?.map((page) => (
              <motion.div
                key={page.id}
                className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border/50 dashboard-card"
                variants={itemVariants}
                layout
                exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-48 h-40 sm:h-auto bg-muted">
                    <Image
                      src={page.image || "/placeholder.svg"}
                      alt={page.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-muted-foreground text-sm mb-4 flex-grow">
                      {page.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="text-xs text-muted-foreground">
                        Created: {new Date(page.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href="#">Edit</Link>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => {}}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
