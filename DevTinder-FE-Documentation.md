# DevTinder Frontend Documentation

## 1. PROJECT OVERVIEW

### Project name
- DevTinder
- Frontend app: `devTinder-web`

### Purpose of DevTinder
DevTinder is a developer-focused networking application that helps developers create profiles, discover other developers, send connection requests, and chat in real time once a connection is accepted. The product messaging emphasizes professional networking and collaboration rather than casual dating.

### What problem the application solves
The app addresses a common need in developer communities: finding people with complementary skills, making intentional introductions, and moving quickly from profile discovery to conversation and collaboration.

### Main user journey
The implemented flow in the frontend is:

Landing Page
→ Signup/Login
→ Authentication
→ Feed
→ Developer discovery
→ Connection request
→ Requests review
→ Connections
→ Real-time chat
→ Profile management

This is the actual user flow present in the repository.

### Frontend responsibilities
The frontend is responsible for:
- Rendering the app shell, landing page, auth screens, feed, requests, chat, and profile UI.
- Managing authenticated and unauthenticated routes.
- Calling backend REST endpoints with Axios.
- Storing shared app state in Redux.
- Establishing and managing Socket.IO chat connections.
- Handling unread message counts and notifications.
- Managing loading, success/error UI, and form validation.
- Uploading profile photos through `FormData` to the backend.

### Backend responsibilities at a high level
The backend handles:
- User signup/login/logout
- Password reset via email token flow
- JWT-based auth with cookies
- Profile retrieval and update
- Discovery feed generation and connection request rules
- Accept/reject request processing
- Connection membership checks
- Real-time chat persistence and message delivery/status
- Cloudinary image upload and cleanup
- Socket.IO authentication and room logic

### Current major features actually implemented
The frontend includes the following implemented features:
- Public landing page with CTA and marketing sections
- Signup and login screen using the same component
- Password reset request flow and token-based reset page
- Authenticated profile view and edit form
- Developer discovery feed with Pass/Interested actions
- Connection request inbox
- Accepted connection list
- Real-time one-to-one chat with typing, presence, and read states
- Unread count tracking by connection
- Navbar badges for unread counts and pending requests
- Dark/light theme toggle
- Responsive UI using Tailwind + DaisyUI

## 2. TECHNOLOGY STACK

The frontend package manifest shows the following dependencies and versions.

| Technology | Purpose | Version |
| --- | --- | --- |
| React | UI library | ^19.2.8 |
| JavaScript | Application language | N/A |
| Vite | Frontend build/dev tooling | ^8.2.0 |
| React Router | Routing and navigation | ^8.3.0 |
| Redux Toolkit | Shared app state management | ^2.12.0 |
| React Redux | React bindings for Redux | ^9.3.0 |
| Axios | HTTP client for REST calls | ^1.19.0 |
| Tailwind CSS | Utility-first CSS styling | ^4.3.3 |
| DaisyUI | UI component theme library | ^5.7.16 |
| Socket.IO Client | Real-time chat connectivity | ^4.8.3 |
| Vite React plugin | React integration for Vite | ^6.0.4 |
| Oxlint | Linting | ^1.75.0 |

### Not found / needs verification
- No `Vitest` dependency, no `@testing-library/react`, no `jsdom`, and no test scripts were found in the frontend package manifest.
- No frontend `.env.example` file or `VITE_` variables were found in the frontend repository.
- No use of TypeScript was found.

## 3. PROJECT STRUCTURE

```text
src/
├── app/
│   ├── components/
│   │   ├── Body.jsx
│   │   ├── Chat.jsx
│   │   ├── Connections.jsx
│   │   ├── EditProfile.jsx
│   │   ├── Feed.jsx
│   │   ├── Footer.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── Landing.jsx
│   │   ├── Loader.jsx
│   │   ├── Login.jsx
│   │   ├── Navbar.jsx
│   │   ├── Notification.jsx
│   │   ├── Profile.jsx
│   │   ├── Requests.jsx
│   │   ├── ResetPassword.jsx
│   │   └── UserCard.jsx
│   ├── utils/
│   │   ├── appStore.js
│   │   ├── connectionSlice.js
│   │   ├── constants.js
│   │   ├── feedSlice.js
│   │   ├── profileCompleteness.js
│   │   ├── requestsSlice.js
│   │   ├── socket.js
│   │   ├── unreadSlice.js
│   │   └── userSlice.js
│   └── App.jsx
├── index.css
├── main.jsx
├── ...
└── ...
```

### Important folders and responsibilities

#### `src/app/components/`
Contains the actual screen and UI components. This is the main feature layer of the frontend.

#### `src/app/utils/`
Contains Redux slices, shared constants, and socket utility helpers.

#### `src/app/App.jsx`
Defines the router tree using React Router and wraps the app in Redux Provider.

#### `src/index.css`
Contains Tailwind import and DaisyUI theme configuration, plus custom animation keyframes.

#### `src/main.jsx`
Bootstraps the React app and mounts it into the DOM.

## 4. APPLICATION ARCHITECTURE

### Frontend architecture
The app uses a fairly direct layered design:

```text
User
  ↓
React UI
  ↓
Components (views + forms + lists)
  ↓
Redux Store
  ↓
Axios REST calls ───────────────→ Backend API
  ↓
Socket.IO Client ───────────────→ Backend Socket.IO
  ↓
UI updates: feed, requests, connections, chat, unread counts
```

### Component architecture
The app uses reusable presentational/data components rather than a large component library.
- `Body` is the root layout and auth gate.
- `Navbar` handles top navigation, unread badges, user menu, and logout.
- `Landing` is the marketing/public home screen.
- `Login` handles both login and signup.
- `Feed` contains discovery cards.
- `UserCard` renders individual developer cards and action buttons.
- `Requests` shows incoming requests and accept/reject controls.
- `Connections` lists accepted connections and provides chat entry.
- `Chat` manages the conversation UI and socket lifecycle.
- `Profile` + `EditProfile` manage profile display and editor state.
- `Notification` and `Loader` provide common UI feedback.

### Routing architecture
All routes are nested under a single root path `/` in `App.jsx` using React Router’s `createBrowserRouter` API.

### Redux architecture
The store is configured in `appStore.js` with five slices:
- `user`
- `feed`
- `connections`
- `requests`
- `unreadCounts`

### API communication
Each component calls Axios directly, without a centralized API service module. The common pattern is:
- `axios.get/post/patch` call
- `withCredentials: true`
- `BASE_URL` from `constants.js`
- catch `err.response?.status` and handle `401` redirects

