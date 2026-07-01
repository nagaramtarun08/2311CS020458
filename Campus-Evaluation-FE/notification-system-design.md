# Notification System Design

## Project Overview

This project implements both **Stage 1** and **Stage 2** requirements of the AffordMed Campus Evaluation.

The application fetches notifications from the Notification API, displays them in a user-friendly interface, and provides filtering, pagination, and a Priority Inbox.

---

# Stage 1 – Priority Inbox

## Objective

Implement a Priority Inbox that always displays the most important notifications.

## API Integration

Notifications are fetched from the Notification API.

Each notification contains:

- ID
- Type
- Message
- Timestamp

## Priority Inbox Logic

After fetching notifications:

1. Notifications are sorted by **Timestamp** in descending order (latest first).
2. The first **10 notifications** are selected.
3. These notifications are displayed in the Priority Inbox.

### Algorithm

```
Fetch Notifications
        ↓
Sort by Timestamp (Descending)
        ↓
Take First 10
        ↓
Display in Priority Inbox
```
### Maintaining the Top 10

Whenever notifications are refreshed:

1. Fetch the latest notifications.
2. Sort them again.
3. Select the newest 10.
4. Replace the existing Priority Inbox.

This ensures that newly received notifications automatically appear in the Priority Inbox.

---

# Stage 2 – Notification Dashboard

## Objective

Enhance the application into a complete Notification Dashboard using Material UI.

## Features Implemented

### All Notifications

Displays every notification returned by the API.

---

### Priority Inbox

Displays the Top 10 newest notifications.

---

### Pagination

Implemented using API query parameters.

Supported parameters:

- page
- limit

---

### Notification Type Filter

Supported notification types:

- Event
- Result
- Placement

Filtering is performed using the API.

---

### Viewed / New Notifications

The API does not provide read status.

Viewed notifications are maintained using browser localStorage.

Workflow

```
User clicks notification
        ↓
Notification ID stored in localStorage
        ↓
NEW badge removed
```

---

### Loading State

Material UI CircularProgress is displayed while notifications are being fetched.

---

### Error Handling

Errors during API requests are displayed using Material UI Alert.

---

### Auto Refresh

Notifications automatically refresh every 30 seconds to display newly received notifications.

---

### Responsive Design

Material UI Grid is used to support:

- Desktop
- Tablet
- Mobile

---

# Project Structure

```
notification-app-fe
│
├── src
│
├── api
│   └── notifications.js
│
├── hooks
│   └── useNotifications.js
│
├── components
│   ├── NotificationCard.jsx
│   └── NotificationFilter.jsx
│
├── pages
│   └── NotificationsPage.jsx
│
├── App.jsx
├── main.jsx
│
└── Notification_System_Design.md
```

---

# Technologies Used

- React
- Vite
- Material UI
- Axios
- React Hooks
- LocalStorage

---

# Performance

The application improves performance by:

- Fetching only the requested page
- Using API-side filtering
- Maintaining only the Top 10 Priority Inbox
- Refreshing notifications periodically
- Avoiding unnecessary re-renders

---