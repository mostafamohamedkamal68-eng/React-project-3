# SHOP.CO — متجر أزياء تجريبي
 Project overview :

This is a fashion shop called SHOP.CO. It is built with React, TypeScript, and Vite. Visitors can browse products, search and filter the catalog, save favorites add items to the cart,and make demo reservations.

 How the app starts :

1. index.html provides the place where the app appears.
2. main.tsx starts React loads Tailwind styles and sets up React Query.
3. App.tsx sets up browser navigation.
4. Routes.tsx decides which page to show for each address.

To start the project from the React-3-project folder double-click start-shop.bat.It installs the required packages if needed and starts the app.

 Pages and navigation :

- / shows the shop homepage and product collections.
- /products shows the shop and its product list.
- /products/:id shows a product’s details and lets visitors choose a size and color.
- /cart shows the cart and the demo checkout.
- /reservations shows saved reservations and lets visitors cancel them.
- Any unknown address redirects to the homepage.

 Parts of the shop :

- ShopCoLanding.tsx contains the announcement bar header search, homepage, product collections and footer.
- ProductsApi.tsx displays the product catalog and supports categories, search, favorites, and product management.
- ProductDetailsPage.tsx displays product details and lets visitors choose a size, color, and quantity.
- ProductForm.tsx` is the shared form for adding and editing products.
- DeleteApi.tsx` removes a product from the local catalog.
- CartPage.tsx` lets visitors change quantities remove items and place a demo order.
- ReservationsPage.tsx displays reservations and lets visitors cancel them.
- CustomersAndFooter.tsx contains customer reviews and a sample newsletter form The form is not connected to an email service.

 Data and features :

- useState stores : temporary page information such as search text selected filters product form values and the chosen size and color.
- Zustand : shares the product list, cart, favorites, reservations and orders across the app.
- Routes : decide which page appears for each address.
- useQuery : reads the local product list from Zustand and caches it for five minutes. It does not request products from an external server.
- useEffect : keeps the React Query cache in sync when products change. It is also used for the customer review carousel.
- localStorage : saves products, cart items, favorites, reservations and orders after the browser is refreshed.

 Products and APIs :

The starting product catalog is stored in Zustand.tsx. It contains clothing items such as shirts, jeans, jackets, and accessories.

The components in the Api folder manage products stored in Zustand. Despite the folder name, adding, editing, and deleting products does not send requests to an API server.

useQuery reads the same local product catalog and provides loading and error states. The app is not connected to DummyJSON, JSONPlaceholder, or Strapi.

 Cart and reservations :

Cart items can include a size and color The app treats different size and color choices as separate items even when they belong to the same product.

Visitors can change item quantities and remove items from the cart Completing checkout saves a demo order in the browser and clears the cart It does not collect payment or send an order to a real store.

Visitors can also reserve a product with a chosen size, color and quantity Reservations are saved in the browser and can be canceled later They do not reserve real inventory.

 Design and project limits :

The design uses Tailwind CSS v4 index.css loads Tailwind and tailwindStyles.ts contains additional styling classes.

Product and order data stays in the browser The project does not use a remote database or process real payments.