### Authentication state
Authentication is represented by the Redux `user` slice. The app fetches `/profile/view` on non-public routes and stores the current user in Redux. If the session is invalid, it redirects to `/login`.

### Socket.IO communication
The frontend uses a utility function from `src/app/utils/socket.js`:

```js
const createSocketConnection = () => {
  return io(BASE_URL, { withCredentials: true });
};
```

This is used by `Navbar` and `Chat`.

### Notification system
`Notification` renders a toast-style alert; it is used for:
- login/signup errors
- password reset messages
- profile save confirmation
- new message toast in navbar

This is a UI notification system, separate from the unread message state.

### Loading state
Loading is handled mostly with local React state (`isLoading`, `isSaving`, etc.) and the reusable `Loader` component.

### Error handling
The app handles errors by:
- checking `err.response?.status`
- using `err.response?.data?.message` when available
- logging to console in some components
- redirecting to `/login` on 401
- showing UI notifications on form/API failures

### Reusable components
Implemented reusable/shared UI pieces include:
- `Loader`
- `Notification`
- `UserCard`
- `Navbar`
- `Footer`

### Utility functions
Important utility modules:
- `constants.js`: backend base URL selection
- `profileCompleteness.js`: profile completion percentage logic
- `socket.js`: socket connection factory
- Redux slice files: state updates for UI features

## 5. ROUTING

The router is initialized in `src/app/App.jsx`.

| Route | Component | Public/Protected | Purpose |
| --- | --- | --- | --- |
| `/` | `Landing` | Public | Marketing/home page |
| `/login` | `Login` | Public | Login form |
| `/signup` | `Login` | Public | Signup form using same component |
| `/forgot-password` | `ForgotPassword` | Public | Request password reset email |
| `/reset-password/:token` | `ResetPassword` | Public | Set a new password using reset token |
| `/feed` | `Feed` | Protected | Developer discovery feed |
| `/profile` | `Profile` | Protected | Current user profile page and edit form |
| `/connections` | `Connections` | Protected | Accepted connection list |
| `/chat/:connectionId` | `Chat` | Protected | One-to-one chat page |
| `/requests` | `Requests` | Protected | Incoming connection requests |

### Protected routes
The auth gate is in `Body.jsx`.

Rules implemented:
- Public routes: `/`, `/login`, `/signup`, `/forgot-password`, `/reset-password/*`
- Protected routes are all others
- If a non-public route loads while no user session is present, `Body` calls `/profile/view` and redirects to `/login` on 401

### Public routes
Public pages are accessible without a session, and the app does not fetch the user profile on those pages.

### Redirect behavior
- Successful login redirects to `/feed`
- Successful signup redirects to `/profile`
- 401 from any protected API call typically navigates to `/login`
- Logout clears Redux state and moves to `/login`

### Authentication checks
- In `Body`, `fetchUser()` uses `axios.get(BASE_URL + "/profile/view", { withCredentials: true })`
- If 401, navigate to `/login`
- Non-public pages show a loader while user state is still loading

### 401 handling
The frontend explicitly handles 401 in the main auth gate and in components for feed, requests, connections, and chat. Typical behavior:
- `navigate("/login")`
- sometimes `dispatch(removeUser())` before redirect

### Navigation after login/logout
- Login success: `navigate("/feed", { state: { success: ... } })`
- Logout: `dispatch(removeUser()); navigate("/login")`
- Navbar links to `/feed` when user exists, otherwise to `/`

## 6. COMPONENT DOCUMENTATION

### `Navbar`
Purpose:
- Top navigation bar
- Theme toggle
- User menu with profile, connections, requests, feed, logout
- Unread total badge and request count badge

Props:
- None

State:
- `theme` from localStorage
- `pendingRequests`
- `isLoggingOut`
- `toast`

Redux dependencies:
- `user`
- `selectTotalUnreadCount`

API calls:
- `GET /user/request/received`
- `GET /chat/unread-counts`
- `POST /logout`

Socket dependencies:
- Creates a socket on `user?._id`
- listens for `receiveMessage`
- increments unread count if the active chat is not the current path
- shows toast `New message from ...`

Navigation behavior:
- Uses `Link` for routes and `navigate` for section scrolling and logout redirect

Important edge cases:
- If `location.pathname` matches the active chat path, it does not increment unread count for that sender
- It hydrates unread counts from server on load

### `Footer`
Purpose:
- Site footer navigation and branding

Props:
- None

### `Login`
Purpose:
- Handles login and signup in one component
- Switches behavior based on `location.pathname`

Props:
- None

State:
- `formData`
- `error`
- `loading`
- `isLoginForm`

Redux dependencies:
- `addUser`

API calls:
- `POST /login`
- `POST /signup`

Navigation behavior:
- Login success goes to `/feed`
- Signup success goes to `/profile`

Important edge cases:
- `isLoginForm` is based on whether the URL is `/signup`
- Error messages are shown for 400 responses

### `Feed`
Purpose:
- Shows the next developer card in the discovery feed
- Lets the user reject or express interest

Props:
- None

State:
- `success` from route state
- `hasMore`
- `isLoading`
- `nextPageRef`

Redux dependencies:
- `feed`
- `addFeed`, `appendFeed`

API calls:
- `GET /feed`

Navigation behavior:
- Redirects to `/login` on 401
- Cleans router state after a success toast

Important edge cases:
- `fetchFeed(1)` runs on mount
- `hasMore` is computed as `nextUsers.length === PAGE_SIZE`
- Empty feed shows a completion state

### `UserCard`
Purpose:
- Renders a person card with bio, age/gender, skills, and action buttons

Props:
- `formFeed`
- `user`

State:
- `actionLoading`

Redux dependencies:
- `removeUserFromFeed`

API calls:
- `POST /request/send/:status/:toUserId`

Important edge cases:
- If `actionLoading` is set, buttons are disabled
- This card is reused in the feed and profile preview contexts

### `Requests`
Purpose:
- Lists incoming connection requests
- Accept/reject each request

Props:
- None

State:
- `isLoading`
- `actionLoading`

Redux dependencies:
- `requests`
- `addRequests`, `removeRequest`

API calls:
- `GET /user/request/received`
- `POST /request/review/:status/:requestId`

Navigation behavior:
- Redirects to `/login` on 401

### `Connections`
Purpose:
- Lists accepted connections and opens a chat

Props:
- None

State:
- `isLoading`
- `selectedConnectionId`

Redux dependencies:
- `connections`
- `unreadCounts`

API calls:
- `GET /user/connections`

Navigation behavior:
- Clicking chat navigates to `/chat/:connectionId` with `state.connection`
- Clears unread count when opening chat

