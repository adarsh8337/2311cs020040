# Notification System Design

## Stage 1 - REST API Design

### Base URL

```
http://localhost:3000/api
```

### Authentication

All APIs require JWT authentication.

```
Authorization: Bearer <TOKEN>
```

---

### 1. Get All Notifications

**GET**

```
/notifications
```

Response

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Placement",
      "message": "Amazon Hiring",
      "isRead": false
    }
  ]
}
```

---

### 2. Get Notification by ID

**GET**

```
/notifications/{id}
```

Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Placement",
    "message": "Amazon Hiring"
  }
}
```

---

### 3. Create Notification

**POST**

```
/notifications
```

Request Body

```json
{
  "studentId": 101,
  "title": "Placement",
  "message": "Amazon Hiring"
}
```

Response

```json
{
  "success": true,
  "message": "Notification Created"
}
```

---

### 4. Mark Notification as Read

**PATCH**

```
/notifications/{id}/read
```

Response

```json
{
  "success": true,
  "message": "Marked as Read"
}
```

---

### 5. Delete Notification

**DELETE**

```
/notifications/{id}
```

Response

```json
{
  "success": true,
  "message": "Notification Deleted"
}
```

---

### Real-Time Notifications

Use **WebSocket (Socket.IO)** so users receive notifications instantly without refreshing the page.

---

# Stage 2 - Database Design

## Database

**MongoDB**

### Why MongoDB?

- Stores JSON documents easily.
- Flexible schema.
- Fast read and write.
- Easy to scale.

---

## Collection

```json
{
  "_id": "ObjectId",
  "studentId": 101,
  "title": "Placement",
  "message": "Amazon Hiring",
  "type": "Placement",
  "isRead": false,
  "createdAt": "2026-07-01T10:00:00Z"
}
```

---

## Indexes

Create indexes on:

- studentId
- isRead
- createdAt

Example:

```javascript
db.notifications.createIndex({
    studentId:1,
    isRead:1,
    createdAt:-1
});
```

---

## Problems with Large Data

- Slow searching
- Large storage
- High database load

### Solutions

- Use indexes
- Use pagination
- Archive old notifications

---

# Stage 3 - Query Optimization

## Given Query

```sql
SELECT *
FROM notifications
WHERE studentID=1042
AND isRead=false
ORDER BY createdAt DESC;
```

---

## Problems

- Uses `SELECT *`
- Full table scan without indexes
- Sorting millions of rows is slow

---

## Optimized Query

```sql
SELECT title,
       message,
       createdAt
FROM notifications
WHERE studentID=1042
AND isRead=false
ORDER BY createdAt DESC
LIMIT 20;
```

---

## Recommended Index

```sql
CREATE INDEX idx_notifications
ON notifications(studentID,isRead,createdAt);
```

---

## SQL Query

Students who received Placement notifications in the last 7 days.

```sql
SELECT DISTINCT studentID
FROM notifications
WHERE notificationType='Placement'
AND createdAt>=CURRENT_DATE-INTERVAL 7 DAY;
```

---

# Stage 4 - Performance Optimization

## Problem

Every page refresh loads all notifications from the database.

This increases database load.

---

## Solutions

### 1. Pagination

Load only 20 notifications at a time.

### 2. Redis Cache

Store frequently accessed notifications in cache.

### 3. WebSocket

Push new notifications instantly instead of repeatedly requesting them.

### 4. Load on Demand

Fetch notifications only when the user opens the notification panel.

### 5. Database Indexes

Create indexes on frequently searched columns.

---

## Advantages

- Faster response
- Lower database load
- Better user experience

---

## Trade-offs

- Redis requires additional memory.
- WebSocket keeps long-lived connections.
- Pagination requires loading additional pages for older notifications.

---

# Stage 5 - Reliable Notification System

## Current Approach

```
For each Student

↓

Send Email

↓

Save to Database

↓

Push Notification
```

### Problems

- Slow processing
- Email failure stops the process
- No retry mechanism
- Poor scalability

---

## Improved Design

```
Notification Request

↓

Save to Database

↓

Message Queue

↓

Email Worker

↓

Push Worker

↓

Student
```

---

## Retry Strategy

- Retry failed notifications 3 times.
- Use exponential backoff.
- If retries fail, move the notification to a Dead Letter Queue (DLQ).

---

## Benefits

- Faster processing
- Reliable delivery
- Handles thousands of notifications efficiently
- Independent email and push notification processing
- Easy to scale for 50,000+ students

---

# Conclusion

The notification system uses REST APIs for communication, MongoDB for storage, indexes and pagination for performance, WebSocket for real-time updates, and a queue-based architecture with retry mechanisms for reliable notification delivery. This design is scalable, efficient, and suitable for handling large numbers of users.