#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { PLATFORM, getCreationLink, listModels } from "./catalog.js";

const server = new McpServer({
  name: "lingbot-mcp",
  version: "1.0.0",
});

server.registerTool(
  "get_lingbot_info",
  {
    description: "Get public information and links for the Lingbot platform.",
    inputSchema: {},
  },
  async () => ({
    content: [{ type: "text", text: JSON.stringify(PLATFORM, null, 2) }],
  }),
);

server.registerTool(
  "list_lingbot_models",
  {
    description: "List current or planned models shown by Lingbot.",
    inputSchema: {
      status: z
        .enum(["all", "available", "coming_soon"])
        .default("all")
        .describe("Filter models by availability."),
    },
  },
  async ({ status }) => ({
    content: [
      { type: "text", text: JSON.stringify(listModels(status), null, 2) },
    ],
  }),
);

server.registerTool(
  "get_lingbot_creation_link",
  {
    description: "Get the Lingbot creation URL for an image or video workflow.",
    inputSchema: {
      mode: z.enum(["image", "video"]).default("image"),
    },
  },
  async ({ mode }) => ({
    content: [{ type: "text", text: getCreationLink(mode) }],
  }),
);

const transport = new StdioServerTransport();
await server.connect(transport);
