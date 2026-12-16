# Gatey: Learning Logic Gates

**Name:** Sumaiya Zannat  
**Student ID:** c253228  
**Topic:** Logic gates

Gatey helps children learn how computers use simple switches to make decisions. Turn the input switches on or off and see how each logic gate changes its output.

## Meet the gates

- **AND:** The output turns on when both inputs are on.
- **OR:** The output turns on when at least one input is on.
- **NOT:** The output does the opposite of its input.
- **NAND:** The output turns off only when both inputs are on.
- **NOR:** The output turns on only when both inputs are off.
- **XOR:** The output turns on when the inputs are different.
- **XNOR:** The output turns on when the inputs are the same.

## What the website can do

- Browse all seven logic gates.
- Search gates by name or category.
- Open a gate’s page to read its rule and a real-world example.
- Change the inputs in the simulator and watch the output update.
- See a friendly message when a search has no matches or a gate page is invalid.

## React concepts used

- **Components and props:** `ItemCard` displays a gate’s information.
- **Lists and keys:** `.map()` creates a card for each gate, with a key for each item.
- **`useState`:** Stores the search text and the simulator’s input values.
- **`useMemo`:** Recalculates the filtered gate list when the search changes.
- **`useParams`:** Reads the gate ID from the detail page’s URL.
- **`NavLink`:** Highlights the current page in the navigation.
- **Routing:** `Routes` and `Route` connect URLs to pages.
- **CSS:** Styles the pages, gate drawings, and mobile layouts.

## Run the project

```sh
npm install
npm run dev
```

**Hardest part:** Making each gate show the correct output for its inputs.