### `Chat`
Purpose:
- Full conversation UI with message list, inline states, typing, online/offline display, and mark-as-read logic

Props:
- None

State:
- `message`
- `messages`
- `typingUser`
- `isOnline`
- `lastSeenAt`
- `unreadCount`
- `hasMoreMessages`
- `isLoadingOlder`
- `isHistoryLoading`
- `isSocketConnected`

Redux dependencies:
- `user`
- `clearUnreadCount`, `incrementUnreadCount`, `setUnreadCount`

API calls:
- `GET /chat/:connectionId`
- pagination with `?limit=30&before=...`

Socket dependencies:
- `joinChat`
- `markRead`
- `sendMessage`
- `typing`
- `stopTyping`
- `receiveMessage`
- `presence`
- `messageStatus`

Navigation behavior:
- Back button navigates to `/connections`
- Clears unread count for the current connection on back/visibility change/read

Important edge cases:
- When app is hidden, incoming message can increment unread count
- When app is visible, incoming messages trigger mark as read
- Handles older-message pagination by scrolling upward

### `Profile`
Purpose:
- Displays profile completeness and renders `EditProfile`

Redux dependencies:
- `user`

### `EditProfile`
Purpose:
- Allows editing profile fields, photo upload, and skill list

Props:
- `user`

State:
- `formData`
- `error`
- `success`
- `isSaving`

Redux dependencies:
- `addUser`

API calls:
- `PATCH /profile/edit`

Important behaviors:
- Converts field data into `FormData`
- Accepts JPG/PNG/WebP
- Limits photo size to 5MB
- Sends `skills` as JSON string payload
- Updates Redux user on successful save

### `Landing`
Purpose:
- Public marketing page describing the product

State:
- None by local React state

Redux dependencies:
- `user`

Navigation behavior:
- Uses `Link` and hash anchors for section navigation across landing page

### `Loader`
Purpose:
- Shared spinner component used around loading states

### `Notification`
Purpose:
- Shared success/error toast component

## 7. REDUX ARCHITECTURE

### Store configuration
File: `src/app/utils/appStore.js`

```js
const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionsReducer,
    requests: requestsReducer,
    unreadCounts: unreadReducer,
  },
});
```

### Slice inventory

| Slice | State | Actions | Purpose |
| --- | --- | --- | --- |
| `user` | `null` or user object | `addUser`, `removeUser` | Current authenticated user |
| `feed` | `null` or array of candidates | `addFeed`, `appendFeed`, `removeFeed`, `removeUserFromFeed` | Discovery feed |
| `connections` | array of accepted connections | `addConnections`, `removeConnections` | Accepted network |
| `requests` | `null` or array of requests | `addRequests`, `removeRequest` | Incoming requests |
| `unreadCounts` | object keyed by connection ID | `hydrateUnreadCounts`, `incrementUnreadCount`, `setUnreadCount`, `clearUnreadCount`, `clearAllUnreadCounts` | Per-connection unread totals |

### `userSlice`
- Initial state: `null`
- `addUser` stores the session user
- `removeUser` clears it

### `feedSlice`
- Stores discovery candidates
- `appendFeed` adds more users for paging
- `removeUserFromFeed` removes a profile after a decision

### `connectionsSlice`
- Stores the accepted contacts list returned by `/user/connections`

### `requestsSlice`
- Stores request objects returned by `/user/request/received`
- Supports removing an accepted/rejected request from the list

### `unreadSlice`
- Stores unread counts keyed by connection ID
- `selectTotalUnreadCount` sums all values in the object
- Used for navbar badge and connection badge rendering

### Data flow
The real flow in this app is:

API
→ dispatch in component
→ Redux reducer updates state
→ connected component reads state via `useSelector`
→ UI renders updated list or button state

Examples:
- `GET /feed` → `dispatch(addFeed(...))`
- `POST /request/send/interested/...` → `dispatch(removeUserFromFeed(...))`
- `GET /chat/unread-counts` → `dispatch(hydrateUnreadCounts(...))`
- Socket `receiveMessage` → `dispatch(incrementUnreadCount(...))`

## 8. API INTEGRATION

### Base URL
`BASE_URL` is defined in `src/app/utils/constants.js`:

```js
export const BASE_URL =
  location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://devtinder-78uf.onrender.com";
```

### Axios configuration
The frontend uses plain Axios calls with a shared `withCredentials: true` option on authenticated requests. There is no axios instance abstraction or interceptor in the frontend repo.

### withCredentials usage
Used on:
- login/signup
- profile view
- feed access
- connection requests
- user connections
- chat history
- socket connection
- logout

### HTTP methods and endpoints actually used by the frontend

| Method | Endpoint | Purpose | Request | Response | Used By |
| --- | --- | --- | --- | --- | --- |
| POST | `/login` | User login | `{ emailId, password }` | `{ message, data }` | `Login` |
| POST | `/signup` | Create account | `{ firstName, lastName, emailId, password }` | `{ message, data }` | `Login` |
| POST | `/forgot-password` | Request password reset | `{ emailId }` | `{ message }` | `ForgotPassword` |
| POST | `/reset-password/:token` | Submit new password | `{ password }` | `{ message }` | `ResetPassword` |
| GET | `/profile/view` | Fetch current user | none | user object | `Body` |
| PATCH | `/profile/edit` | Update profile | `FormData` | `{ message, data }` | `EditProfile` |
| GET | `/feed` | Fetch discovery candidates | `?page=&limit=` | `{ userFeed }` | `Feed` |
| POST | `/request/send/:status/:toUserId` | Send or ignore request | empty body | `{ message }` | `UserCard` |
| GET | `/user/request/received` | Fetch incoming requests | none | `{ data }` | `Navbar`, `Requests` |
| POST | `/request/review/:status/:requestId` | Accept/reject request | empty body | `{ message, data }` | `Requests` |
| GET | `/user/connections` | Fetch accepted connections | none | `{ data }` | `Connections` |
| GET | `/chat/:connectionId` | Fetch chat history | optional `?limit` `?before` | `{ messages, pagination, unreadCount }` | `Chat` |
| GET | `/chat/unread-counts` | Fetch unread counts by connection | none | `{ counts }` | `Navbar` |
| POST | `/logout` | End session | empty body | plain text | `Navbar` |

### Response shape conventions
The frontend expects backend responses in several forms:
- `res.data?.data` for user or list payloads
- `res.data?.userFeed` for feed data
- `res.data?.counts` for unread counts
- `res.data?.message` for status messages
- `res.data?.pagination` in chat history

### Error handling pattern
The app typically does:

