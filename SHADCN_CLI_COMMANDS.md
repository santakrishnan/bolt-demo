# shadcn CLI Commands Reference

Complete guide for managing components with the shadcn CLI.

## Installation Commands

### Add Components

```bash
# Add a single component
pnpm dlx shadcn@latest add button

# Add from your custom registry
pnpm dlx shadcn@latest add @bolt/hero-banner

# Add multiple components
pnpm dlx shadcn@latest add button card input

# Add from multiple registries
pnpm dlx shadcn@latest add @bolt/hero-banner @shadcn/button

# Add with auto-confirm (skip prompts)
pnpm dlx shadcn@latest add button --yes

# Add and overwrite existing files
pnpm dlx shadcn@latest add button --overwrite

# Add all available components
pnpm dlx shadcn@latest add --all

# Add from URL
pnpm dlx shadcn@latest add http://localhost:3001/r/hero-banner.json

# Add from local file
pnpm dlx shadcn@latest add ./local-registry/button.json

# Add to specific path
pnpm dlx shadcn@latest add button --path src/components

# Silent mode (no output)
pnpm dlx shadcn@latest add button --silent
```

## Update Commands

### Check for Updates

```bash
# Check if a component has updates
pnpm dlx shadcn@latest diff button

# Check specific component from registry
pnpm dlx shadcn@latest diff @bolt/hero-banner

# Auto-confirm update
pnpm dlx shadcn@latest diff button --yes
```

**Note:** The `diff` command shows what changed in the registry version vs your local version. To update, run `add` with `--overwrite`:

```bash
# Update a component
pnpm dlx shadcn@latest add button --overwrite --yes

# Update from custom registry
pnpm dlx shadcn@latest add @bolt/hero-banner --overwrite --yes
```

## View Commands

### Inspect Components

```bash
# View a component's details before installing
pnpm dlx shadcn@latest view button

# View from custom registry
pnpm dlx shadcn@latest view @bolt/hero-banner

# View multiple components
pnpm dlx shadcn@latest view button card input

# View from URL
pnpm dlx shadcn@latest view http://localhost:3001/r/hero-banner.json
```

**Output includes:**

- Component name and type
- Description
- Dependencies
- Files that will be created
- File contents

## Search Commands

### Search Registries

```bash
# Search/list all items in a registry
pnpm dlx shadcn@latest search @bolt

# Search with query
pnpm dlx shadcn@latest search @bolt --query "hero"

# List all (alias for search)
pnpm dlx shadcn@latest list @bolt

# Search multiple registries
pnpm dlx shadcn@latest search @bolt @shadcn

# Limit results
pnpm dlx shadcn@latest search @bolt --limit 10

# Pagination
pnpm dlx shadcn@latest search @bolt --limit 10 --offset 20
```

## Initialization Commands

### Initialize Project

```bash
# Initialize shadcn in your project
pnpm dlx shadcn@latest init

# Initialize with specific components
pnpm dlx shadcn@latest init button card

# Auto-confirm all prompts
pnpm dlx shadcn@latest init --yes

# Use src directory structure
pnpm dlx shadcn@latest init --src-dir

# Don't use src directory
pnpm dlx shadcn@latest init --no-src-dir

# Use CSS variables for theming
pnpm dlx shadcn@latest init --css-variables

# Don't use CSS variables
pnpm dlx shadcn@latest init --no-css-variables
```

## Project Information

### Get Project Info

```bash
# Display project configuration
pnpm dlx shadcn@latest info

# Show info for specific directory
pnpm dlx shadcn@latest info --cwd ./my-project
```

**Output includes:**

- Project structure
- Configuration from components.json
- Installed components
- Registry configuration

## Remove Components

**Note:** shadcn CLI doesn't have a built-in `remove` command. To remove components:

```bash
# Manually delete the component files
rm components/ui/button.tsx

# Or use git to see what was added
git log --follow components/ui/button.tsx
git rm components/ui/button.tsx
```

**Alternative:** Create a script in your project:

```json
// package.json
{
  "scripts": {
    "remove-component": "node scripts/remove-component.js"
  }
}
```

```javascript
// scripts/remove-component.js
const fs = require("fs");
const path = require("path");

const componentName = process.argv[2];
if (!componentName) {
  console.error("Usage: pnpm remove-component <component-name>");
  process.exit(1);
}

const filePath = path.join(
  __dirname,
  "../components/ui",
  `${componentName}.tsx`
);
if (fs.existsSync(filePath)) {
  fs.unlinkSync(filePath);
  console.log(`Removed: ${filePath}`);
} else {
  console.error(`Component not found: ${filePath}`);
}
```

Usage:

```bash
pnpm remove-component button
```

## Migration Commands

### Run Migrations

```bash
# List available migrations
pnpm dlx shadcn@latest migrate

# Run a specific migration
pnpm dlx shadcn@latest migrate v2

# Auto-confirm migration
pnpm dlx shadcn@latest migrate v2 --yes
```

