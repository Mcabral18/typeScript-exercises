# Default Parameters

Default parameters provide fallback values for arguments that callers can omit.

```ts
function newCharacter(name: string, role: string = "warrior"): string {
  return `${name} is a ${role}`;
}

console.log(newCharacter("Gandalf"));
// Gandalf is a warrior

console.log(newCharacter("Gandalf", "wizard"));
// Gandalf is a wizard
```

When you use default parameters, you do not need to mark the parameter as optional by using `?`. When using a default value, the parameter type can be automatically inferred, so don't specify it:

```ts
function countdown(start = 10): void {
  // start is a number
  console.log(`Counting down from ${start}...`);
}
```

...well, unless you need to widen the type.

## Assignment

Support.ai is improving its response time estimation system. The team needs to accurately communicate to users how long their AI requests will take to process.

Complete the `estimateResponseTime` function. It takes 2 parameters with default values:

- `promptLength` (a number) with a default value of `100` tokens.
- `modelType` (a string) with a default value of `text`.

Calculate the estimated response time for that prompt based on the `modelType`:

- `text`: `2 + (0.01 * promptLength)` seconds
- `image`: `5 + (0.02 * promptLength)` seconds
- `code`: `3 + (0.05 * promptLength)` seconds
- anything else: `0` seconds

Return the final calculated time in seconds, rounded to the nearest whole number.

### Tip

The `Math.round` function can be used to round a number to the nearest whole number.

```ts
console.log(Math.round(3.6));
```