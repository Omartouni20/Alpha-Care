# API Examples

## Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@alphacare.com",
  "password": "ChangeMe123!"
}
```

## Create Story
Use `multipart/form-data`
- `title`: Story title
- `description`: Optional text
- `video`: Video file

## Create Contact Message
```http
POST /api/contact
Content-Type: application/json

{
  "name": "Omar",
  "email": "omar@example.com",
  "phone": "01000000000",
  "message": "I want to know more about your services"
}
```

## Track Visit
```http
POST /api/analytics/visit
Content-Type: application/json

{
  "page": "home",
  "sessionId": "abc-123-session"
}
```

## Track Section View
```http
POST /api/analytics/section-view
Content-Type: application/json

{
  "page": "home",
  "section": "stories",
  "sessionId": "abc-123-session"
}
```
