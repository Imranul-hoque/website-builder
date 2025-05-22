"use client";

import { memo, useCallback, useState, type ChangeEvent } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInput,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ChevronDown,
  Layout,
  Type,
  Square,
  Grid,
  Columns,
  CreditCard,
  Heading,
  Text,
  BoxIcon as ButtonIcon,
  ImageIcon,
  LinkIcon,
  FormInput,
  MessageSquare,
  CheckSquare,
  ListFilter,
  LayoutTemplate,
  Navigation,
  LayoutGrid,
  FootprintsIcon as FooterIcon,
  MailIcon,
  BarChart,
  Star,
  DollarSign,
  Zap,
  Briefcase,
  HelpCircle,
  PhoneCall,
  Map,
  Video,
} from "lucide-react";
import {
  layoutComponents,
  commonComponents,
  prebuiltComponents,
} from "@/lib/component-library";
import { DragState } from "@/lib/store";
import type { ComponentData } from "@/lib/store";
import type { JSX } from "react/jsx-runtime";
import { Button } from "./ui/button";
import { useParams } from "next/navigation";
import Link from "next/link";

interface ComponentPanelProps {
  onAddComponent: (component: ComponentData) => void;
}

interface ComponentGroupProps {
  title: string;
  icon: JSX.Element;
  components: ComponentData[];
  onAddComponent: (component: ComponentData) => void;
}

const ComponentPanel = memo(function ComponentPanel({
  onAddComponent,
}: ComponentPanelProps): JSX.Element {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredLayoutComponents = layoutComponents.filter((component) =>
    component.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCommonComponents = commonComponents.filter((component) =>
    component.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPrebuiltComponents = prebuiltComponents.filter((component) =>
    component.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const params = useParams();

  return (
    <Sidebar variant="sidebar" className="border-r border-border">
      <SidebarHeader className="border-b border-border">
        <div className="px-4 py-2 space-y-2">

          <Button asChild variant={"ghost"}>
            <Link href={`/dashboard/website/${params.websiteId}/page`}>WebCraft</Link>
          </Button>
          
          <SidebarInput
            placeholder="Search components..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        {/* Layout Components */}
        {filteredLayoutComponents.length > 0 && (
          <ComponentGroup
            title="Layout Components"
            icon={<Layout className="h-4 w-4" />}
            components={filteredLayoutComponents}
            onAddComponent={onAddComponent}
          />
        )}

        {/* Common Components */}
        {filteredCommonComponents.length > 0 && (
          <ComponentGroup
            title="Common Components"
            icon={<Type className="h-4 w-4" />}
            components={filteredCommonComponents}
            onAddComponent={onAddComponent}
          />
        )}

        {/* Prebuilt Components */}
        {filteredPrebuiltComponents.length > 0 && (
          <ComponentGroup
            title="Prebuilt Components"
            icon={<LayoutTemplate className="h-4 w-4" />}
            components={filteredPrebuiltComponents}
            onAddComponent={onAddComponent}
          />
        )}
      </SidebarContent>
    </Sidebar>
  );
});

const ComponentGroup = memo(function ComponentGroup({
  title,
  icon,
  components,
  onAddComponent,
}: ComponentGroupProps): JSX.Element {
  const handleDragStart = useCallback((component: ComponentData) => {
    DragState.isDragging = true;
    DragState.currentComponent = component;
  }, []);

  const handleDragEnd = useCallback(() => {
    DragState.reset();
  }, []);

  return (
    <SidebarGroup>
      <Collapsible defaultOpen className="group/collapsible w-full">
        <SidebarGroupLabel asChild>
          <CollapsibleTrigger className="flex w-full items-center gap-2">
            {icon}
            {title}
            <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu>
              {components.map((component) => (
                <SidebarMenuItem key={component.type}>
                  <div
                    draggable
                    onDragStart={() => handleDragStart(component)}
                    onDragEnd={handleDragEnd}
                  >
                    <SidebarMenuButton className="cursor-grab active:cursor-grabbing">
                      {getComponentIcon(component.type)}
                      <span>{component.label}</span>
                    </SidebarMenuButton>
                  </div>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </Collapsible>
    </SidebarGroup>
  );
});

function getComponentIcon(type: string): JSX.Element {
  const iconMap: Record<string, JSX.Element> = {
    // Layout components
    section: <Layout className="h-4 w-4" />,
    container: <Square className="h-4 w-4" />,
    div: <Square className="h-4 w-4" />,
    stack: <Layout className="h-4 w-4" />,
    grid: <Grid className="h-4 w-4" />,
    column: <Columns className="h-4 w-4" />,
    card: <CreditCard className="h-4 w-4" />,

    // Common components
    heading: <Heading className="h-4 w-4" />,
    paragraph: <Text className="h-4 w-4" />,
    button: <ButtonIcon className="h-4 w-4" />,
    image: <ImageIcon className="h-4 w-4" />,
    video: <Video className="h-4 w-4" />,
    map: <Map className="h-4 w-4" />,
    link: <LinkIcon className="h-4 w-4" />,
    input: <FormInput className="h-4 w-4" />,
    textarea: <MessageSquare className="h-4 w-4" />,
    checkbox: <CheckSquare className="h-4 w-4" />,
    select: <ListFilter className="h-4 w-4" />,

    // Prebuilt components
    navbar: <Navigation className="h-4 w-4" />,
    "hero-section": <LayoutGrid className="h-4 w-4" />,
    "footer-section": <FooterIcon className="h-4 w-4" />,
    "contact-form": <MailIcon className="h-4 w-4" />,
    "chart-section": <BarChart className="h-4 w-4" />,
    "testimonial-section": <Star className="h-4 w-4" />,
    "pricing-table": <DollarSign className="h-4 w-4" />,
    "feature-section": <Zap className="h-4 w-4" />,
    "service-section": <Briefcase className="h-4 w-4" />,
    "faq-section": <HelpCircle className="h-4 w-4" />,
    "cta-section": <PhoneCall className="h-4 w-4" />,
  };

  return iconMap[type] || <Square className="h-4 w-4" />;
}

export { ComponentPanel };