## Registry Management

### Manage Registries

```bash
# Registry commands
pnpm dlx shadcn@latest registry

# Build registry (experimental)
pnpm dlx shadcn@latest registry:build

# Build specific registry
pnpm dlx shadcn@latest registry:build ./my-registry
```

## Common Workflows

### Initial Setup

```bash
# 1. Initialize project
pnpm dlx shadcn@latest init

# 2. Add components you need
pnpm dlx shadcn@latest add button card input

# 3. Add from your custom registry
pnpm dlx shadcn@latest add @bolt/hero-banner
```

### Adding New Components

```bash
# 1. View component details first
pnpm dlx shadcn@latest view @bolt/hero-banner

# 2. Add the component
pnpm dlx shadcn@latest add @bolt/hero-banner --yes
```

### Updating Components

```bash
# 1. Check for updates
pnpm dlx shadcn@latest diff button

# 2. Update if needed
pnpm dlx shadcn@latest add button --overwrite --yes

# Update from custom registry
pnpm dlx shadcn@latest diff @bolt/hero-banner
pnpm dlx shadcn@latest add @bolt/hero-banner --overwrite --yes
```

### Exploring Registries

```bash
# 1. Search available components
pnpm dlx shadcn@latest search @bolt

# 2. View specific component
pnpm dlx shadcn@latest view @bolt/hero-banner

# 3. Add if you like it
pnpm dlx shadcn@latest add @bolt/hero-banner
```

## Global Options

These options work with most commands:

```bash
# Specify working directory
--cwd <path>

# Skip confirmation prompts
--yes

# Display help
--help

# Display version
--version
```

## Examples for Bolt Registry

### Add Components from Bolt Registry

```bash
# Add hero banner
pnpm dlx shadcn@latest add @bolt/hero-banner

# Add login form
pnpm dlx shadcn@latest add @bolt/login-form

# Add multiple components
pnpm dlx shadcn@latest add @bolt/hero-banner @bolt/login-form

# Add with overwrite
pnpm dlx shadcn@latest add @bolt/hero-banner --overwrite --yes
```

### Check Bolt Components

```bash
# List all Bolt components
pnpm dlx shadcn@latest search @bolt

# View hero banner details
pnpm dlx shadcn@latest view @bolt/hero-banner

# Check for updates
pnpm dlx shadcn@latest diff @bolt/hero-banner
```

### Update Bolt Components

```bash
# Update hero banner
pnpm dlx shadcn@latest add @bolt/hero-banner --overwrite --yes

# Check diff first, then update
pnpm dlx shadcn@latest diff @bolt/hero-banner
pnpm dlx shadcn@latest add @bolt/hero-banner --overwrite
```

## Tips & Best Practices

1. **Always view before adding:**

   ```bash
   pnpm dlx shadcn@latest view @bolt/hero-banner
   pnpm dlx shadcn@latest add @bolt/hero-banner
   ```

2. **Check for updates regularly:**

   ```bash
   pnpm dlx shadcn@latest diff @bolt/hero-banner
   ```

3. **Use --yes for automation:**

   ```bash
   pnpm dlx shadcn@latest add @bolt/hero-banner --yes
   ```

4. **Combine with git for safety:**

   ```bash
   git status  # Check before adding
   pnpm dlx shadcn@latest add @bolt/hero-banner
   git diff    # Review changes
   git add .   # Commit if good
   ```

5. **Use --overwrite carefully:**
   - Only use when you want to replace local changes
   - Check diff first to see what will change
   - Consider backing up custom modifications

## Troubleshooting

### Component Not Found

```bash
# Verify registry is accessible
curl http://localhost:3001/r/hero-banner.json

# Check components.json configuration
cat components.json | grep registries
```

### Authentication Issues

```bash
# Set environment variables
export REGISTRY_TOKEN=your_token

# Or use .env.local
echo "REGISTRY_TOKEN=your_token" >> .env.local
```

### Invalid Configuration

```bash
# Check project info
pnpm dlx shadcn@latest info

# Verify components.json format
cat components.json | jq '.'
```

## Quick Reference

| Command                 | Description                |
| ----------------------- | -------------------------- |
| `add <component>`       | Install component          |
| `add @bolt/<component>` | Install from Bolt registry |
| `add --overwrite`       | Update/overwrite component |
| `diff <component>`      | Check for updates          |
| `view <component>`      | Preview component          |
| `search @bolt`          | List Bolt components       |
| `list @bolt`            | Alias for search           |
| `init`                  | Initialize project         |
| `info`                  | Show project info          |

## Production URLs

When deploying to production, update `components.json`:

```json
{
  "registries": {
    "@bolt": "https://bolt-design.com/r/{name}.json"
  }
}
```

Then use the same commands:

```bash
pnpm dlx shadcn@latest add @bolt/hero-banner
```