```js
catch (err) {
  const status = err.response?.status;
  const message = err.response?.data?.message;
  console.error("Status:", status);
  console.error("Message:", message);
  if (status === 401) {
    navigate("/login");
  }
}
```

## 9. AUTHENTICATION FLOW

### Actual implementation summary
Signup
→ POST `/signup`
→ backend sets an HTTP-only cookie named `token`
→ frontend dispatches `addUser(...)`
→ redirect to `/profile`

Login
→ POST `/login`
→ backend sets `token` cookie
→ frontend dispatches `addUser(...)`
→ redirect to `/feed`

### Session/cookie handling
The backend sets a cookie called `token` with:
- `httpOnly: true`
- `secure: true`
- `sameSite: "none"`
- `path: "/"`
- `maxAge: 1 * 3600000`

The frontend uses `withCredentials: true` so the browser sends the cookie with cross-origin API requests and socket connections.

### Protected routes
`Body.jsx` checks route membership and triggers a fetch to `/profile/view` for all non-public paths. If user session is invalid, the app moves to `/login`.

### Logout
`Navbar.jsx` calls:

```js
await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });
```

It also clears Redux state with `dispatch(removeUser())` immediately before redirecting.

### 401 handling
The frontend uses explicit 401 redirects in multiple places:
- `Body` auth gate
- `Feed`
- `Connections`
- `Requests`
- `Chat`
- `UserCard`

### Expired or invalid session behavior
If the backend rejects the session, the frontend routes the user to `/login`. The app does not implement a refresh token flow or dedicated session-expiry modal.

## 10. FEED AND DEVELOPER DISCOVERY

### How feed data is fetched
`Feed.jsx` calls:

```js
axios.get(BASE_URL + "/feed", {
  params: { page, limit: PAGE_SIZE },
  withCredentials: true,
});
```

The code sets `PAGE_SIZE = 10`.

### Redux storage
`feed` state is stored in Redux via `addFeed` and `appendFeed` reducers.

### Developer cards
Each developer card is displayed using `UserCard`.
- Photo
- Name
- Age + gender
- About
- Skill badges
- Buttons: `Pass` and `Interested`

### Accept/reject behavior
There is no “accept/reject” on the feed itself. The user either:
- clicks `Pass` → sends `POST /request/send/ignored/:userId`
- clicks `Interested` → sends `POST /request/send/interested/:userId`

After a successful action, the card is removed from the feed via Redux `removeUserFromFeed`.

### Swipe behavior
Not implemented in the repository.

### Loading state
- While feed fetch is in progress, the screen shows a spinner and “Loading your feed...”
- `isLoading` prevents duplicate fetches

### Empty state
When `feedData.length <= 0`, the app renders a completion card: “No more developers to show”.

### Error state
Errors are logged to console and redirect to `/login` on 401. There is no dedicated feed error panel.

## 11. CONNECTION REQUEST FLOW

### Sending a connection request
A developer in the feed clicks `Interested` or `Pass`. The action goes to:
- `POST /request/send/interested/:toUserId`
- `POST /request/send/ignored/:toUserId`

The backend stores a `ConnectionRequest` record.

### Accepting/rejecting requests
On the `/requests` page, user sees requests from other developers and can click:
- `Accept` -> `POST /request/review/accepted/:requestId`
- `Reject` -> `POST /request/review/rejected/:requestId`

The frontend removes the request from Redux state after a successful response.

### Requests page
`Requests.jsx` fetches `/user/request/received` and shows the sender’s profile data.

### Connections page
`Connections.jsx` fetches `/user/connections` and displays accepted connections with unread badges.

### Redux updates
- `addRequests` on fetch
- `removeRequest` after review
- `addConnections` for accepted users

### UI updates
- pending request count appears in the navbar
- accepted connection count appears on the connections page
- clicking a connection opens the chat route with connection state

## 12. UNREAD MESSAGE SYSTEM

This is a critical part of the frontend implementation.

### `unreadSlice`
File: `src/app/utils/unreadSlice.js`

The slice stores counts keyed by connection ID:

```js
initialState: {}
```

Reducers:
- `hydrateUnreadCounts(payload)`
- `incrementUnreadCount(connectionId)`
- `setUnreadCount({ connectionId, count })`
- `clearUnreadCount(connectionId)`
- `clearAllUnreadCounts()`

### Total unread count
`selectTotalUnreadCount` sums values from `state.unreadCounts`:

```js
Object.values(state.unreadCounts ?? {}).reduce(
  (total, count) => total + Number(count || 0),
  0,
);
```

This drives the Navbar badge display.

### Per-connection unread count
Each connection row in `Connections.jsx` reads:

```js
const unreadCount = Number(unreadCounts[String(_id)] ?? 0);
```

This is shown as a badge on the connection card.

### Navbar Connections badge
In `Navbar.jsx`, the profile menu shows a badge next to “Connections” if `totalUnreadCount > 0`.

### Per-connection badges
In `Connections.jsx`, each connection card displays a count badge if that connection has unread messages.

### Socket.IO unread events
The backend emits `receiveMessage` events to the frontend. In `Navbar.jsx`:

```js
socket.on("receiveMessage", ({ userId: senderId, firstName }) => {
  if (!senderId || String(senderId) === String(user._id)) return;
  const activeChatPath = `/chat/${senderId}`;
  if (location.pathname === activeChatPath) return;
  dispatch(incrementUnreadCount(senderId));
  setToast({ type: "success", message: `New message from ${firstName || "a developer"}` });
});
```

This means unread counters increase whenever a message arrives from someone other than the current user, except when the user already has that chat open.

### Hydration from backend
On user login, `Navbar` calls:
- `GET /user/request/received`
- `GET /chat/unread-counts`

Then it dispatches:
- `hydrateUnreadCounts(counts)`

### Read/clear behavior
When the user opens a chat for a connection or marks messages as read:
- `Chat` emits `markRead` to the socket
- `dispatch(clearUnreadCount(connectionId))`
- local unread count is set to `0`

In the frontend, the unread state is cleared when:
- the user opens the connection from the connections list
- the user switches to the chat and `markRead` is sent
- document visibility returns to the page while chat is open

### Refresh behavior
The unread counts are rehydrated whenever the user loads or revisits the Navbar. There is no periodic polling visible in the frontend code.

### Notification behavior
The same socket event also triggers a toast notification in the navbar:
- type: `success`
- message: `New message from ${firstName}`

### Duplicate listener prevention
The frontend uses `useEffect` cleanup patterns to disconnect sockets and remove listeners:

```js
return () => {
  socket.off("receiveMessage");
  socket.disconnect();
};
```

This is the main protection against duplicate listeners, and no separate global deduplication layer was found.

