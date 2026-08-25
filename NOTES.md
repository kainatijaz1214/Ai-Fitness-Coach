# Accessible Components — Comparison Notes

## Manual Modal vs shadcn Dialog

My manual modal correctly implements a dialog role, aria-modal, Escape-to-close,
focus trapping, and focus restoration.

The shadcn Dialog implementation handles more complex focus-management cases
through its underlying Radix primitives. It also provides more robust handling
for mounting the dialog through a portal and managing the dialog lifecycle.

## Manual Tabs vs shadcn Tabs

My manual tabs implement the basic ARIA tab pattern with tablist, tab, and
tabpanel roles. I also implemented Arrow Left, Arrow Right, Home, and End
keyboard navigation.

The shadcn Tabs implementation provides a more reusable and thoroughly tested
primitive with state management and accessibility behavior already handled.
It also reduces the amount of custom keyboard and focus-management code that
needs to be maintained.

## Manual Disclosure

My disclosure uses a native button with aria-expanded and aria-controls.
This gives it good keyboard behavior because buttons are keyboard accessible
by default.

The main limitation of my implementation is that it is intentionally simple.
A production-ready component may need more reusable state handling, styling,
animation, and additional edge-case testing.

## What I learned

The biggest lesson is that accessibility is not only about adding ARIA
attributes. Keyboard behavior, focus management, state communication, and
interaction details all need to work together.

Building the components manually first made it easier to understand what a
component library is doing for me rather than blindly trusting generated code.