# Basic Types

TypeScript adds type annotations to JavaScript variables using a `:` followed by the type. The most common primitive types are:

```ts
const bootupMessage: string = "starting server...";
const port: number = 3000;
const isOnline: boolean = true;
const noValue: null = null;
const notDefined: undefined = undefined;
```

If a value doesn't match its type, TypeScript throws a compilation error:

```ts
const bootupMessage: string = 123;
// Error: Type 'number' is not assignable to type 'string'.
```

## Assignment

We have a compilation bug!

Fix the type of the `supportAiLogs` variable so that the TypeScript compiler doesn't throw an error.

```ts
// TODO: cole aqui a linha original com o bug
const supportAiLogs: string = 123;
```