### UX flow
The implemented flow is:

New message
→ unread count increases in Redux
→ Navbar badge shows total unread count
→ user opens Connections
→ connection card shows unread badge
→ user clicks the connection
→ `Chat` opens
→ `markRead` is emitted
→ unread count cleared

## 13. REAL-TIME CHAT

### Socket connection
`Chat.jsx` creates a socket via:

```js
const socket = createSocketConnection();
```

`socket.js` config is:

```js
return io(BASE_URL, { withCredentials: true });
```

### Authentication
The backend verifies JWT via the cookie token on the socket handshake. The frontend passes auth through cookie + credentials.

### Connection lifecycle
On mount, the chat component:
- creates socket
- sends `joinChat` on `connect`
- maintains `isSocketConnected` state
- emits `markRead` when chat is visible or when the user opens it
- disconnects socket on unmount

### Events emitted from frontend
- `joinChat` with `{ connectionId }`
- `markRead` with `{ connectionId }`
- `sendMessage` with `{ connectionId, text, clientMessageId }`
- `typing` with `{ connectionId }`
- `stopTyping` with `{ connectionId }`

### Events received by frontend
- `presence` with `{ userId, online, lastSeenAt }`
- `typing` with `{ userId, firstName }`
- `stopTyping` with `{ userId }`
- `receiveMessage` with `{ firstName, userId, text, messageId, clientMessageId, createdAt, status }`
- `messageStatus` with `{ messageIds, status }`

### Message sending
The message is sent through the socket, not via REST API. The UI first adds a local optimistic message object with status `sending` and then emits `sendMessage`.

### Message receiving
When a message arrives:
- sender check determines whether it is the current user
- if visible and not own message, it marks as read immediately
- if hidden and not own message, it increments unread count
- the message is merged into the `messages` array
- status is updated when backend emits `messageStatus`

### Room/conversation handling
The backend creates a room ID from the two participants using a hash of the sorted IDs. This is used to isolate the chat pair.

### Reconnection
The UI tracks `isSocketConnected`. When disconnected, the status badge shows “Reconnecting...”. There is no custom reconnect strategy beyond the socket client default behavior.

### Listener cleanup
`socket.off()` is called on cleanup.

### Unread message integration
Unread messaging is tightly integrated with `Chat` and `Navbar`:
- incoming messages increment unread counts
- opening the chat clears them
- `markRead` is sent to the backend when the chat is visible

### Read state
Message footer shows states like:
- Sending...
- Sent
- Delivered
- Read

### Message-flow diagram
```text
User A
  ↓
Socket.IO client (Chat.jsx)
  ↓
Backend Socket.IO (src/utils/socket.js)
  ↓
User B
  ↓
React Chat UI updates + Redux unread state
```

## 14. NOTIFICATION SYSTEM

### Notification component
`Notification.jsx` renders a toast in the top-right corner:
- success uses `alert-success`
- error uses `alert-error`
- `role` is `status` or `alert`
- `aria-live="polite"`

### Success/error notifications
Used for:
- signup/login failure
- password reset success/error
- profile update success/error
- feed action feedback isn’t implemented via toast, but backend success messages are used elsewhere in route state

### Message notifications
`Navbar` creates a toast when a new message arrives from another user if the current chat is not open.

### Notification timeout
`Navbar` resets the toast after 2600 ms:

```js
const timeoutId = setTimeout(() => setToast(null), 2600);
```

`EditProfile` also clears success/error messages after 3000 ms.

### Notification click behavior
No click interaction is implemented on the notification itself.

### Navigation behavior
Notifications are independent from routing. They are UI-level toasts and do not navigate the page by themselves.

### Clear distinction
- UI notification = `Notification.jsx` toast UI
- unread message state = Redux object in `unreadSlice`, plus Navbar and Connections badges

## 15. LOADING STATES

### Page loaders
Used in:
- `Body` for protected routes while fetching user information
- `Feed` while loading feed
- `Connections` while fetching connections
- `Requests` while fetching requests
- `Chat` while fetching history

### Button loaders
Used for:
- login/signup buttons
- save profile button
- accept/reject actions
- pass/interested actions
- reset password button

### API loading states
Each component maintains its own local boolean state, for example:
- `isLoading`
- `isSaving`
- `actionLoading`
- `isSubmitting`

### Request-specific loading
`Requests.jsx` uses:

```js
const [actionLoading, setActionLoading] = useState({ userId: null, action: null });
```

`UserCard` uses a single `actionLoading` state for the current action.

### Disabled controls
Most submit buttons disable themselves while the operation is running using `disabled={loading}` or `disabled={isSaving}`.

### Error/finally cleanup
The code pattern is consistent:
- set loading state true
- try API call
- catch and set error
- finally set loading back to false

## 16. PROFILE MANAGEMENT

### Profile display
The profile is shown via `Profile.jsx`, which reads `user` from Redux and renders the completeness meter.

### Edit profile
`EditProfile.jsx` allows editing:
- first name
- last name
- age
- gender
- about
- photo
- skills

### Editable fields
The form includes a normal text input for each field and a skills text field separated by commas.

### Skills handling
The app normalizes skills from stored data before rendering, and JSON strings are sent to the backend.

### Gender handling
Allowed values in the backend validation are:
- `male`
- `female`
- `other`

The frontend renders those options in the select input.

### Profile photo
The app accepts profile photos with file input restrictions:
- `accept="image/jpeg,image/png,image/webp"`
- max file size: 5MB

### FormData
`EditProfile` builds a `FormData` object and appends:
- `firstName`
- `lastName`
- `age`
- `gender`
- `about`
- `skills`
- `photo` when present

### Image preview
The local preview uses `URL.createObjectURL(file)`, which is assigned to `photoUrl` before upload.

### Cloudinary interaction through backend
The backend route `PATCH /profile/edit` uses `multer` + Cloudinary. The frontend only uploads the file and receives the updated user from the backend.

### Frontend → backend → Cloudinary → Redux/UI flow
```text
Frontend form
  ↓
FormData sent to /profile/edit
  ↓
Backend stores file via Cloudinary middleware
  ↓
Backend saves photo URL + public ID to user
  ↓
Frontend dispatch(addUser(updatedUser))
  ↓
UI updates profile and navbar avatar
```

## 17. PASSWORD RESET UI

### Forgot password
`ForgotPassword.jsx` shows a form where user enters an email. On submit it calls:

```js
axios.post(BASE_URL + "/forgot-password", { emailId: email })
```

It displays a generic success message when the backend returns a successful response.

### Reset password
`ResetPassword.jsx` uses the route param `token` from `/reset-password/:token`.

