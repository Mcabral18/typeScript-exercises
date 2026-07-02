# Literal Types

Many other statically typed languages (including Go) don't have nearly as extensive and powerful type systems as TypeScript. It should be obvious because it's in the name, but TypeScript truly has a massive type system.

Literal types are incredibly powerful for narrowing the possible values of a variable.

- A string can have an infinite number of values.
- A number can have an infinite number of values.

So what if we want to declare a "direction" variable?

```ts
function move(direction: string) {
  // Implementation...
}
```

This kinda sucks... `direction` can be *any* string! To be fair, in many languages enums are used to solve this problem. And while TypeScript does have enums, which we'll cover later, literal types are a more lightweight solution. A literal value can be used as a type:

```ts
function move(direction: "north") {
  // Implementation...
}
```

Now `direction` can *only* be `"north"`!

## Quiz

Which of the following represents a good use case for literal types?

1. A function that takes two strings and returns their concatenation.
2. A function that takes two numbers and returns their sum.
3. A function that takes one of 3 specific string values as an argument. -> `True`
4. A function that checks if Allan's job has been replaced by AI.