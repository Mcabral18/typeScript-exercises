# Evolving Any

When you create a new empty array, TypeScript infers it as `any[]`.

```ts
let inventory = [];
// inventory: any[]
```

If you then push a type into it, TypeScript will infer the array as that type.

```ts
inventory.push(42);
// inventory: number[]
```

Where it gets weird is that you're actually still allowed to push other types into the array, it just keeps updating the underlying type:

```ts
inventory.push("robe");
// inventory: (number | string)[]
```

This is so fascinating because if we had explicitly typed the array as `number[]`, we would have gotten an error when trying to push a string into it.

```ts
let inventory: number[] = [];
inventory.push("robe");
// Error: Argument of type 'string' is not assignable to parameter of type 'number'
```

The "evolving any" is a special type inference feature. It's not very useful if you're trying to restrict what can be pushed into an array within the initial scope, but it is useful outside of that scope. Let me show you what I mean. Let's say I make a function like this:

```ts
function getConfig() {
  let config = [];
  // config: any[]
  config.push("api-key");
  // config: string[]
  config.push(8080);
  // config: (string | number)[]
  return config;
}
```

Within `getConfig`, the array feels like `any`... I can just keep adding stuff. However, when I use `getConfig`:

```ts
let config = getConfig();
// config: (string | number)[]
config.push(false);
// Error: Argument of type 'boolean' is not assignable to parameter of type 'string | number'
```

Now I get an error! The evolving any stops evolving when it's passed around.

## Assignment

Support.ai is collecting data about customer interactions as a performance metric.

1. Complete the `collectSupportData` function. It takes an `id` number and `resolved` boolean and returns a static array:
   - Index 0: `"Support session started"` string
   - Index 1: The `id` number
   - Index 2: `resolved` boolean
2. Start with an empty array, and push each value into it before returning it.
3. Hover the inferred return type of the `collectSupportData` function when you're done!