It validates:
- all fields are present
- passwords match
- password meets strength rules (`>=8`, lower + upper + number + symbol)

Then it calls:

```js
axios.post(`${BASE_URL}/reset-password/${token}`, { password });
```

### Token-based reset URL
The backend constructs a reset URL using `process.env.FRONTEND_URL` and appends the token. The frontend route expects the URL to match `/reset-password/:token`.

### Success/error states
The component stores success and error messages as local state and displays them via `Notification`.

### Navigation after reset
After a successful reset, the app waits 1500 ms and then navigates to `/login`.

## 18. LANDING PAGE

### Public landing page
`Landing.jsx` is a public landing and marketing page.

### Hero section
The first section includes:
- headline: “Connect. Collaborate. Build together.”
- subtext for developer networking
- CTA buttons: `Get Started` or `Go to Feed`, and `Log in`

### Developer networking messaging
The page describes the app as enabling developers to:
- discover people with complementary skills
- build trust
- start connections
- collaborate on projects

### About section
The “What is DevTinder?” section explains the product as a place for developers to showcase skills and initiate meaningful connections.

### How it works
A four-step flow is displayed:
1. Create your profile
2. Discover developers
3. Connect
4. Start a conversation

### Features
The features listed include:
- Developer profiles
- Discovery feed
- Connection requests
- Real-time chat
- Authentication & password recovery
- Profile photos

### CTA
The landing page includes CTA buttons to:
- `/signup`
- `/login`
- `/feed` if a user already exists

### Responsive behavior
The page uses responsive grid layouts, stacking on mobile and multi-column layouts on larger breakpoints. It also uses mobile menu links in the navbar.

## 19. ENVIRONMENT VARIABLES

### Frontend environment variables
No frontend `VITE_` environment variables were found in the repository.

### Backend environment variables
The backend repository contains environment variables, including the following names (without values):
- `PORT`
- `DB_CONNECTION_STRING`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `FRONTEND_URL`

These are used by the backend for server startup, DB connection, JWT signing, Cloudinary upload, and password reset link generation.

### Not found / needs verification
- Frontend env file not present in `devTinder-web`
- No Vite env config or explicit usage of `import.meta.env`

## 20. CORS / COOKIE / FRONTEND-BACKEND COMMUNICATION

### Frontend expectations
The frontend expects the backend to allow:
- cross-origin requests from the frontend origin
- cookie-based auth via `withCredentials`
- cookie transport for session management

### CORS configuration
The backend config allows only these origins:
- `https://maheshshingane.site`
- `https://www.maheshshingane.site`
- `https://devtinder-web-mnl6.onrender.com`
- `http://localhost:5173`

This is enforced in the backend `cors` configuration.

### Cookies
The backend sets an HTTP-only cookie named `token`. The frontend does not manually read or modify the cookie; it relies on browser cookie transport.

### API origin
The frontend determines the API base using browser location:
- local dev: `http://localhost:3000`
- production: `https://devtinder-78uf.onrender.com`

### Socket.IO origin
The socket connection uses the same `BASE_URL` and `withCredentials: true`.

### Local development
For local development, the frontend expects the backend to run locally on port 3000.

### Production environment
`BASE_URL` points to Render-hosted API in production, while the backend allows the frontend deployment origin.

### Distinction FE vs BE
- FE config: `BASE_URL` in constants + `withCredentials` + socket connection helper
- BE config: CORS whitelist + cookie settings + socket auth middleware

## 21. ERROR HANDLING

### Axios errors
The app consistently checks:
- `err.response?.status`
- `err.response?.data?.message`

### HTTP status handling
- `401` -> redirect to `/login`
- `400` -> form or validation failure message
- `500` errors -> generic error text and console logging

### 401 redirect
Implemented in `Body` and protected-feature components.

### API error messages
Rendered in `Notification` toasts or input-level error states.

### Form validation errors
Examples:
- password mismatch
- password too weak
- file too large
- invalid connection or missing data

### Socket errors
No dedicated socket error UI was found; the code mostly logs to console and updates connection state.

### Fallback UI
- Empty feed message
- No connections message
- No pending requests message
- Chat empty state if no history

### Notification behavior
`Notification` is the main error/success display mechanism.

## 22. RESPONSIVE DESIGN

### Current responsive strategy
The repo uses Tailwind utilities with DaisyUI classes and mobile-first layout patterns.

### Tailwind breakpoints
The code uses utility classes such as:
- `sm:`
- `md:`
- `lg:`

### Mobile navbar
The navbar has a mobile dropdown menu when the user is not logged in, and a compact account menu for logged-in users.

### Mobile chat
The chat layout uses a compact full-height container and responsive input/button sizing.

### Responsive cards
`UserCard`, `Connections`, and `Requests` use responsive grid layouts for profile image and content.

### Responsive landing page
The landing layout uses two-column desktop sections that stack on smaller screens.

## 23. ACCESSIBILITY

### Implemented practices found in code
- `label` elements are used for form fields
- `aria-label` used for theme toggle, account menu, buttons, and inputs
- `role="status"` and `aria-live="polite"` used in `Loader` and `Notification`
- Buttons have explicit `type="button"` or `type="submit"` set
- alt text is provided for images (`alt="DevTinder Logo"`, profile images, etc.)
- Semantic structure is present via `main`, `section`, `header`, `footer`, `nav`, `ul`, `li`

### Accessibility gaps found during inspection
- Some `a` tags acting as buttons do not have explicit keyboard focus styles in all cases
- `Link` components used in some cases without a clear accessible name beyond visible text, which is generally acceptable but not robust for all edge cases
- The app does not appear to implement keyboard shortcuts or advanced focus management for long lists
- There is no visible focus ring strategy documented beyond DaisyUI defaults
- Some route state notifications are not announced to assistive tech beyond the toast role

## 24. TESTING

### Current state
No tests were found in the frontend repository.

### What is absent
- No `vitest` dependency or config
- No `@testing-library/react`
- No `jsdom` or `msw`
- No `test:` or `coverage:` script in `package.json`

### Package scripts found
The frontend scripts are:
- `dev`
- `build`
- `lint`
- `preview`

### Evidence
`package.json` shows no test-related script or dependency.

### Coverage assessment
Testing coverage is currently not implemented in this frontend codebase.

## 25. BUILD AND DEVELOPMENT

