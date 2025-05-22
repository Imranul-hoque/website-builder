"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Textarea } from "@/components/ui/textarea";
import {
  PlusCircle,
  Trash2,
  Search,
  LayoutGrid,
  List,
  Sparkles,
  Zap,
  Users,
  Loader,
  Trash,
  Edit,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { websiteSchema } from "@/@schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import UploadImage from "@/components/upload-image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Website } from "@prisma/client";

export default function Dashboard() {

  const trpc = useTRPC();
  const websiteData = useQuery(trpc.website.getAll.queryOptions())
  const editMutation = useMutation(trpc.website.updateWebsite.mutationOptions());
  const deleteMutation = useMutation(trpc.website.deleteWebsite.mutationOptions());
  const { mutate, isPending } = useMutation(trpc.website.create.mutationOptions());
  const [open, setOpen] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
 
  const form = useForm<z.infer<typeof websiteSchema>>({
    resolver: zodResolver(websiteSchema),
    defaultValues: {
      name: "",
      image: "",
      description: "",
      type: ""
    }
  });

  const handleSubmit = async (values: z.infer<typeof websiteSchema>) => {
    mutate({
      name: values.name,
      description: values.description,
      image: values.image,
      type : values.type
    }, {
      onSuccess(data) {
        toast.success("Website Created!");
        router.push(`/dashboard/website/${data.id}/page`)
      },
      onError(err) {
        toast.error(err.message)
      }
    })
  }

  // Animation for welcome message
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);


  const filteredWebsites = websiteData.data?.filter(
    (website) =>
      website.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      website.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      website.type.toLowerCase().includes(searchQuery.toLowerCase())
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

  const handleEdit = (website: Website) => {
    setEditModal(true);
    form.reset({
      name: website.name,
      description: website.description,
      image: website.image,
      type: website.type
    });
    setCurrentId(website.id);
  }

  const handleDelete = (id: string) => {
    setDeleteModal(true);
    setCurrentId(id);
  }

  const handleDeleteSubmit = () => {
    try {
      deleteMutation.mutate({
        id : currentId
      }, {
        onSuccess() {
          toast.success("website has been deleted!");
          window.location.reload();
        },
        onError(error) {
          toast.error(error.message);
        }
      })
    } catch (error : any) {
      toast.error(error.message)
    }
  }

  const handleEditSubmit = (values: z.infer<typeof websiteSchema>) => {
    try {
      editMutation.mutate({
        id: currentId,
        name: values.name,
        image: values.image,
        description: values.description,
        type : values.type
      }, {
        onSuccess(data) {
          toast.success("Website has been updated!")
          window.location.reload();
        },
        onError(error) {
          toast.error(error.message)
        },
      })
    } catch (error : any) {
      toast.error(error.message)
    }
  }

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
              Welcome to your dashboard!
            </h2>
            <p className="text-muted-foreground">
              This is where you can manage all your websites and create new
              ones. Get started by creating your first website.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage your websites and create new ones.
          </p>
        </div>
        {/* Create Dialog */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Website
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create a new website</DialogTitle>
              <DialogDescription>
                Fill in the details below to create your new website.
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
                          <FormLabel>Website Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="My Awesome Website"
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
                              placeholder="A brief description of your website"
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
                      name="type"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type of website</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="'Ecommerce','Portpolio'"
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
                          <FormLabel>Website Image</FormLabel>
                          <FormControl>
                            <UploadImage
                              endPoint="websiteImage"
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
                      "Create Website"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
        {/* Edit Dialog */}
        <Dialog open={editModal} onOpenChange={setEditModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit website</DialogTitle>
              <DialogDescription>
                update your website with proper credentials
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
                          <FormLabel>Website Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="My Awesome Website"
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
                              placeholder="A brief description of your website"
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
                      name="type"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type of website</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="'Ecommerce','Portpolio'"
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
                          <FormLabel>Website Image</FormLabel>
                          <FormControl>
                            <UploadImage
                              endPoint="websiteImage"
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
                    disabled={form.formState.isSubmitting || editMutation.isPending}
                    className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
                  >
                    {form.formState.isSubmitting || editMutation.isPending ? (
                      <Loader className="animate-spin size-5" />
                    ) : (
                      "update Website"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
        {/* Delete Dialog */}
        <Dialog open={deleteModal} onOpenChange={setDeleteModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Are you sure?</DialogTitle>
              <DialogDescription>
                This action can not be undone.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center justify-end gap-x-4">
              <Button variant={"outline"} onClick={() => setDeleteModal(false)}>Cancel</Button>
              <Button variant={"destructive"} onClick={handleDeleteSubmit}>
                {
                  deleteMutation.isPending ? (
                    <Loader className="animate-spin size-4" />
                  ) : (
                      "Confirm"
                  )
                }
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

      {websiteData.data?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="rounded-full bg-muted p-6 mb-6">
            <PlusCircle className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No websites yet</h2>
          <p className="text-muted-foreground max-w-md mb-6">
            Create your first website by clicking the &quot;Create Website&quot;
            button above.
          </p>
          <Button
            onClick={() => setOpen(true)}
            className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Website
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
            {filteredWebsites?.map((website) => (
              <motion.div
                key={website.id}
                className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border/50 dashboard-card"
                variants={itemVariants}
                layout
                exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="relative h-40 bg-muted overflow-hidden group">
                  <Image
                    src={website.image || "/placeholder.svg"}
                    alt={website.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4 w-full">
                      <Button
                        size="sm"
                        className="w-full bg-white/20 backdrop-blur-sm text-white border-white/10 hover:bg-white/30"
                        onClick={() => handleEdit(website)}
                      >
                        <Edit className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="absolute transition-all duration-300 top-4 right-4 opacity-0 group-hover:opacity-100">
                    <Button variant={"destructive"} className="cursor-pointer">
                      <Trash className="size-5 text-white" />
                    </Button>
                  </div>
                </div>
                <div
                  className="p-6"
                  onClick={() =>
                    router.push(`/dashboard/website/${website.id}/page`)
                  }
                >
                  <h3 className="text-xl font-semibold mb-2">{website.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {website.description}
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
            {filteredWebsites?.map((website) => (
              <motion.div
                key={website.id}
                className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border/50 dashboard-card"
                variants={itemVariants}
                layout
                exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-48 h-40 sm:h-auto bg-muted">
                    <Image
                      src={website.image || "/placeholder.svg"}
                      alt={website.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-muted-foreground text-sm mb-4 flex-grow">
                      {website.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="text-xs text-muted-foreground">
                        Created:{" "}
                        {new Date(website.createdAt).toLocaleDateString()}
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
      {/* Quick stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          className="bg-card rounded-2xl p-6 shadow-lg border border-border/50 hover-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3">
              <Zap className="h-5 w-5 text-blue-500" />
            </div>
            <h3 className="font-semibold">Active Websites</h3>
          </div>
          <p className="text-3xl font-bold">{websiteData.data?.length}</p>
        </motion.div>

        <motion.div
          className="bg-card rounded-2xl p-6 shadow-lg border border-border/50 hover-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mr-3">
              <Users className="h-5 w-5 text-purple-500" />
            </div>
            <h3 className="font-semibold">Total Visitors</h3>
          </div>
          <p className="text-3xl font-bold">1,248</p>
          <p className="text-muted-foreground text-sm mt-1">
            +12% from last month
          </p>
        </motion.div>

        <motion.div
          className="bg-card rounded-2xl p-6 shadow-lg border border-border/50 hover-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mr-3">
              <Sparkles className="h-5 w-5 text-green-500" />
            </div>
            <h3 className="font-semibold">Storage Used</h3>
          </div>
          <p className="text-3xl font-bold">24%</p>
          <p className="text-muted-foreground text-sm mt-1">2.4 GB of 10 GB</p>
        </motion.div>
      </div>
    </div>
  );
}
