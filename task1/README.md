# Lab 12.1 - Modular JavaScript and Namespacing Patterns

## Overview
This task involves the implementation of different JavaScript module systems, including AMD, CommonJS, and UMD, with namespace injection. These patterns are essential for building scalable applications and ensuring compatibility across different environments.

### 1. AMD (Asynchronous Module Definition)
- Description: AMD is used for asynchronous loading of modules in the browser. It allows you to define dependencies for your module and ensure that they are loaded before the module itself.
- Implementation: The define() function is used to define the module, and dependencies like jquery and underscore are passed to ensure the module can access them.
- Code Example: Refer to the file modules/amd/MyLib.js.

### 2. CommonJS (Server-side JavaScript Modules)
- Description: CommonJS is a module format used primarily in Node.js environments. It uses synchronous require() and module.exports to load modules.
- Implementation: The module.exports is used to export the module so it can be required and used in other files.
- Code Example: Refer to the file modules/commonjs/MyLib.js.

### 3. UMD (Universal Module Definition)
- Description: UMD is a pattern that allows for universal compatibility across different environments, combining AMD and CommonJS to work both in the browser and Node.js.
- Implementation: It uses an IIFE (Immediately Invoked Function Expression) to detect the environment and load the module appropriately.
- Code Example: Refer to the file modules/umd/MyLib.js.

## Key Concepts
- Namespace Injection: This pattern is used to avoid polluting the global namespace. The namespace() function allows for modular organization of the code.
- Module Revealing Pattern: This pattern combines the module pattern with namespace injection for encapsulating private and public members.

## Usage
1. Clone the repository.
2. Implement the modules in their respective directories.
3. Use index.html to see the demo of each module system in action.

## Setup
1. Make sure you have Node.js installed.
2. Open index.html in your browser to test the AMD, CommonJS, and UMD modules.

## License
MIT License.