From `package.json`:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "oxlint",
  "preview": "vite preview"
}
```

### Commands
- Install dependencies: `npm install`
- Development: `npm run dev`
- Production build: `npm run build`
- Preview build: `npm run preview`
- Lint: `npm run lint`
- Tests: Not configured in this repo
- Coverage: Not configured in this repo

## 26. DEPLOYMENT

### Current frontend deployment
The frontend uses a production API URL fallback in `constants.js`:

```js
https://devtinder-78uf.onrender.com
```

The backend allows this origin in `src/utils/constants.js` in the backend project.

### Hosting platform
The code indicates Render for the backend and production API host. The frontend app itself is likely served via a hosting platform associated with the current deployment, but no explicit frontend deployment config was found in the repo.

### Build command
```bash
npm run build
```

### Start/serve command
```bash
npm run dev
```
for local development, and likely a static hosting process for production deployment.

### Environment variables
No frontend env variables were found. Backend env variables are in the backend project.

### Custom domain
Not found in the frontend repo. The backend lists production origins such as `https://maheshshingane.site` and `https://www.maheshshingane.site`.

### Cloudflare
Not found in the repository.

### Production API URL
`https://devtinder-78uf.onrender.com`

## 27. SECURITY CONSIDERATIONS

### Actual frontend security practices found
- Uses `withCredentials: true` for authenticated requests and sockets
- Protected routes are enforced by checking `user` state and `/profile/view`
- Password reset tokens are handled via backend token flow and route param
- API requests and socket auth rely on cookie-based JWT sessions
- File upload is restricted by file type and 5MB max size in the frontend

### Notable caveats
- No explicit CSP or security headers are configured in the frontend repo
- There is no JS sanitization layer beyond standard React rendering practices
- The app does not implement a dedicated refresh-token strategy
- Frontend code logs API errors to the console in multiple places

### Potential security improvements
- Add centralized API error sanitization
- Add stronger route-level auth middleware feedback in UI
- Add CSRF-aware protection if the app expands beyond cookie-auth patterns
- Add file upload verification on backend as a second line of defense
- Add automated security and accessibility testing

## 28. COMMON ISSUES AND TROUBLESHOOTING

### Problem: API returns 401
Possible cause:
- cookie invalid or expired
- backend session missing
- frontend calling protected route without valid session

How to diagnose:
- inspect browser devtools cookies
- check backend logs
- verify `withCredentials: true`

Solution:
- ensure backend is running and cookie is set
- redirect to `/login`
- re-authenticate

### Problem: CORS error
Possible cause:
- frontend origin not allowed by backend CORS config
- cookie not accepted because `withCredentials`/origin mismatch

How to diagnose:
- inspect browser Network tab and console
- compare frontend origin with backend `allowedOrigins`

Solution:
- update backend allowed origins and ensure the frontend uses the correct API URL

### Problem: Cookie not sent
Possible cause:
- missing `withCredentials: true`
- backend cookie is not set on same-site/secure config for dev host

How to diagnose:
- inspect network request headers and cookies
- verify cookie is `SameSite=None; Secure` in production

Solution:
- ensure the frontend uses `withCredentials`
- verify backend origin configuration matches the frontend

### Problem: Socket connection failure
Possible cause:
- backend not running
- invalid JWT cookie on socket handshake
- mismatched URL / origin

How to diagnose:
- inspect Socket.IO client connection logs
- verify cookie exists and backend accepts origin

Solution:
- run backend and confirm correct `BASE_URL`
- verify the browser has the session cookie

### Problem: unread count not updating
Possible cause:
- socket event delivered while chat is open
- reducer not hydrating correctly
- route path mismatch

How to diagnose:
- inspect Redux state and socket logs
- confirm active path is not `/chat/:id`

Solution:
- ensure effect cleanup and socket listener logic are correct
- verify `receiveMessage` handling is hooked

### Problem: duplicate socket messages
Possible cause:
- effect cleanup missing or repeated mounts

How to diagnose:
- check whether multiple socket listeners exist on rerender
- inspect `socket.off()` cleanup

Solution:
- keep socket lifecycle under a single `useEffect` and disconnect on unmount

### Problem: profile photo upload issue
Possible cause:
- file > 5MB
- invalid MIME type
- backend upload failure

How to diagnose:
- inspect browser file input and console errors
- verify `FormData` includes `photo`

Solution:
- enforce file type and size on client
- verify backend Cloudinary config is present

### Problem: environment variable missing
Possible cause:
- backend `.env` not loaded
- frontend no env config exists in repo

How to diagnose:
- check `process.env.*` in backend and confirm `.env` presence

Solution:
- add the missing backend environment values
- ensure frontend URLs are correct in `constants.js`

### Problem: frontend cannot reach backend
Possible cause:
- backend not running
- wrong `BASE_URL`
- CORS or cookie mismatch

How to diagnose:
- try direct request to backend URL
- verify `BASE_URL` in browser code and backend `allowedOrigins`

Solution:
- match frontend and backend origins
- run both services in the intended environment

## 29. IMPORTANT DESIGN DECISIONS

### Redux for shared state
Reason evident from code: multiple screens share user, feed, requests, connections, and unread state. Redux is used as the central app state store.

### Socket.IO for real-time chat
The backend and frontend use a socket-based channel for live messaging, typing indicators, presence, and read/status events. This matches the real-time nature of the feature.

### REST APIs for Core CRUD and session operations
The app uses Axios for login, profile edits, feed loading, requests, and chat history fetching. This is appropriate for standard request/response flows.

### Per-connection unread counts
The unread system stores counts keyed by connection ID, which aligns with the UI requirement of showing unread badges on each connection.

### Connections as the entry point to messages
Users do not directly open chat from arbitrary routes; they navigate through the `Connections` page and use `navigate('/chat/:connectionId')` with connection state.

### Cloudinary handled by backend
The frontend does not upload directly to Cloudinary. It sends the file to the backend, which uses the configured Cloudinary middleware and returns the updated user object.

### FormData for profile image upload
This is the frontend’s chosen approach to send the new avatar plus profile details in a single update request.

### Reason not documented in codebase
- Why the app uses a `token` cookie rather than localStorage is not explicitly documented in the frontend repo, but the backend clearly sets a cookie and the frontend relies on `withCredentials`.

## 30. KNOWN LIMITATIONS

The following limitations are supported by the repository implementation:
- No frontend test suite exists
- No explicit pagination UI for requests or connections beyond the fetched lists
- No message search or filtering within chat
- No delete/edit message feature in chat UI
- No offline message queue or offline sync behavior
- No typing indicator bubble beyond a short “is typing...” state
- No read receipts beyond message status text in chat
- No explicit global API client or interceptors
- No environment file or env abstraction in the frontend project

## 31. FUTURE IMPROVEMENTS

### Frontend architecture
- Add a centralized API layer and standard request/response service module
- Move repeated auth logic into a shared hook or service
- Separate route guards from layout logic to make auth boundaries easier to reason about

