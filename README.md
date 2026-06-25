# Typescript

[Typescript Documentation](https://www.typescriptlang.org/docs/)

# Agenda

- TypeScript is not what you think
- How to install TypeScript
- Your first intro to TypeScript docs
- Number, boolean, and type inference
- Number, boolean, and type inference
- Don't use ANY
- Do you really know functions
- A better way to write function
- Bad behavior of objects
- Type Aliases
- READONLY and optional
- Array
- Union Types in TS
- Tuples
- Enums
- interface
- Interface vs Type
- How to setup Typescript for real projects
- Classes
- Private Public
- Getters and Setters
- Protected
- Why Interface is important
- Abstract class
- Generics
- Generics in Array and Arrow functions
- Generic Classes
- Type Narrowing
- The in operator narrowing
- Instanceof and Type Predicates
- Discriminated Union and Exhaustiveness Checking with never

## Types :

- Number
- String
- Boolean
- Null
- Undefined
- Void
- Object
- Array
- Tuples
- ....
- Any
- Never
- unknown

## Situations :

A function accepts 2 numbers
A function returns a string

## Syntax :

let varaibleName: type = value

## The primitives :

- String
- number
- boolean

## Commands in between

```bash
tsc --init
npm init -y
mkdir src dist
tsc src/index.ts
tsc -w
npm i lite-server
```

### In tsconfig.json

```bash
"rootDir": "./src",
"outDir": "./dist",

"module": "ES6",
"target": "ES6",
```

### In package.json

```bash
"scripts": {
"start": "lite-server"
},
```

and so on.
