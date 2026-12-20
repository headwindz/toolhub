# Learn About JSON

Understanding JSON data format

## What is JSON?

JSON (JavaScript Object Notation) is a lightweight data-interchange format that's easy for humans to read and write, and easy for machines to parse and generate. It's based on a subset of JavaScript but is language-independent.

## JSON Data Types

- **Object:** Unordered collection of key-value pairs enclosed in curly braces `{ }`
- **Array:** Ordered list of values enclosed in square brackets `[ ]`
- **String:** Text enclosed in double quotes `"text"`
- **Number:** Integer or floating-point `42` or `3.14`
- **Boolean:** True or false values `true` / `false`
- **Null:** Represents empty value `null`

## Why Format JSON?

- **Readability:** Properly indented JSON is much easier to read and understand
- **Debugging:** Formatted JSON helps identify structure issues quickly
- **Validation:** Formatting tools can detect syntax errors
- **Minification:** Removing whitespace reduces file size for production

## Example JSON Structure

```json
{
  "user": {
    "name": "John Doe",
    "age": 30,
    "email": "john@example.com",
    "hobbies": ["reading", "coding", "hiking"],
    "active": true
  }
}
```