### Performance
- Add pagination or infinite scroll controls for requests and connections if lists grow large
- Memoize selectors and avoid re-fetching on every render
- Consider virtualized rendering for large message lists

### Accessibility
- Add stronger keyboard focus states and focus management across dialogs and menus
- Provide more robust screen-reader announcements for state changes
- Add audit coverage for keyboard navigation

### Testing
- Add Vitest + React Testing Library setup
- Add test coverage for auth flow, feed actions, requests, and chat status transitions
- Add integration tests around protected routes and socket interactions

### UX
- Add message preview in connection cards
- Show connection request counts and unread counts with more consistent semantics
- Improve empty/loading/error states across the app

### Security
- Centralize and validate all API error handling consistently
- Add stricter backend validation and rate limiting around auth and upload routes
- Review cookie and CORS settings in production deployment

### Real-time communication
- Add reconnect retry logic with clear UI states
- Add online/offline status indicators for all connection events
- Improve duplicate-event handling and message reconciliation

## 32. QUICK START FOR NEW DEVELOPER

1. Clone the repository
2. Install frontend dependencies:
   ```bash
   cd devTinder-web
   npm install
   ```
3. Install backend dependencies in the backend repo:
   ```bash
   cd devTinder
   npm install
   ```
4. Configure environment variables in the backend project (see backend `.env` setup)
5. Start the backend API and socket server:
   ```bash
   cd devTinder
   npm run dev
   ```
6. Start the frontend:
   ```bash
   cd devTinder-web
   npm run dev
   ```
7. Verify login works with a valid user account
8. Verify feed loads and cards can be acted on
9. Verify connection requests appear and can be accepted or rejected
10. Verify chat opens from the connections list
11. Verify new messages update unread counters and navbar badges

> The backend must be running for API-dependent functionality, including auth, feed, profile, requests, and chat.

## 33. PROJECT FLOW SUMMARY

```text
Landing
  ↓
Signup/Login
  ↓
Authentication (cookie + Redux user)
  ↓
Feed
  ↓
Developer discovery
  ↓
Connection request
  ↓
Requests review
  ↓
Connections
  ↓
Chat
  ↓
Socket.IO
  ↓
Unread state
  ↓
Notifications
```

---

# Documentation Verification

## Files inspected
- `e:/github/devTinder-web/package.json`
- `e:/github/devTinder-web/vite.config.js`
- `e:/github/devTinder-web/src/app/App.jsx`
- `e:/github/devTinder-web/src/app/components/Body.jsx`
- `e:/github/devTinder-web/src/app/components/Navbar.jsx`
- `e:/github/devTinder-web/src/app/components/Login.jsx`
- `e:/github/devTinder-web/src/app/components/Landing.jsx`
- `e:/github/devTinder-web/src/app/components/Feed.jsx`
- `e:/github/devTinder-web/src/app/components/UserCard.jsx`
- `e:/github/devTinder-web/src/app/components/Requests.jsx`
- `e:/github/devTinder-web/src/app/components/Connections.jsx`
- `e:/github/devTinder-web/src/app/components/Chat.jsx`
- `e:/github/devTinder-web/src/app/components/Profile.jsx`
- `e:/github/devTinder-web/src/app/components/EditProfile.jsx`
- `e:/github/devTinder-web/src/app/components/ForgotPassword.jsx`
- `e:/github/devTinder-web/src/app/components/ResetPassword.jsx`
- `e:/github/devTinder-web/src/app/components/Notification.jsx`
- `e:/github/devTinder-web/src/app/components/Loader.jsx`
- `e:/github/devTinder-web/src/app/components/Footer.jsx`
- `e:/github/devTinder-web/src/app/utils/constants.js`
- `e:/github/devTinder-web/src/app/utils/appStore.js`
- `e:/github/devTinder-web/src/app/utils/userSlice.js`
- `e:/github/devTinder-web/src/app/utils/feedSlice.js`
- `e:/github/devTinder-web/src/app/utils/connectionSlice.js`
- `e:/github/devTinder-web/src/app/utils/requestsSlice.js`
- `e:/github/devTinder-web/src/app/utils/unreadSlice.js`
- `e:/github/devTinder-web/src/app/utils/socket.js`
- `e:/github/devTinder-web/src/app/utils/profileCompleteness.js`
- `e:/github/devTinder/src/app.js`
- `e:/github/devTinder/src/utils/constants.js`
- `e:/github/devTinder/src/utils/socket.js`
- `e:/github/devTinder/src/routes/auth.js`
- `e:/github/devTinder/src/routes/user.js`
- `e:/github/devTinder/src/routes/profile.js`
- `e:/github/devTinder/src/routes/request.js`
- `e:/github/devTinder/src/routes/chat.js`

## Major routes verified
- `/`
- `/login`
- `/signup`
- `/forgot-password`
- `/reset-password/:token`
- `/feed`
- `/profile`
- `/connections`
- `/chat/:connectionId`
- `/requests`

## Major components verified
- `Body`
- `Navbar`
- `Footer`
- `Landing`
- `Login`
- `Feed`
- `UserCard`
- `Requests`
- `Connections`
- `Chat`
- `Profile`
- `EditProfile`
- `ForgotPassword`
- `ResetPassword`
- `Notification`
- `Loader`

## Redux slices verified
- `user`
- `feed`
- `connections`
- `requests`
- `unreadCounts`

## API integrations verified
- `/login`
- `/signup`
- `/forgot-password`
- `/reset-password/:token`
- `/profile/view`
- `/profile/edit`
- `/feed`
- `/request/send/:status/:toUserId`
- `/user/request/received`
- `/request/review/:status/:requestId`
- `/user/connections`
- `/chat/:connectionId`
- `/chat/unread-counts`
- `/logout`

## Socket.IO integrations verified
- `connect`
- `joinChat`
- `sendMessage`
- `typing`
- `stopTyping`
- `markRead`
- `receiveMessage`
- `presence`
- `messageStatus`

## Tests/configuration verified
- Frontend `package.json` scripts were verified
- Vite config was verified
- No frontend test framework or test files were found
- No frontend `VITE_` env variables were found

## Anything that could not be verified
- Frontend deployment host beyond the API URL and backend allowlist is not explicitly declared in the repo
- No frontend test coverage exists to verify automated behavior
- No frontend `.env.example` or `import.meta.env` usage was found
- No detailed deployment manifest for the frontend app was present in the repository

## Final note
This documentation is based strictly on the implementation present in the repository and intentionally excludes features, APIs, or flows that were not found in code.
