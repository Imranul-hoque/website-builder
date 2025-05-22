import { Component } from "@/lib/store";
import { NextRequest, NextResponse } from "next/server";
import { ComponentType } from "react";

// Function to generate a unique deployment ID
const generateDeploymentId = () => {
  return `deploy_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

// Function to convert components to HTML
const componentsToHTML = (components : Component[], pageBackground : string) => {
  // Basic HTML structure
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website Builder Project</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <style>
    body {
      background-color: ${pageBackground || "#ffffff"};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    }
    /* Additional custom styles would go here */
  </style>
</head>
<body>
  <div class="container mx-auto">
    ${renderComponentsToHTML(components)}
  </div>
</body>
</html>
  `;
  return html;
};

// Helper function to recursively render components to HTML
const renderComponentsToHTML = (components : Component[]) => {
  if (!components || !components.length) return "";

  return components
    .map((component) => {
      let html = "";
      const style = component.props.style
        ? Object.entries(component.props.style)
            .map(
              ([key, value]) =>
                `${key.replace(/([A-Z])/g, "-$1").toLowerCase()}: ${value}`
            )
            .join("; ")
        : "";

      switch (component.type) {
        case "section":
          html = `<section class="${
            component.props.className || ""
          }" style="${style}">
            ${
              component.children
                ? renderComponentsToHTML(component.children)
                : ""
            }
          </section>`;
          break;
        case "container":
          html = `<div class="max-w-screen-lg mx-auto ${
            component.props.className || ""
          }" style="${style}">
            ${
              component.children
                ? renderComponentsToHTML(component.children)
                : ""
            }
          </div>`;
          break;
        case "div":
          html = `<div class="${
            component.props.className || ""
          }" style="${style}">
            ${
              component.children
                ? renderComponentsToHTML(component.children)
                : ""
            }
          </div>`;
          break;
        case "heading":
          html = `<h2 class="${
            component.props.className || ""
          }" style="${style}">${component.props.text || "Heading"}</h2>`;
          break;
        case "paragraph":
          html = `<p class="${
            component.props.className || ""
          }" style="${style}">${
            component.props.text || "This is a paragraph of text."
          }</p>`;
          break;
        case "button":
          html = `<button class="px-4 py-2 bg-blue-500 text-white rounded ${
            component.props.className || ""
          }" style="${style}">${component.props.text || "Button"}</button>`;
          break;
        case "image":
          html = `<img src="${
            component.props.src || "/placeholder.svg"
          }" alt="${component.props.alt || "Image"}" class="${
            component.props.className || ""
          }" style="${style}">`;
          break;
        case "video":
          if (component.props.type === "youtube") {
            html = `<iframe src="${component.props.src}" title="${
              component.props.title || "Video"
            }" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="${
              component.props.className || ""
            }" style="${style}"></iframe>`;
          } else if (component.props.type === "vimeo") {
            html = `<iframe src="${component.props.src}" title="${
              component.props.title || "Video"
            }" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen class="${
              component.props.className || ""
            }" style="${style}"></iframe>`;
          } else {
            html = `<video src="${component.props.src}" ${
              component.props.controls !== false ? "controls" : ""
            } ${component.props.autoplay ? "autoplay" : ""} ${
              component.props.muted ? "muted" : ""
            } ${component.props.loop ? "loop" : ""} class="${
              component.props.className || ""
            }" style="${style}"></video>`;
          }
          break;
        case "map":
          html = `<iframe src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(
            component.props.address || "New York"
          )}&zoom=${component.props.zoom || 14}" width="100%" height="${
            component.props.height || 400
          }" frameborder="0" style="${style}" allowfullscreen></iframe>`;
          break;
        case "link":
          html = `<a href="${component.props.href || "#"}" class="${
            component.props.className || ""
          }" style="${style}">${component.props.text || "Link"}</a>`;
          break;
        // Add more component types as needed
        default:
          // For complex components, we could have a more detailed HTML representation
          html = `<div class="${
            component.props.className || ""
          }" style="${style}">
            ${
              component.children
                ? renderComponentsToHTML(component.children)
                : ""
            }
          </div>`;
      }
      return html;
    })
    .join("\n");
};

// Function to deploy to Vercel
const deployToVercel = async (html : any, projectName : string) => {
  try {
    // In a real implementation, you would use the Vercel API to create a deployment
    // For this example, we'll simulate a successful deployment

    // Create a deployment object
    const deployment = {
      id: generateDeploymentId(),
      name: projectName || "website-builder-project",
      url: `https://${projectName || "website-builder-project"}-${Math.random()
        .toString(36)
        .substring(2, 9)}.vercel.app`,
      createdAt: new Date().toISOString(),
      status: "ready",
    };

    return {
      success: true,
      deployment,
    };
  } catch (error : any) {
    console.error("Deployment error:", error);
    return {
      success: false,
      error: error.message || "Failed to deploy to Vercel",
    };
  }
};

export async function POST(request : NextRequest) {
  try {
    const body = await request.json();
    const { components, pageBackground, projectName } = body;

    if (!components) {
      return NextResponse.json(
        { error: "No components provided" },
        { status: 400 }
      );
    }

    // Convert components to HTML
    const html = componentsToHTML(components, pageBackground);

    // Deploy to Vercel
    const deploymentResult = await deployToVercel(html, projectName);

    if (deploymentResult.success) {
      return NextResponse.json({
        success: true,
        deployment: deploymentResult.deployment,
        message: "Deployment successful",
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: deploymentResult.error,
        },
        { status: 500 }
      );
    }
  } catch (error : any) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
