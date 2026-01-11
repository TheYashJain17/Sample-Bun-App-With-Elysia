import app from "./src/app";

// app.get("/", () => "Hello Elysia").listen(3000);

app.listen(3000)

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
