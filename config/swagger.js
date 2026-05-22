const swaggerJsdoc = require("swagger-jsdoc");

const definition = {
  openapi: "3.0.0",
  info: {
    title: "TaskFlow API",
    version: "1.0.0",
    description: "API documentation for TaskFlow"
  },
  servers: [
    {
      url: "http://localhost:3001",
      description: "Local server"
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    },
    schemas: {
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", example: "ilia@taskflow.app" },
          password: { type: "string", example: "password123" }
        }
      },
      TaskGroupInput: {
        type: "object",
        required: ["name"],
        properties: {
          name: { type: "string", example: "Monitoring Queue" },
          description: { type: "string", example: "Requests related to monitoring and health checks" }
        }
      },
      TaskInput: {
        type: "object",
        required: ["title", "status", "priority", "userId", "taskGroupId"],
        properties: {
          title: { type: "string", example: "Verify cache metrics" },
          description: { type: "string", example: "Compare cached and uncached responses" },
          status: { type: "string", example: "Open" },
          priority: { type: "string", example: "High" },
          attachmentUrl: { type: "string", example: "/uploads/attachments/cache-metrics.txt" },
          userId: { type: "integer", example: 1 },
          taskGroupId: { type: "integer", example: 1 }
        }
      }
    }
  },
  paths: {
    "/api/health": {
      get: {
        summary: "Check API availability",
        responses: {
          200: {
            description: "Server health response"
          }
        }
      }
    },
    "/api/status": {
      get: {
        summary: "Get performance status",
        responses: {
          200: {
            description: "Performance and runtime metrics"
          }
        }
      }
    },
    "/api/auth/login": {
      post: {
        summary: "Authenticate user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginRequest"
              }
            }
          }
        },
        responses: {
          200: {
            description: "Login successful"
          },
          400: {
            description: "Validation failed"
          }
        }
      }
    },
    "/api/task-groups": {
      get: {
        summary: "Get task groups",
        responses: {
          200: {
            description: "List of task groups"
          }
        }
      },
      post: {
        summary: "Create task group",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/TaskGroupInput"
              }
            }
          }
        },
        responses: {
          201: {
            description: "Task group created"
          }
        }
      }
    },
    "/api/tasks": {
      get: {
        summary: "Get tasks list",
        responses: {
          200: {
            description: "List of tasks with cache source"
          }
        }
      },
      post: {
        summary: "Create task",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/TaskInput"
              }
            }
          }
        },
        responses: {
          201: {
            description: "Task created"
          },
          400: {
            description: "Validation failed"
          }
        }
      }
    },
    "/api/uploads/attachments": {
      post: {
        summary: "Upload task attachment",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                properties: {
                  file: {
                    type: "string",
                    format: "binary"
                  }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Attachment uploaded"
          }
        }
      }
    }
  }
};

module.exports = swaggerJsdoc({
  definition,
  apis: []
});
