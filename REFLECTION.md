# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

= building a UI imperatively is like telling the browser how to change the page step by step . Declarative React code describes what the UI should look like for the current data, and React updates the DOM for you.

2. Why must a component name start with a capital letter?
= React treats lowercase tags like <div> as HTML elements, and capitalised names as your own components.

3. What does a fragment <>...</> do, and why not just use a <div>?
= A fragment groups several elements under one parent without adding an extra element to the DOM, so you avoid unnecessary wrapper <div>s.

4. Name one benefit of splitting the UI into small components.
= easier reading and debugging, or changing one part without breaking the rest.

# Week 6 reflection

Q1. What happens from clicking Place order until the order appears on your Orders page? Why do you never call setOrders?

When the order is placed, CartPage triggers a validation process on the form inputs and then invokes handlePlaceOrder, which uses a function that makes a series of orders to each vendor based on the grouped items in the cart. After placing all orders, the cart is cleared and CartPage redirects the user to the Orders page. On that page, the order is rendered and managed by useMyOrders, which contains a Firestore onSnapshot listener. Because I never manually set the order state, the orders state is updated as Firestore finishes the orders, and it displays as an order.


Q2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price?

Student orders have items from multiple shops. Firestore does not support JOINs. I copy the vendor and item details into each order. Firestore then reads one order per student on the Orders page. This also retains the price of the item if the vendor changes it later.

Q3. Your feature (Recently viewed): which Firestore path and fields hold the data, and which line reads it? Paste that line.

My data is in recent/{uid}, one document per user. It has one field, items, an array of up to 5 objects with id, name, price, vendorId and vendorName. The line that reads it is in services/recent.js: onSnapshot(doc(db, 'recent', uid), ...). This keeps the list live and the same on every browser I log in from.


## Week 7

Q1. One rule explained


match /orders/{orderId} {
  allow update: if signedIn()
                && resource.data.vendorOwnerUid == request.auth.uid
                && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status']);
}


This rule is for updating an order. First it checks that the person is logged in. Then it checks that the order's `vendorOwnerUid` is the same as the uid of the person asking, so only the owner of that shop can do it. The last line checks that only the `status` field is changed. So a vendor can move an order to Preparing, but cannot change the price or the items. Anyone else fails the second line and gets permission-denied.

Q2. Who can read and write

| Collection | Read                                                   | Write                                                                                |
|------------|--------------------------------------------------------|--------------------------------------------------------------------------------------|
| users      | The user and admin                                     | The user can edit their own profile but not their role. Only admin can change roles. |
| vendors    | Anyone (approved shops only), plus the owner and admin | A user can apply as a vendor. The owner can edit their shop. Admin can approve.      |
| menu       | Anyone                                                 | Only the shop owner and admin.                                                       |
| orders     | The student, the vendor of that shop, and admin        | Student creates the order. Vendor changes the status. Student can change             | 
|            |                                                        | pickup time or cancel only while Received.                                           |
| recent     | Only the owner                                         | Only the owner                                                                       |

Q3. Why hiding buttons is not enough

In React I only hide the buttons, for example with RoleRoute. But the React code runs in the browser, so anyone can press F12 and call `updateDoc` directly without using my buttons. What really stops a student from changing a menu price is the Firestore rules, because Google checks them on the server. The menu rule only lets the shop owner or admin write, so the student gets permission-denied.

My feature (recently viewed)

The data is saved in `recent/{uid}`, one document per user with up to 5 items. The rule only allows the user whose uid matches the document id to read or write it. In the Rules Playground, another user trying to read my list is denied.
