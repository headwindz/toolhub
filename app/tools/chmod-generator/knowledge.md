# Understanding chmod and File Permissions

Learn about Unix/Linux file permission system

## What is chmod?

chmod (change mode) is a Unix/Linux command that changes the file system permissions of files and directories. It controls who can read, write, or execute files, providing essential security for your system.

## Permission Types

- **Read (r):** Permission to read/view the file contents
- **Write (w):** Permission to modify or delete the file
- **Execute (x):** Permission to run the file as a program or script

## User Categories

- **Owner (u):** The user who owns the file
- **Group (g):** Users who belong to the file's group
- **Others (o):** All other users on the system

## Octal Notation

Permissions are often represented using three-digit octal numbers (0-7):

- 4 = Read permission
- 2 = Write permission
- 1 = Execute permission

Add these numbers together to get the permission value for each category.

## Common Permission Examples

`755` rwxr-xr-x (executable files)

`644` rw-r--r-- (regular files)

`600` rw------- (private files)

`700` rwx------ (private directories)

`777` rwxrwxrwx (full access - use with caution!)

## Symbolic Notation

You can also use symbolic notation with chmod:

- `chmod u+x file` - Add execute permission for owner
- `chmod g-w file` - Remove write permission for group
- `chmod o=r file` - Set others to read-only
- `chmod a+r file` - Add read permission for all

## Security Best Practices

- Never use 777 permissions unless absolutely necessary
- Give the minimum permissions required for functionality
- Regularly audit file permissions on important files
- Use 644 for regular files and 755 for executables as defaults
- Protect sensitive files with 600 permissions

## Useful Commands

- `ls -l` - View file permissions
- `chmod -R 755 directory/` - Apply permissions recursively
- `umask` - View/set default permissions for new files
