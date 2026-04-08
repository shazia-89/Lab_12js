# Lab 12.2 - Nested Namespacing and Library Development

## Overview
This task involves creating a complete utility library called MyApp using nested namespacing patterns. The goal is to build a scalable library with modular utilities and a plugin system using JavaScript namespaces.

### 1. Namespace Foundation (`core.js`)
- Description: The base namespace MyApp is created, and several sub-namespaces are added for utilities like utils.array, utils.string, and others.
- Implementation: The namespace() function is used to dynamically create the necessary namespaces and avoid polluting the global namespace.
- Code Example: Refer to the file namespace/core.js.

### 2. Utility Namespaces (`utils.js`)
- Description: Utility functions are defined under different namespaces such as utils.array, utils.string, etc.
- Implementation: Functions like unique, capitalize, slugify, and shuffle are implemented within these namespaces.
- Code Example: Refer to the file namespace/utils.js.

### 3. Plugin System (`plugins.js`)
- Description: A plugin system is implemented to allow the extension of MyApp using external plugins like storage, validation, and router.
- Implementation: Plugins are added dynamically using the MyApp.plugins.register() method.
- Code Example: Refer to the file namespace/plugins.js.

## Key Concepts
- Namespace Injection: This allows extending existing namespaces and organizing the code into smaller, manageable sections.
- Nested Namespacing: By using nested namespaces, the utility functions are better organized for scalability.

## Usage
1. Clone the repository.
2. Implement the namespaces and utility functions in core.js, utils.js, and plugins.js.
3. Use index.html to view and interact with the utility library.

## Setup
1. Make sure you have the necessary dependencies if needed.
2. Open index.html to test the functionality of MyApp and the plugins.

## License
MIT License.
Update documentation