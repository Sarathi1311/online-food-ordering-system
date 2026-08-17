# FoodHub — Testing Checklist

## Authentication
- [ ] Register with valid data creates account and logs in
- [ ] Register with existing email is rejected
- [ ] Login with correct credentials succeeds
- [ ] Login with wrong password is rejected
- [ ] Logout clears session
- [ ] Protected routes redirect to /login when unauthenticated

## Restaurants & Food
- [ ] Restaurant list loads and displays cards
- [ ] Search restaurants by name works
- [ ] Filter by cuisine works
- [ ] Sort by rating / delivery fee works
- [ ] Restaurant details page shows menu grouped by category
- [ ] Food details page loads correctly

## Cart
- [ ] Add item to cart updates cart badge
- [ ] Increase / decrease quantity updates totals
- [ ] Remove item works
- [ ] Clear cart empties it
- [ ] Adding food from a second restaurant is blocked while cart has items from another
- [ ] Unavailable food cannot be added

## Checkout & Orders
- [ ] Checkout form validates required address fields
- [ ] COD order places successfully
- [ ] Online payment flow completes (mock) and confirms order
- [ ] Order below minimum order amount is rejected
- [ ] Order confirmation page shows correct order ID and total

## Order Tracking
- [ ] Track order page shows correct current stage
- [ ] Cancel order works before delivery
- [ ] Cancelled/delivered orders cannot be cancelled again

## User Profile & Favorites
- [ ] Profile updates save correctly
- [ ] Add/remove favorite food items works
- [ ] Favorites page lists saved items

## Admin
- [ ] Admin login rejects non-admin accounts
- [ ] Dashboard stats load correctly
- [ ] Create/edit/delete restaurant works
- [ ] Create/edit/delete/toggle food item works
- [ ] Update order status works and reflects on customer's tracking page
- [ ] Block/unblock and delete user works
- [ ] Payments page shows revenue and transaction list

## Authorization
- [ ] Non-admin cannot access /admin/* routes or admin-only API endpoints
- [ ] User cannot view/cancel another user's order
