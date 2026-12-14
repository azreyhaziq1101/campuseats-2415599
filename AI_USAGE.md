# AI usage log

## Week 1
- Tool(s): None
- What I asked for: N/A
- What I kept, changed or rejected, and why: N/A
- One thing the AI got wrong and how I fixed it: N/A

## Week 2
- Tool(s): None
- What I asked for: N/A
- What I kept, changed or rejected, and why: N/A
- One thing the AI got wrong and how I fixed it: N/A

## Week 3
- Tool(s): Claude (claude.ai)
- What I asked for: Help completing the cart, CartPage,
  CheckoutForm and handlePlaceOrder TODOs (B3 to B5). 
- What I kept, changed or rejected, and why: I kept the fetch structure with
  reloadKey and AbortController because the lab requires them. I kept the
  lifted cart functions (handleAddToCart, handleChangeQty, handleRemove) and
  the reduce for the total, so it is derived and never stored. 
- One thing the AI got wrong and how I fixed it: It first guessed the cart bug
  was in App.jsx or Header.jsx. The real cause was in MenuList.jsx, where onAdd
  was received but never passed to MenuItemCard, so clicking called undefined.
  I found it after pasting MenuList and MenuItemCard, and fixed it with
  onAdd={onAdd}.

  ## Week 4
- Tool(s): Claude (claude.ai)
- What I asked for: A review of my file structure, CartProvider, App.jsx and the
  full project zip, checking it against the Week 4 spec.

- What I kept, changed or rejected, and why: I kept the structure and the
  cart context as reviewed. I removed the setState calls from the effect in
  useVendors and moved them into reload, to fix a lint error. I removed a
  leftover console.log from VendorPage.This is to see the function recently view item work or not
- One thing the AI got wrong and how I fixed it: After my useVendors edit,
  HomePage crashed with "Cannot destructure property 'vendors' of
  useVendors(...) as it is undefined". The hook was no longer returning its
  object. I fixed it by restoring
  return { vendors, loading, error, reload }.

  ## Week 5: Firebase Auth, AuthContext and protected routes

Tool:Claude 

What I asked
- Help debugging errors I hit along the way.
- How to make my personal feature (9, Recently viewed) work per user and clear on logout.

What I kept or changed:
- Fixed my own mistakes: `firebase.js` was saved outside `src/`, the `firebase` package was not installed, and one character of the API key in `.env.local` was missing (Network tab showed `API_KEY_INVALID`).
- For feature 9, I kept my `useLocalStorage` hook unchanged and used a per-user key `ce-recent-<uid>`. Guests save nothing, and the key is removed in `handleLogout`. I added `key={user?.uid}` in `Layout` so the list reloads when the user changes.

One thing the AI got wrong:
- Its instruction to put the login/logout block "after the Cart link" was unclear, and I placed it inside the Cart `NavLink`, so the layout and clicks broke. I fixed it by moving the block after the closing `</NavLink>`.
- It also first suggested rewriting `useLocalStorage` for key changes, which was more than needed. I asked for a minimal solution and used a `key` on `<main>` instead.


## Week 6

Tools: Claude

What I asked: Help me understand and build each Lab 6 file one at a time: the services layer, the live hooks (useVendors, useVendor, useMyOrders), placing and tracking orders, change and cancel, and moving my Recently viewed feature (digit 9) into Firestore.

What I kept or changed: I kept the services and hooks structure from the AI. I changed the code to match my own files, for example keeping my addViewed, clearRecent and onView names, and I skipped the CSS because my lecturer said to focus on React.

One thing the AI got wrong: It gave me a VendorPage that did not match my existing files, so I had to fix the imports and props myself.

## Week 7

**Tools used:** Claude.

What I asked:
- Step-by-step help for Lab 7: user profiles and roles, `RoleRoute`, vendor application and admin approval, the vendor dashboard, and `firestore.rules`.
- Help fixing import errors, a stuck `vendorOwnerUid: null` on orders, and Rules Playground tests.

What I kept:
- The `users/{uid}` profile with a `role`, `useSubscription`, `RoleRoute`, the dashboard components, and the rules for users, vendors, menu and orders.

What I changed or checked myself:
- Removed a wrong `OrderActions` import from `App.jsx` (the path was `../components/...`).
- Kept my own Header, Recently Viewed and login code and added only the role links and the `vendorOwnerUid` line.
- Tested each rule in the Rules Playground and in the real app with a student, a vendor and an admin account.

One thing the AI got wrong:
The first `firestore.rules` it gave me did not include my personal feature's collection, so after I published it, `recent/{uid}` showed "Missing or insufficient permissions" in the console. Any collection without a rule is denied, so I had to add `match /recent/{uid} { allow read, write: if isUser(uid); }` myself. I also learned that an old cart saved in localStorage kept `vendorOwnerUid: null` until I cleared it.

## Week 8

**Tools:** Claude.

What I asked: I asked for help with the Lab 8 tasks: I asked it to move my Recently viewed logic into a pure function for my personal feature.

What I kept: The `useCallback` and `useMemo` changes in CartProvider, `lazy()` and `Suspense`, `validateCheckout` in `validation.js`, and the test structure (arrange, act, assert, `vi.mock` for `useAuth`).

What I changed or added myself: I changed the test button names to match my app, I added the test that Add to cart does not trigger `onView`

One thing the AI got wrong: Its first advice was just to wrap `MenuItemCard` in `memo`. That did not work in my app, because `VendorPage` made a new `items` array and a new `onView` function on every render, and `addViewed` also changed each time. The AI only noticed after I pasted `VendorPage` and `useRecentlyViewed`. The fix needed `useMemo` in VendorPage, `useCallback` for the handler, and a `useRef` inside the hook. I checked the result with the Profiler.

## Week 9 

no AI USAGE