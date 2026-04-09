# Components Guide

This starter uses Base UI primitives with project-specific wrappers in `src/components/ui` and form integrations in `src/components/form/react-hook-form`.

## UI Components

Current primitives in `src/components/ui`:

- `button.tsx`
- `checkbox.tsx`
- `field.tsx`
- `input.tsx`
- `input-otp.tsx`
- `label.tsx`
- `select.tsx`
- `separator.tsx`
- `textarea.tsx`

## Form Components

React Hook Form wrappers in `src/components/form/react-hook-form`:

- `FormBase.tsx`
- `FormInput.tsx`
- `FormTextarea.tsx`
- `FormSelect.tsx`
- `FormCheckbox.tsx`
- `FormOTPInput.tsx`

## Usage Pattern

Typical structure:

1. Define schema (Zod recommended)
2. Create `useForm` instance
3. Wrap with `FormBase`
4. Use field wrappers for each control

## Styling Principles

- Use semantic tokens (`bg-background`, `text-foreground`, `border-border`)
- Keep accessibility first (focus rings, labels, error text)
- Reuse `cn` helper from `src/lib/utils.ts`

## Adding a New UI Component

1. Create file in `src/components/ui`.
2. Match existing naming and export style.
3. Prefer Base UI primitives when available.
4. Add proper keyboard/focus interactions.
5. Use semantic theme tokens.

## Adding a New Form Wrapper

1. Create wrapper in `src/components/form/react-hook-form`.
2. Follow existing prop patterns from `FormInput` and `FormSelect`.
3. Use `Controller` where needed.
4. Show validation errors consistently via field components.

## Validation Checklist

- Keyboard navigable
- Label and aria attributes wired
- Error states visible in light and dark mode
- Type-safe props and values
